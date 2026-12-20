import { expect, test } from "bun:test";

import { emptyDraft, isValidPhone, quoteMessage, validateQuote } from "./quote";

const filled = {
  ...emptyDraft,
  pole: "Sécurité" as const,
  name: "Aline Mbuyi",
  phone: "+243 977 528 234",
  needs: "Gardiennage de nuit pour un entrepôt.",
  place: "Gombe",
  date: "2027-01-10",
};

test("accepts the usual Congolese phone formats and refuses short numbers", () => {
  expect(isValidPhone("0977528234")).toBe(true);
  expect(isValidPhone("+243 977 528 234")).toBe(true);
  expect(isValidPhone("12345")).toBe(false);
});

test("a complete request has no error; a need under 15 characters is refused", () => {
  expect(validateQuote(filled)).toEqual({});
  expect(validateQuote({ ...filled, needs: "Gardien" }).needs).toBeDefined();
  expect(validateQuote({ ...filled, pole: "" }).pole).toBeDefined();
  expect(validateQuote({ ...filled, email: "aline@" }).email).toBeDefined();
});

test("the message sent to FORMA carries the pôle, the contact and the place", () => {
  const text = quoteMessage(filled);
  expect(text).toContain("Pôle : Sécurité");
  expect(text).toContain("Téléphone : +243 977 528 234");
  expect(text).toContain("Commune / Lieu : Gombe");
});
