/** The pôle names the quote form sends; the same wording as the website's form. */
export const quotePoles = [
  "Sécurité",
  "Événement",
  "Photo / Vidéo",
  "Publicité",
  "Formation",
  "Facility Management",
  "Solution multiservices",
] as const;
export type QuotePole = (typeof quotePoles)[number];
