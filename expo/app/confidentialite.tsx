import { ScrollView } from "react-native";

import { Text } from "@/components/ui/Text";
import { FORMA_ADDRESS, FORMA_EMAIL } from "@/lib/forma";
import { readable } from "@/lib/layout";
import { space } from "@/lib/theme";

const sections = [
  {
    title: "Ce que nous recevons",
    body: "Lorsque vous envoyez une demande de devis, FORMA reçoit les informations que vous saisissez : pôle concerné, nom, organisation, téléphone, email, description du besoin, lieu et date souhaitée.",
  },
  {
    title: "À quoi cela sert",
    body: "Ces informations servent uniquement à étudier votre demande, à vous recontacter et à préparer une offre. Elles sont consultées par la direction de FORMA.",
  },
  {
    title: "Sur votre téléphone",
    body: "Un brouillon de votre demande est conservé sur cet appareil pour que vous puissiez la reprendre. Il est effacé après l’envoi.",
  },
  {
    title: "Vos demandes",
    body: `Pour consulter, corriger ou faire supprimer vos informations, écrivez à ${FORMA_EMAIL} ou à l’adresse : ${FORMA_ADDRESS}.`,
  },
];

export default function PrivacyScreen() {
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[readable, { padding: space.margin, paddingBottom: space.pause, gap: space.group }]}
    >
      {sections.map((section) => (
        <Text key={section.title} className="text-[17px]" style={{ lineHeight: 24 }}>
          <Text className="text-[17px] font-semibold">{section.title}{"\n"}</Text>
          {section.body}
        </Text>
      ))}
    </ScrollView>
  );
}
