import { Image } from "expo-image";
import { ScrollView, View } from "react-native";

import { Text } from "@/components/ui/Text";
import { FORMA_ADDRESS, FORMA_RCCM } from "@/lib/forma";
import { readable } from "@/lib/layout";
import { hairline, radius, space } from "@/lib/theme";

const paragraphs = [
  "FORMA réunit la sécurité, l’événementiel, la communication, la formation et les solutions multiservices dans une approche coordonnée. Nous accompagnons les entreprises, institutions, organisations, hôtels et organisateurs d’événements, ainsi que les particuliers, dans la préparation et le suivi de leurs prestations.",
  "Notre mission est de comprendre chaque besoin, de définir un dispositif adapté et d’en organiser la mise en œuvre avec rigueur. La sécurité constitue le cœur de notre offre ; les autres pôles apportent des expertises complémentaires sous un pilotage cohérent.",
  "Un interlocuteur contractuel unique : FORMA coordonne les prestations et assume les engagements de sécurité et de qualité convenus avec le client.",
];

const legal: [string, string][] = [
  ["Raison sociale", "ETS FORMA EVENT AND SECURITY"],
  ["RCCM", `${FORMA_RCCM} — Kinshasa`],
  ["Immatriculations", "INPP · ONEM · RCCM"],
  ["Adresse", FORMA_ADDRESS],
];

export default function AboutScreen() {
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, { paddingHorizontal: space.margin, paddingTop: space.inset, paddingBottom: space.pause }]}
    >
      <Image
        source={require("../assets/photos/forma-vehicule-patrouille.jpg")}
        style={{ width: "100%", aspectRatio: 1.8, borderRadius: radius.card }}
        contentFit="cover"
        accessibilityLabel="Véhicule de patrouille FORMA"
      />
      <Text className="pt-margin font-display text-[28px]" style={{ lineHeight: 34, letterSpacing: -0.4 }}>
        FORMA Event & Security
      </Text>
      <Text className="pt-stack text-[17px] text-muted-foreground" style={{ lineHeight: 24 }}>
        Une entreprise de services intégrés, ancrée à Kinshasa et tournée vers les besoins des organisations en République démocratique du Congo.
      </Text>
      {paragraphs.map((text) => (
        <Text key={text} className="pt-inset text-[17px]" style={{ lineHeight: 25 }}>
          {text}
        </Text>
      ))}
      <View className="pt-group">
        {legal.map(([label, value], i) => (
          <View key={label} className="gap-inline border-border py-item" style={{ borderBottomWidth: i === legal.length - 1 ? 0 : hairline }}>
            <Text className="text-[13px] text-muted-foreground">{label}</Text>
            <Text className="text-[17px]">{value}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
