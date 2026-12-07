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

- All wedding content (names, dates, events, media, English and Hindi wording) lives in `src/config/wedding.ts`; components in `src/components/newspaper/` read from it and hard-code no copy. Why: details must change without touching component structure.
- Sizes inside the newspaper use `cqw` (percent of the `.paper` container width), with `clamp()` floors for small text. Why: the sheet keeps the same proportions on phones and desktop without overflow.
- Dates are formatted by `formatDate` from the translation tables, never `Intl`/`toLocaleString`. Why: server and browser output must match and follow the event's timezone, not the viewer's.
- Generated or uploaded media is stored as `*.asset.json` pointers in `src/assets/`. Why: keeps binaries out of the repository.
