import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Link, useIsFocused, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { Pressable, ScrollView, useWindowDimensions, View } from "react-native";

import { useTabScreenPadding } from "@/components/screen";
import { Text } from "@/components/ui/Text";
import { FORMA_RCCM, poles, type Pole } from "@/lib/forma";
import { READABLE_WIDTH, readable } from "@/lib/layout";
import { symbolProps } from "@/lib/symbols";
import { radius, space, useThemeColors } from "@/lib/theme";

const fill = { position: "absolute", top: 0, left: 0, right: 0, bottom: 0 } as const;
// The site's photo treatment: the picture fades into FORMA's warm black where the words sit.
const shade = ["rgba(12,11,10,0)", "rgba(12,11,10,0.2)", "rgba(12,11,10,0.88)"] as const;

/** A pole as the site shows it: its photograph, with the name set on it. */
function PoleCard({ pole, width, height, wide }: { pole: Pole; width: number; height: number; wide?: boolean }) {
  const colors = useThemeColors();
  if (!pole.photo) {
    return (
      <Link href={{ pathname: "/pole/[id]", params: { id: pole.id } }} asChild>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={`${pole.name}. ${pole.short}`}
          className="justify-between border border-border bg-card p-inset active:opacity-80"
          style={{ width, height, borderRadius: radius.card }}
        >
          <SymbolView {...symbolProps(pole.sf, { android: pole.md })} size={30} tintColor={colors.accent} />
          <View className="gap-inline">
            <Text className="font-display text-[17px]" style={{ lineHeight: 22 }}>
              {pole.name}
            </Text>
            <Text className="text-[15px] text-muted-foreground" style={{ lineHeight: 20 }}>
              {pole.short}
            </Text>
          </View>
        </Pressable>
      </Link>
    );
  }
  return (
    <Link href={{ pathname: "/pole/[id]", params: { id: pole.id } }} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`${pole.name}. ${pole.short}`}
        className="overflow-hidden bg-black active:opacity-90"
        style={{ width, height, borderRadius: radius.card }}
      >
        <Image source={pole.photo} style={fill} contentFit="cover" transition={200} accessibilityLabel="" />
        <LinearGradient colors={shade} locations={[0, 0.4, 1]} style={fill} />
        <View className="flex-1 justify-end gap-inline p-inset">
          <Text className={wide ? "font-display text-[22px] text-[#f1ede4]" : "font-display text-[17px] text-[#f1ede4]"} style={{ lineHeight: wide ? 28 : 22 }}>
            {pole.name}
          </Text>
          {wide ? <Text className="text-[15px] text-[#d9d3c7]">{pole.short}</Text> : null}
        </View>
      </Pressable>
    </Link>
  );
}

export default function HomeScreen() {
  const focused = useIsFocused();
  const router = useRouter();
  const colors = useThemeColors();
  const { height, width } = useWindowDimensions();
  const pad = useTabScreenPadding({ fullBleedTop: true });
  const heroHeight = Math.max(520, Math.round(height * 0.74));
  const column = Math.min(width, READABLE_WIDTH) - space.margin * 2;
  const half = (column - space.item) / 2;
  const [security, events, media, advertising, training, facility] = poles;

  return (
    <ScrollView className="flex-1 bg-background" contentInsetAdjustmentBehavior="never" contentContainerStyle={{ paddingBottom: pad.bottom }}>
      {focused ? <StatusBar style="light" /> : null}
      <View style={{ minHeight: heroHeight }} className="bg-black">
        <Image
          source={require("../../assets/photos/forma-security-hero.jpg")}
          style={fill}
          contentFit="cover"
          contentPosition={{ top: 0, left: "66%" }}
          accessibilityLabel="Agents de sécurité FORMA devant un immeuble"
        />
        <LinearGradient
          colors={["rgba(12,11,10,0.6)", "rgba(12,11,10,0.25)", "rgba(12,11,10,0.7)", "rgba(12,11,10,0.94)"]}
          locations={[0, 0.25, 0.6, 1]}
          style={fill}
        />
        <View className="flex-1 justify-between gap-group px-margin pb-group" style={[readable, { paddingTop: pad.insetTop + 12 }]}>
          <View className="flex-row items-center gap-stack">
            <Image source={require("../../assets/forma-mark.png")} style={{ width: 30, height: 34 }} contentFit="contain" accessibilityLabel="" />
            <Text className="font-display text-[17px] text-[#f1ede4]" style={{ letterSpacing: 3 }}>
              FORMA
            </Text>
          </View>
          <View className="gap-item">
            <Text className="text-[13px] font-semibold text-[#c9a57a]" style={{ letterSpacing: 1.5 }}>
              KINSHASA · RÉPUBLIQUE DÉMOCRATIQUE DU CONGO
            </Text>
            <Text className="font-display text-[34px] text-[#f1ede4]" style={{ lineHeight: 40, letterSpacing: -0.6 }}>
              Sécurité, événements et solutions multiservices.
            </Text>
            <Text className="text-[17px] text-[#d9d3c7]" style={{ lineHeight: 25 }}>
              Des solutions professionnelles en sécurité, événementiel, formation et services multiservices en RDC.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.navigate("/devis")}
              className="mt-stack min-h-[52px] flex-row items-center justify-center gap-stack rounded-control px-margin active:opacity-80"
              style={{ backgroundColor: colors.action }}
            >
              <Text className="text-[17px] font-semibold text-[#f1ede4]">Demander un devis</Text>
              <SymbolView {...symbolProps("arrow.right")} size={16} tintColor={colors.heroInk} />
            </Pressable>
            <Text className="pt-stack text-[13px] text-[#a39d93]" style={{ letterSpacing: 0.4 }}>
              RCCM {FORMA_RCCM} · Enregistré ONEM · INPP
            </Text>
          </View>
        </View>
      </View>

      <View style={readable} className="px-margin">
        <Text className="pb-inline pt-group font-display text-[28px]" style={{ lineHeight: 34, letterSpacing: -0.4 }}>
          Nos domaines d’intervention
        </Text>
        <Text className="pb-inset text-[17px] text-muted-foreground" style={{ lineHeight: 24 }}>
          Six pôles complémentaires, une même exigence de coordination et de suivi.
        </Text>
        <View className="flex-row flex-wrap gap-item">
          <PoleCard pole={security} width={column} height={Math.round(column * 0.62)} wide />
          <PoleCard pole={events} width={half} height={Math.round(half * 1.3)} />
          <PoleCard pole={media} width={half} height={Math.round(half * 1.3)} />
          <PoleCard pole={advertising} width={half} height={Math.round(half * 1.3)} />
          <PoleCard pole={training} width={half} height={Math.round(half * 1.3)} />
          <PoleCard pole={facility} width={column} height={Math.round(column * 0.62)} wide />
        </View>

        <Text className="pb-inset pt-pause font-display text-[28px]" style={{ lineHeight: 34, letterSpacing: -0.4 }}>
          Présence humaine. Vigilance au quotidien.
        </Text>
        <Image
          source={require("../../assets/photos/forma-equipe-cynophile.jpg")}
          style={{ width: column, height: Math.round(column * 1.25), borderRadius: radius.card }}
          contentFit="cover"
          contentPosition={{ top: "70%", left: "50%" }}
          transition={200}
          accessibilityLabel="Agent FORMA en uniforme avec un chien de sécurité équipé d’un harnais FORMA"
        />
        <Text className="pt-item text-[15px] text-muted-foreground">Équipe de terrain FORMA</Text>
      </View>
    </ScrollView>
  );
}
