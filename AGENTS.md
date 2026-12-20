<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

- Keep operational photography needed on external Git/Vercel deployments as files under `public/images/` so asset paths work on every host.
- Grant direction administrator roles in database triggers after email confirmation, because UI email matching is not an authorization boundary.
- Store optional mission team names inside the offer JSON and share role definitions across editing and rendering, so legacy offers remain readable and client/print output stays consistent.

- Generate client-side offer downloads from the original PDF template, preserving annexes; embed PDF pages in PowerPoint to retain the exact visual layout without external account connections.
- Keep partner mission orders in an admin-RLS-protected table; derive payment status and balance from persisted amounts to prevent conflicting financial states.
- Keep security field logs and per-site instructions admin-RLS-protected and linked to existing security sites so operational history remains attributable.
- Recover stale route-module loads with a session-scoped bounded reload and retain a visible retry screen so deployment updates cannot cause reload loops.
- Keep page motion in one shared IntersectionObserver controller and reusable scroll hook; exclude forms and official documents from automatic reveals, and immediately expose content under reduced motion.
- Use shared FormField for floating text labels while keeping native date, numeric, select and multiline labels persistent; preserve existing validation and submission rules.
- Keep public institutional identity, service domains and commitments in shared presentation components so homepage and corporate pages stay consistent without changing private workflows.
- Keep private portal routes under the authenticated gate, with independent navigation and user-scoped server functions; public presentation remains unchanged.
- Store portal business dossiers in typed records with owner/provider links, validated lifecycle triggers and private document metadata; retain legacy operational modules for sensitive direction workflows.
- Read quote details through the caller-scoped portal_quotes view, not unrestricted offer columns, so unapproved offers remain inaccessible through direct browser requests.
- Authorize each portal environment server-side before loading dossiers; keep delegated staff separate from the confirmed Direction portal to prevent mixed-privilege screens and cache reuse.
- Use a local typed translation catalog and shared language context; preserve French fallback and original official documents rather than translating stored business content.
- Bind static interface sentences, labels and descriptions to the shared translation context; preserve native option values, submitted text and original official documents across languages.
- Derive portal overview priorities and charts only from caller-authorized persisted records; keep overview presentation separate from record editing to preserve existing workflows.
- Convert approved quotes idempotently into existing contract/service records; validate parent kinds and tenant ownership in database triggers, and link approved reports to client-visible services without exposing partner missions.
- Keep tactical instructions and team identities on private mission records, never client-readable service records; clear protected query caches on identity transitions.
- The phone app under `expo/` reads and writes data only through zod-declared operations in `src/routes/api/public/` and its generated client, because installed builds keep depending on that contract.
