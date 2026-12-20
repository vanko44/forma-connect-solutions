import type { AndroidSymbol, SFSymbol } from "expo-symbols";

export type AppTab = {
  name: string;
  title: string;
  sf: { default: SFSymbol; selected: SFSymbol };
  md: AndroidSymbol;
  web: AndroidSymbol;
};

/** The app's places, defined once: the phone tab bar and Quick view's bar both map over this list. */
export const tabs: AppTab[] = [
  { name: "index", title: "Services", sf: { default: "shield", selected: "shield.fill" }, md: "shield", web: "shield" },
  { name: "devis", title: "Devis", sf: { default: "doc.text", selected: "doc.text.fill" }, md: "description", web: "description" },
  { name: "contact", title: "Contact", sf: { default: "phone", selected: "phone.fill" }, md: "call", web: "call" },
];
