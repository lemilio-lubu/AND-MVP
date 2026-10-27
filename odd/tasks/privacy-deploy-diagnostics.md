# Privacy policy and deployment diagnostics
Objective: Publish the supplied ANDMD privacy policy and investigate reported deployment regressions.
Branch: `codex/privacy-deploy-diagnostics` | Delivery: ask-on-risk | Runner: npm run lint; npm run build; local browser check. Forecast: <400 authored lines.

## Specs
- S1: "vamos a agrega la politica de privacidad a los links, para pautar en linkdlen entonces requiere de la politica de privacidad." Publish the supplied PDF unchanged through a dedicated public privacy page, and point existing privacy references to it. Check the route, document link, and existing registration/footer links.
- S2: "y cuando se despliga no se porque se solapa" Diagnose the overlapping elements with the affected production route and viewport before changing layout. Check a reproduction and the corresponding responsive state.
- S3: "cuando hago push se elimna la conexion hacia el zoho" Diagnose the production configuration without exposing or committing credentials. Check deployment configuration and an authorized production error/status if available.
- S4: "y tambien se borra el icono de la pestaña y se vuelve a lo del vercel" Diagnose the production favicon against the repository asset and deployed response before changing it.
- S5: "si quieres nos conectamos por ssh" Treat SSH as optional; do not connect until destination, operation, and credential/session are explicitly authorized.

## Tasks
- T1 [S1] inline | pending | commit: pending
- T2 [S2-S5] inline investigation | pending production evidence | commit: n/a

## Log
- L1 (2026-10-26): "vamos a agrega la politica de privacidad a los links, para pautar en linkdlen entonces requiere de la politica de privacidad. y cuando se despliga no se porque se solapa y cuando hago push se elimna la conexion hacia el zoho y tambien se borra el icono de la pestaña y se vuelve a lo del vercel si quieres nos conectamos por ssh"
- L2 (2026-10-26): Git worktree was clean at start. The footer privacy link is `#`; registration policy labels are plain spans. `app/icon.png` already contains the AND mark. Deploy copies `/home/ubuntu/app/.env.front` into frontend `.env`; production file contents and deployed behavior have not been inspected. CodeGraph initialization was unavailable because `gentle-ai` is not installed in PATH. Engram mirror pending because memory tools are unavailable in this session.
