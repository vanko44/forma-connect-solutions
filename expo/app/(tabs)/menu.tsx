import { useRouter, type Href } from "expo-router";
import { SymbolView } from "expo-symbols";
import type { AndroidSymbol, SFSymbol } from "expo-symbols";
import * as WebBrowser from "expo-web-browser";
import { Pressable, ScrollView, View } from "react-native";

import { useTabScreenPadding } from "@/components/screen";
import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { setAppearance, useAppearance, type Appearance } from "@/lib/appearance";
import { FORMA_SITE, poles } from "@/lib/forma";
import { readable } from "@/lib/layout";
import { symbolProps } from "@/lib/symbols";
import { cn } from "@/lib/utils";
import { hairline, space, useThemeColors } from "@/lib/theme";

type Row = { label: string; sf: SFSymbol; md?: AndroidSymbol } & ({ href: Href } | { site: string });

// Same order and names as the site's menu, so both read as one house.
const groups: { title?: string; rows: Row[] }[] = [
  { rows: [{ label: "À propos", sf: "info.circle", href: "/a-propos" }] },
  {
    title: "Nos services",
    rows: poles.map((pole) => ({
      label: pole.name,
      sf: pole.sf,
      md: pole.md,
      href: { pathname: "/pole/[id]", params: { id: pole.id } } as Href,
    })),
  },
  {
    title: "Espace clients — demandeurs de services",
    rows: [{ label: "Se connecter · Compte client gratuit", sf: "person", site: "/connexion-client" }],
  },
  {
    title: "Réseau de partenaires professionnels",
    rows: [
      { label: "Candidater · Découvrir l’espace partenaire", sf: "person.2", md: "group", site: "/rejoindre" },
      { label: "Connexion prestataire validé", sf: "person.2", md: "group", site: "/connexion-client?espace=prestataire" },
    ],
  },
  {
    title: "Direction FORMA — accès restreint",
    rows: [{ label: "Espace Direction", sf: "lock", site: "/connexion-client?espace=direction" }],
  },
  {
    title: "Informations",
    rows: [
      { label: "Mentions légales", sf: "doc.text", site: "/mentions-legales" },
      { label: "Confidentialité", sf: "hand.raised", md: "privacy_tip", href: "/confidentialite" },
    ],
  },
];

const appearances: { value: Appearance; label: string }[] = [
  { value: "light", label: "Blanc" },
  { value: "dark", label: "Noir" },
  { value: "system", label: "Automatique" },
];

function AppearancePicker() {
  const appearance = useAppearance();
  return (
    <View>
      <Text className="px-margin pb-stack pt-group text-[13px] font-semibold text-muted-foreground" style={{ letterSpacing: 0.6 }}>
        FOND DE L’APPLICATION
      </Text>
      <View accessibilityRole="radiogroup" className="mx-margin flex-row gap-inline rounded-control bg-secondary p-[4px]">
        {appearances.map(({ value, label }) => {
          const selected = appearance === value;
          return (
            <Pressable
              key={value}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              onPress={() => setAppearance(value)}
              className={cn(
                "min-h-[44px] flex-1 items-center justify-center rounded-control px-[6px] active:opacity-70",
                selected && "bg-primary",
              )}
            >
              <Text className={cn("text-[15px] font-semibold", selected ? "text-primary-foreground" : "text-foreground")}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
      <Text className="px-margin pt-stack text-[13px] text-muted-foreground">Automatique suit le réglage de votre téléphone.</Text>
    </View>
  );
}

export default function MenuScreen() {
  const pad = useTabScreenPadding();
  const colors = useThemeColors();
  const router = useRouter();
  const toast = useToast();

  const open = (row: Row) => {
    if ("href" in row) return router.push(row.href);
    WebBrowser.openBrowserAsync(`${FORMA_SITE}${row.site}`).catch(() =>
      toast.show({ message: "Impossible d’ouvrir le site sur cet appareil." }),
    );
  };

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, { paddingTop: pad.top + space.inset, paddingBottom: pad.bottom }]}
    >
      <Text className="px-margin pb-stack font-display text-[34px]" style={{ lineHeight: 41, letterSpacing: -0.5 }}>
        Menu
      </Text>
      {groups.map((group, g) => (
        <View key={group.title ?? g}>
          {group.title ? (
            <Text className="px-margin pb-stack pt-group text-[13px] font-semibold text-muted-foreground" style={{ letterSpacing: 0.6 }}>
              {group.title.toUpperCase()}
            </Text>
          ) : null}
          {group.rows.map((row, i) => {
            const external = "site" in row;
            return (
              <Pressable
                key={row.label}
                accessibilityRole="link"
                accessibilityLabel={external ? `${row.label}, ouvre le site FORMA` : row.label}
                onPress={() => open(row)}
                className="min-h-[52px] flex-row items-center gap-inset px-margin active:bg-secondary"
              >
                <SymbolView {...symbolProps(row.sf, row.md ? { android: row.md } : undefined)} size={22} tintColor={colors.accent} />
                <View
                  className="min-h-[52px] flex-1 flex-row items-center gap-item border-border py-item"
                  style={{ borderBottomWidth: i === group.rows.length - 1 ? 0 : hairline }}
                >
                  <Text className="flex-1 text-[17px]">{row.label}</Text>
                  <SymbolView
                    {...(external ? symbolProps("arrow.up.right", { android: "open_in_new" }) : symbolProps("chevron.right"))}
                    size={14}
                    tintColor={colors.mutedForeground}
                  />
                </View>
              </Pressable>
            );
          })}
        </View>
      ))}
      <AppearancePicker />
    </ScrollView>
  );
}
