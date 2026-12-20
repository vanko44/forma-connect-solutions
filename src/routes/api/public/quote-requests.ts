import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { apiError, apiHandlers, apiPost } from "@/lib/api-route";

// Same pôles as the website's quote form, so requests from the phone and the site read alike in FORMA Admin.
const QuoteInput = z.object({
  pole: z.enum([
    "Sécurité",
    "Événement",
    "Photo / Vidéo",
    "Publicité",
    "Formation",
    "Facility Management",
    "Solution multiservices",
  ]),
  name: z.string().trim().min(2).max(100),
  organization: z.string().trim().max(120).optional(),
  phone: z.string().trim().min(9).max(20),
  email: z.email().max(255).optional(),
  needs: z.string().trim().min(15).max(1500),
  place: z.string().trim().min(2).max(120),
  desiredDate: z.string().trim().max(40).optional(),
});

export const Route = createFileRoute("/api/public/quote-requests")({
  server: {
    handlers: apiHandlers(
      // No account needed: the request only lands in FORMA's own quote inbox, so it is rate-limited per caller.
      apiPost({
        name: "createQuoteRequest",
        public: true,
        input: QuoteInput,
        output: z.object({ received: z.boolean() }),
        handler: async ({ input, supabase, userId, request }) => {
          const digits = input.phone.replace(/\D/g, "");
          if (digits.length < 9 || digits.length > 15) throw apiError(400, "Numéro de téléphone invalide");
          const ip =
            request.headers.get("cf-connecting-ip") ??
            request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
            "unknown";
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const hit = await supabaseAdmin.rpc("api_rate_hit", {
            _key: `quote:${ip}`,
            _window_seconds: 3600,
            _max: 5,
          });
          if (hit.error) throw hit.error;
          if (!hit.data) throw apiError(429, "Trop de demandes. Réessayez plus tard.");
          const { error } = await supabase.from("quote_requests").insert({
            user_id: userId,
            pole: input.pole,
            name: input.name,
            organization: input.organization || null,
            phone: input.phone,
            email: input.email ?? null,
            needs: input.needs,
            place: input.place,
            desired_date: input.desiredDate || null,
          });
          if (error) throw error;
          return { received: true };
        },
      }),
    ),
  },
});
