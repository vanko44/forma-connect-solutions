import { quotePoles, type QuotePole } from "./quote-poles";

export type QuoteDraft = {
  pole: QuotePole | "";
  name: string;
  organization: string;
  phone: string;
  email: string;
  needs: string;
  place: string;
  /** YYYY-MM-DD */
  date: string;
};

export const emptyDraft: QuoteDraft = {
  pole: "",
  name: "",
  organization: "",
  phone: "",
  email: "",
  needs: "",
  place: "",
  date: "",
};

/** Accepts the usual Congolese formats: 0977528234, +243 977 528 234, 081 234 5678… */
export function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

export const isQuotePole = (value: unknown): value is QuotePole =>
  typeof value === "string" && (quotePoles as readonly string[]).includes(value);

export type QuoteErrors = Partial<Record<keyof QuoteDraft, string>>;

/** The same rules as the website's quote form. */
export function validateQuote(draft: QuoteDraft): QuoteErrors {
  const errors: QuoteErrors = {};
  if (!draft.pole) errors.pole = "Choisissez un pôle.";
  if (draft.name.trim().length < 2) errors.name = "Indiquez votre nom.";
  if (!isValidPhone(draft.phone)) errors.phone = "Numéro incomplet, par exemple 0977 528 234.";
  if (draft.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim()))
    errors.email = "Adresse email incomplète.";
  if (draft.needs.trim().length < 15) errors.needs = "Décrivez votre besoin en quelques mots de plus.";
  if (draft.place.trim().length < 2) errors.place = "Indiquez la commune ou le lieu.";
  return errors;
}

export const dateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function quoteMessage(d: QuoteDraft): string {
  return `DEMANDE DE DEVIS FORMA\n\nPôle : ${d.pole}\nNom : ${d.name.trim()}\nOrganisation : ${d.organization.trim() || "—"}\nTéléphone : ${d.phone.trim()}\nEmail : ${d.email.trim() || "—"}\n\nDétails du besoin :\n${d.needs.trim()}\n\nCommune / Lieu : ${d.place.trim()}\nDate souhaitée : ${d.date || "—"}`;
}
