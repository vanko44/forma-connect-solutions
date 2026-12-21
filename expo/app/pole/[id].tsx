import { Image } from "expo-image";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlassButton } from "@/components/ui/GlassButton";
import { Text } from "@/components/ui/Text";
import { poles } from "@/lib/forma";
import { readable } from "@/lib/layout";
import { symbolProps } from "@/lib/symbols";
import { hairline, radius, space, useThemeColors } from "@/lib/theme";

export default function PoleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const pole = poles.find((p) => p.id === id);

  if (!pole) {
    return (
      <View className="flex-1 items-center justify-center gap-item bg-background px-margin">
        <Stack.Screen options={{ title: "Pôle" }} />
        <Text className="text-center text-muted-foreground">Ce pôle n’existe pas.</Text>
        <GlassButton label="Voir tous les pôles" onPress={() => router.replace("/")} />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ title: pole.name }} />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[readable, { paddingHorizontal: space.margin, paddingTop: space.inset, paddingBottom: space.group }]}
      >
        {pole.photo ? (
          <Image
            source={pole.photo}
            style={{ width: "100%", aspectRatio: Math.max(pole.ratio ?? 1.5, 1.05), borderRadius: radius.card }}
            contentFit="cover"
            accessibilityLabel={pole.alt ?? ""}
          />
        ) : (
          <SymbolView {...symbolProps(pole.sf, { android: pole.md })} size={40} tintColor={colors.accent} />
        )}
        <Text className="pt-margin text-[17px]" style={{ lineHeight: 24 }}>
          {pole.description}
        </Text>
        <Text className="pb-stack pt-group text-[13px] font-semibold text-muted-foreground">PRESTATIONS</Text>
        {pole.services.map((service, i) => (
          <View
            key={service}
            className="min-h-[48px] flex-row items-center gap-item border-border py-item"
            style={{ borderBottomWidth: i === pole.services.length - 1 ? 0 : hairline }}
          >
            <SymbolView {...symbolProps("checkmark")} size={16} tintColor={colors.accent} />
            <Text className="flex-1 text-[17px]">{service}</Text>
          </View>
        ))}
      </ScrollView>
      <View
        className="border-border bg-background px-margin pt-item"
        style={[readable, { paddingBottom: insets.bottom + space.item, borderTopWidth: hairline }]}
      >
        <GlassButton
          label="Demander un devis"
          prominent
          fullWidth
          tint={colors.action}
          onPress={() => router.navigate({ pathname: "/devis", params: { pole: pole.quote } })}
        />
      </View>
    </View>
  );
}
