import { Link } from "expo-router";
import { SymbolView } from "expo-symbols";
import type { SFSymbol } from "expo-symbols";
import { Linking, Pressable, ScrollView, View } from "react-native";

import { useTabScreenPadding } from "@/components/screen";
import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { FORMA_ADDRESS, FORMA_EMAIL, FORMA_PHONE, FORMA_PHONE_LINK, FORMA_WHATSAPP, mailtoLink, mapLink } from "@/lib/forma";
import { readable } from "@/lib/layout";
import { symbolProps } from "@/lib/symbols";
import { hairline, space, useThemeColors } from "@/lib/theme";

const ways: { label: string; value: string; sf: SFSymbol; url: string }[] = [
  { label: "Appeler", value: FORMA_PHONE, sf: "phone", url: FORMA_PHONE_LINK },
  { label: "WhatsApp", value: FORMA_PHONE, sf: "message", url: FORMA_WHATSAPP },
  { label: "Email", value: FORMA_EMAIL, sf: "envelope", url: mailtoLink("Contact FORMA", "") },
  { label: "Adresse", value: FORMA_ADDRESS, sf: "mappin", url: mapLink },
];

export default function ContactScreen() {
  const pad = useTabScreenPadding();
  const colors = useThemeColors();
  const toast = useToast();
  const open = (url: string) =>
    Linking.openURL(url).catch(() => toast.show({ message: "Impossible d’ouvrir ce lien sur cet appareil." }));

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, { paddingTop: pad.top + space.inset, paddingBottom: pad.bottom }]}
    >
      <Text className="px-margin font-display text-[34px]" style={{ lineHeight: 41, letterSpacing: -0.5 }}>
        Contact
      </Text>
      <Text className="px-margin pb-margin pt-stack text-[17px] text-muted-foreground" style={{ lineHeight: 24 }}>
        FORMA reste votre interlocuteur unique, à Kinshasa.
      </Text>
      {ways.map((way, i) => (
        <Pressable
          key={way.label}
          accessibilityRole="link"
          accessibilityLabel={`${way.label}, ${way.value}`}
          onPress={() => void open(way.url)}
          className="min-h-[68px] flex-row items-center gap-inset px-margin active:bg-secondary"
        >
          <SymbolView {...symbolProps(way.sf)} size={24} tintColor={colors.accent} />
          <View
            className="min-h-[68px] flex-1 justify-center gap-inline border-border py-item"
            style={{ borderBottomWidth: i === ways.length - 1 ? 0 : hairline }}
          >
            <Text className="text-[17px] font-semibold">{way.label}</Text>
            <Text className="text-[15px] text-muted-foreground">{way.value}</Text>
          </View>
        </Pressable>
      ))}
      <Link href="/confidentialite" asChild>
        <Pressable accessibilityRole="link" className="mt-group min-h-[48px] flex-row items-center justify-between px-margin active:bg-secondary">
          <Text className="text-[17px]">Confidentialité</Text>
          <SymbolView {...symbolProps("chevron.right")} size={14} tintColor={colors.mutedForeground} />
        </Pressable>
      </Link>
      <Text className="px-margin pt-group text-[13px] text-muted-foreground">ETS FORMA EVENT AND SECURITY</Text>
    </ScrollView>
  );
}
