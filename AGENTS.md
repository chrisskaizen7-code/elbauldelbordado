<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Business details (WhatsApp number, Facebook URL, hours, location, slogan) live only in `src/lib/site.ts`; build WhatsApp links with `whatsappLink()`. Why: one place to update contact data.
- Scroll animations use `src/components/Reveal.tsx` (`.reveal` in `src/styles.css`). Why: consistent motion that respects reduced-motion.
- UI copy is Colombian Spanish; colors come from tokens in `src/styles.css` (`primary` = brand blue, `gold`/`accent` = brand gold). Why: brand consistency.
- Small text on light backgrounds uses `text-gold-ink`; `gold` is for lines, borders and button fills, `gold-soft` for text on `primary`. Why: brand gold alone fails WCAG AA as text on linen.
- Fluid sizing comes from the `text-display`, `text-headline`, `text-lede`, `section-y` and `gutter` utilities in `src/styles.css`. Why: one adaptive scale instead of per-breakpoint sizes.
- The hero film lives in `src/components/HeroVideo.tsx`: poster equals the film's first frame, it never autoplays under reduced motion or Save-Data, and it keeps its pause button. Photos use `<Reveal variant="mask">`, and every image reserves its space (`width`/`height` or grid rows). Why: no layout shift and accessible motion.
- Large media (video) is stored as a `.asset.json` pointer in `src/assets`, not as a binary in the repo. Why: keeps the repository light.
