import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Linking, Platform, Pressable, ScrollView, View } from "react-native";

import { DateField } from "@/components/native";
import { useTabScreenPadding } from "@/components/screen";
import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { createQuoteRequest } from "@/lib/api.gen";
import { mailtoLink, quotePoles, whatsappLink } from "@/lib/forma";
import { success, tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { keyboardScrollProps } from "@/lib/motion";
import { dateKey, emptyDraft, isQuotePole, quoteMessage, validateQuote, type QuoteDraft, type QuoteErrors } from "@/lib/quote";
import { symbolProps } from "@/lib/symbols";
import { space, useThemeColors } from "@/lib/theme";

const DRAFT_KEY = "forma.quote.draft";

const inAWeek = () => {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  return dateKey(d);
};

function Field({ label, error, children }: { label: string; error?: string | undefined; children: React.ReactNode }) {
  return (
    <View className="gap-stack">
      <Text className="text-[15px] font-semibold">{label}</Text>
      {children}
      {error ? <Text className="text-[13px] text-destructive">{error}</Text> : null}
    </View>
  );
}

function Action({ label, onPress, quiet, busy }: { label: string; onPress: () => void; quiet?: boolean; busy?: boolean }) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ busy: busy === true }}
      disabled={busy === true}
      onPress={onPress}
      className={
        quiet
          ? "min-h-[52px] flex-row items-center justify-center gap-stack rounded-control bg-secondary px-inset active:opacity-80"
          : "min-h-[52px] flex-row items-center justify-center gap-stack rounded-control bg-[#6b5338] px-inset active:opacity-80"
      }
    >
      {busy ? <ActivityIndicator color={colors.primaryForeground} /> : null}
      <Text className={quiet ? "text-[17px] font-semibold" : "text-[17px] font-semibold text-white"}>{label}</Text>
    </Pressable>
  );
}

export default function QuoteScreen() {
  const params = useLocalSearchParams<{ pole?: string }>();
  const pad = useTabScreenPadding();
  const colors = useThemeColors();
  const toast = useToast();
  const [draft, setDraft] = useState<QuoteDraft>({ ...emptyDraft, date: inAWeek() });
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [state, setState] = useState<"editing" | "sending" | "sent" | "failed">("editing");
  const [sentMessage, setSentMessage] = useState("");
  const loaded = useRef(false);

  // A request started earlier is waiting where it was left.
  useEffect(() => {
    AsyncStorage.getItem(DRAFT_KEY)
      .then((saved) => {
        if (saved) setDraft((current) => ({ ...current, ...(JSON.parse(saved) as Partial<QuoteDraft>) }));
      })
      .catch(() => {})
      .finally(() => {
        loaded.current = true;
      });
  }, []);

  useEffect(() => {
    if (!loaded.current || state === "sent") return;
    void AsyncStorage.setItem(DRAFT_KEY, JSON.stringify(draft)).catch(() => {});
  }, [draft, state]);

  // Opening the form from a pôle carries that pôle in.
  useEffect(() => {
    const pole = params.pole;
    if (isQuotePole(pole)) setDraft((current) => ({ ...current, pole }));
  }, [params.pole]);

  const set = <K extends keyof QuoteDraft>(key: K, value: QuoteDraft[K]) => {
    setDraft((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const open = (url: string) =>
    Linking.openURL(url).catch(() => toast.show({ message: "Impossible d’ouvrir ce lien sur cet appareil." }));

  const send = async () => {
    const found = validateQuote(draft);
    setErrors(found);
    if (Object.keys(found).length > 0 || !draft.pole) return;
    setState("sending");
    try {
      await createQuoteRequest({
        pole: draft.pole,
        name: draft.name.trim(),
        phone: draft.phone.trim(),
        needs: draft.needs.trim(),
        place: draft.place.trim(),
        ...(draft.organization.trim() ? { organization: draft.organization.trim() } : {}),
        ...(draft.email.trim() ? { email: draft.email.trim() } : {}),
        ...(draft.date ? { desiredDate: draft.date } : {}),
      });
      success();
      setSentMessage(quoteMessage(draft));
      setState("sent");
      setDraft({ ...emptyDraft, date: inAWeek() });
      await AsyncStorage.removeItem(DRAFT_KEY).catch(() => {});
    } catch {
      setState("failed");
    }
  };

  const title = (
    <Text className="font-display text-[34px]" style={{ lineHeight: 41, letterSpacing: -0.5 }}>
      Devis
    </Text>
  );

  if (state === "sent") {
    return (
      <ScrollView
        className="flex-1 bg-background"
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[readable, { paddingHorizontal: space.margin, paddingTop: pad.top + space.inset, paddingBottom: pad.bottom, gap: space.item }]}
      >
        {title}
        <View className="items-start gap-item pt-pause">
          <SymbolView {...symbolProps("checkmark.circle.fill", { android: "check_circle" })} size={56} tintColor={colors.accent} />
          <Text className="font-display text-[28px]" style={{ lineHeight: 34 }}>
            Demande enregistrée
          </Text>
          <Text className="text-[17px] text-muted-foreground" style={{ lineHeight: 24 }}>
            La direction FORMA l’a reçue. Pour une réponse plus rapide, confirmez-la directement.
          </Text>
        </View>
        <View className="gap-item pt-group">
          <Action label="Confirmer sur WhatsApp" onPress={() => void open(whatsappLink(sentMessage))} />
          <Action quiet label="Envoyer aussi par email" onPress={() => void open(mailtoLink("Demande de devis FORMA", sentMessage))} />
          <Action quiet label="Nouvelle demande" onPress={() => setState("editing")} />
        </View>
      </ScrollView>
    );
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView
        className="flex-1 bg-background"
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        {...keyboardScrollProps}
        contentContainerStyle={[readable, { paddingHorizontal: space.margin, paddingTop: pad.top + space.inset, paddingBottom: pad.bottom, gap: space.margin }]}
      >
        <View className="gap-stack">
          {title}
          <Text className="text-[17px] text-muted-foreground" style={{ lineHeight: 24 }}>
            Décrivez votre besoin, FORMA vous recontacte.
          </Text>
        </View>

        <Field label="Pôle concerné" error={errors.pole}>
          <View className="flex-row flex-wrap gap-stack">
            {quotePoles.map((pole) => {
              const selected = draft.pole === pole;
              return (
                <Pressable
                  key={pole}
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                  onPress={() => {
                    tick();
                    set("pole", pole);
                  }}
                  className={
                    selected
                      ? "min-h-[44px] items-center justify-center rounded-control bg-primary px-inset"
                      : "min-h-[44px] items-center justify-center rounded-control bg-secondary px-inset active:opacity-80"
                  }
                >
                  <Text className={selected ? "text-[15px] font-semibold text-primary-foreground" : "text-[15px]"}>{pole}</Text>
                </Pressable>
              );
            })}
          </View>
        </Field>

        <Field label="Nom" error={errors.name}>
          <Input value={draft.name} onChangeText={(v) => set("name", v)} maxLength={100} autoComplete="name" textContentType="name" returnKeyType="next" accessibilityLabel="Nom" />
        </Field>
        <Field label="Entreprise ou organisation (facultatif)">
          <Input value={draft.organization} onChangeText={(v) => set("organization", v)} maxLength={120} autoComplete="organization" textContentType="organizationName" accessibilityLabel="Entreprise ou organisation" />
        </Field>
        <Field label="Téléphone" error={errors.phone}>
          <Input value={draft.phone} onChangeText={(v) => set("phone", v)} maxLength={20} keyboardType="phone-pad" autoComplete="tel" textContentType="telephoneNumber" placeholder="0977 528 234" accessibilityLabel="Téléphone" />
        </Field>
        <Field label="Email (facultatif)" error={errors.email}>
          <Input value={draft.email} onChangeText={(v) => set("email", v)} maxLength={255} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} autoComplete="email" textContentType="emailAddress" accessibilityLabel="Email" />
        </Field>
        <Field label="Votre besoin" error={errors.needs}>
          <Input
            value={draft.needs}
            onChangeText={(v) => set("needs", v)}
            maxLength={1500}
            multiline
            textAlignVertical="top"
            className="min-h-[132px]"
            placeholder="Contexte, volume, horaires, contraintes…"
            accessibilityLabel="Votre besoin"
          />
        </Field>
        <Field label="Commune de Kinshasa ou province" error={errors.place}>
          <Input value={draft.place} onChangeText={(v) => set("place", v)} maxLength={120} accessibilityLabel="Commune de Kinshasa ou province" />
        </Field>
        <DateField
          label="Date souhaitée"
          value={draft.date ? new Date(`${draft.date}T12:00:00`) : new Date()}
          onChange={(d) => set("date", dateKey(d))}
        />

        {state === "failed" ? (
          <View className="gap-item rounded-card bg-card p-inset">
            <Text className="text-[17px] font-semibold">La demande n’a pas pu être enregistrée.</Text>
            <Text className="text-[15px] text-muted-foreground">
              Votre saisie est conservée. Réessayez, ou envoyez-la tout de suite par WhatsApp.
            </Text>
            <Action quiet label="Envoyer par WhatsApp" onPress={() => void open(whatsappLink(quoteMessage(draft)))} />
          </View>
        ) : null}
        <Action label={state === "failed" ? "Réessayer" : "Envoyer la demande"} busy={state === "sending"} onPress={() => void send()} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
