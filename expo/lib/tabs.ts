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
  { name: "index", title: "Accueil", sf: { default: "house", selected: "house.fill" }, md: "home", web: "home" },
  { name: "devis", title: "Devis", sf: { default: "doc.text", selected: "doc.text.fill" }, md: "description", web: "description" },
  { name: "contact", title: "Contact", sf: { default: "phone", selected: "phone.fill" }, md: "call", web: "call" },
  { name: "menu", title: "Menu", sf: { default: "line.3.horizontal", selected: "line.3.horizontal" }, md: "menu", web: "menu" },
];
