// lovable-skill: expo-backend-api@14. Generated from src/routes/api/public/ by `bun run gen:api`; do not edit.
import { api, setTokenProvider } from "./lovable-api";
import { getAccessToken } from "./api-auth";

export { ApiError } from "./lovable-api";

setTokenProvider(getAccessToken);

export interface CreateQuoteRequestInput {
  pole:
    | "Sécurité"
    | "Événement"
    | "Photo / Vidéo"
    | "Publicité"
    | "Formation"
    | "Facility Management"
    | "Solution multiservices";
  name: string;
  organization?: string;
  phone: string;
  email?: string;
  needs: string;
  place: string;
  desiredDate?: string;
}
export interface CreateQuoteRequestOutput {
  received: boolean;
}
export function createQuoteRequest(input: CreateQuoteRequestInput): Promise<CreateQuoteRequestOutput> {
  return api.post<CreateQuoteRequestOutput>(`/api/public/quote-requests`, input);
}
