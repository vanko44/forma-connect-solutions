import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Link, useIsFocused } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { Pressable, ScrollView, useWindowDimensions, View } from "react-native";

import { useTabScreenPadding } from "@/components/screen";
import { Shelf } from "@/components/ui/Shelf";
import { Text } from "@/components/ui/Text";
import { fieldPhotos, poles, type Pole } from "@/lib/forma";
import { readable } from "@/lib/layout";
import { symbolProps } from "@/lib/symbols";
import { hairline, useThemeColors } from "@/lib/theme";

function PoleRow({ pole, last }: { pole: Pole; last: boolean }) {
  const colors = useThemeColors();
  return (
    <Link href={{ pathname: "/pole/[id]", params: { id: pole.id } }} asChild>
      <Pressable accessibilityRole="link" accessibilityLabel={pole.name} className="min-h-[68px] flex-row items-center gap-inset px-margin active:bg-secondary">
        <SymbolView {...symbolProps(pole.sf, { android: pole.md })} size={26} tintColor={colors.accent} />
        <View
          className="min-h-[68px] flex-1 flex-row items-center gap-item border-border py-item"
          style={{ borderBottomWidth: last ? 0 : hairline }}
        >
          <View className="flex-1 gap-inline">
            <Text className="text-[17px] font-semibold">{pole.name}</Text>
            <Text className="text-[15px] text-muted-foreground">{pole.short}</Text>
          </View>
          <SymbolView {...symbolProps("chevron.right")} size={14} tintColor={colors.mutedForeground} />
        </View>
      </Pressable>
    </Link>
  );
}

export default function ServicesScreen() {
  const focused = useIsFocused();
  const { height, width } = useWindowDimensions();
  const pad = useTabScreenPadding({ fullBleedTop: true });
  const heroHeight = Math.max(340, Math.round(height * 0.46));
  const photoWidth = Math.min(width - 96, 300);

  return (
    <ScrollView className="flex-1 bg-background" contentInsetAdjustmentBehavior="never" contentContainerStyle={{ paddingBottom: pad.bottom }}>
      {focused ? <StatusBar style="light" /> : null}
      <View style={{ height: heroHeight }} className="bg-black">
        <Image
          source={require("../../assets/photos/forma-security-hero.jpg")}
          style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
          contentFit="cover"
          contentPosition={{ top: 0, left: "22%" }}
          accessibilityLabel="Équipe de sécurité FORMA en intervention"
        />
        <LinearGradient
          colors={["rgba(12,11,10,0.5)", "rgba(12,11,10,0)", "rgba(12,11,10,0.35)", "rgba(12,11,10,0.9)"]}
          locations={[0, 0.22, 0.5, 1]}
          style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
        />
        <View className="flex-1 justify-between px-margin pb-margin" style={{ paddingTop: pad.insetTop + 12 }}>
          <View className="flex-row items-center gap-stack">
            <Image source={require("../../assets/forma-mark.png")} style={{ width: 30, height: 34 }} contentFit="contain" accessibilityLabel="" />
            <Text className="text-[17px] font-extrabold text-[#f1ede4]" style={{ letterSpacing: 3 }}>
              FORMA
            </Text>
          </View>
          <View className="gap-stack" style={readable}>
            <Text className="text-[13px] font-semibold text-[#d9c7a8]" style={{ letterSpacing: 1.5 }}>
              EVENT SERVICES & SECURITY · KINSHASA
            </Text>
            <Text className="text-[28px] font-bold text-[#f1ede4]" style={{ lineHeight: 34, letterSpacing: -0.4 }}>
              Des solutions professionnelles en sécurité, événementiel, formation et services multiservices en RDC.
            </Text>
          </View>
        </View>
      </View>

      <View style={readable}>
        <Text className="px-margin pb-item pt-group text-[22px] font-bold">Nos pôles</Text>
        {poles.map((pole, i) => (
          <PoleRow key={pole.id} pole={pole} last={i === poles.length - 1} />
        ))}
        <Text className="px-margin pb-item pt-group text-[22px] font-bold">Sur le terrain</Text>
      </View>
      <Shelf
        data={fieldPhotos}
        keyExtractor={(photo) => photo.key}
        itemWidth={photoWidth}
        accessibilityLabel="Photos de terrain FORMA"
        renderItem={(photo) => (
          <View className="gap-stack">
            <Image
              source={photo.source}
              style={{ width: photoWidth, height: Math.round(photoWidth * 1.2), borderRadius: 14 }}
              contentFit="cover"
              transition={200}
              accessibilityLabel={photo.caption}
            />
            <Text className="text-[15px] text-muted-foreground">{photo.caption}</Text>
          </View>
        )}
      />
    </ScrollView>
  );
}
