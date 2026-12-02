# Loop 1 (Principal): Autoperfeccionamiento Consciente SEO + GEO + Catálogo/CRO + Monitores UX

## 1. Compuerta Cero (Git Sync Pre-Plan), Criptografía y Diagnóstico
0. Ejecuta **`node .agents/scripts/sync_repo_before_plan.js`** (`git fetch --all --prune` + `git pull --rebase origin master` + `git status`) **antes de diagnosticar, hacer un plan o editar cualquier archivo**.
1. Ejecuta `node .agents/scripts/verify_immutable_guardrails.js` (aborta si `exit != 0`).
2. Ejecuta `node scripts/jdennis-digest-engine.mjs --days=7` para inspeccionar:
   - Producción en Dokploy (`https://jdenis.store/__version.json` HTTP 200).
   - Telemetría 3D en Supabase (`analytics_events`, `ux_events`, `ux_sessions`, `website_orders`, `quotations`, `distributor_applications`).
   - **Monitores UX Conscientes v4.0:** `ux_feedback` (Buzón en vivo), `js_exception`, `unhandled_rejection`, `touch_target_violation` (`< 44×44 px` en móvil), `seo_hydration_audit`, `rage_click`, `dead_click`, `form_abandon` y Core Web Vitals (`TTFB`, `LCP`, `CLS`, `INP`).
   - **Google Search Console (`sc-domain:jdenis.store`):** Queries e impresiones en posición `4.0–15.0`, oportunidades de CTR y cobertura de `sitemap.xml`.
   - **GEO (Motores IA):** Tráfico referido de `ChatGPT`, `Perplexity`, `Claude`, `Gemini`, `Cici / Doubao AI` (`f_link_type=f_linkinlinenote`) y rastreo de `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot` sobre `/llms.txt` y rutas prerenderizadas.

## 2. Reglas Técnicas SEO, GEO y UX v4.0 (y Heurísticas Cero-Reintento)
- **SEO Estricto e Higiene SPA:** `100%` de rutas con `<title> <= 60` caracteres, `<meta name="description"> <= 160` caracteres (sin paréntesis abiertos ni preposiciones truncadas al final) y paridad `1:1` entre HTML prerenderizado, `usePageMeta` y Schema `JSON-LD`. Toda ruta secundaria/legal/cuenta debe invocar `usePageMeta` para no heredar `robots="noindex"` desde `/checkout` o `/pago-resultado`.
- **Ergonomía Táctil Móvil y Persistencia:** Todo control interactivo móvil (barras sticky, steppers en `Checkout`, píldoras/radios en `Shop` y `RegistroDistribuidor`) debe medir `>= 44×44 px`. Formularios multipaso con `<input type="file">` deben autoguardar borrador en `localStorage` (`try/catch`), y `/pago-resultado` debe deduplicar `purchase_complete` en `localStorage` + `sessionStorage` diferenciando CTAs para invitados vs. autenticados.
- **Aislamiento de UI Interna:** Mantener `UxFeedbackBubble` (`Mejora UX`) y paneles QA estrictamente restringidos a `/admin` para `ADMIN` (jamás exponerlos en rutas públicas). Si la tienda pública registra `0` fricciones, revisar ítems `PENDIENTE` preconsentidos (`GRUPO_A` Nivel 1–2) en `.agents/state/persistent_suggestions_queue.json`.
- **Higiene de Excepciones JS y Tipado Telemetría:** Ignorar fallos de `ServiceWorker` (`sw.js`) de crawlers headless; atender con prioridad cualquier `js_exception` humano real (manteniendo el shim WebView en `index.html`). Al llamar `trackEvent`, usar únicamente categorías válidas de `EventCategoryTelemetry`: `'navigation' | 'ecommerce' | 'ux_friction' | 'pwa' | 'operations' | 'performance' | 'seo_geo'`.
- **Búsqueda Interna:** Cero búsquedas reales con `results=0` cuando exista equivalente en catálogo, y exclusión de `BROAD_SYNONYM_HYPERNYMS` en prefijos cortos (`< 5c`).
- **Ejecución Shell Windows y Deploy Dokploy:** En PowerShell 5.1 no usar `&&`; encadenar con `; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }` y scripts inline con `@' ... '@ | node --input-type=module -`. Consultar delta en Supabase vía REST (`analytics_events` columnas `path`, `metadata`). Tras `git push origin master`, desplegar en Dokploy (`K5ptRlcqXHsqe0u1U5y6w`) verificando exclusivamente `/api/application.one` ordenado por `createdAt DESC` hasta `status === 'done'` + `builtAt` actualizado en `/__version.json`.

## 3. Gobernanza por Rol y Magnitud (Pilar 4)
- **👑 Grupo A (`ADMIN`, `SUPERVISOR`, `ADVISOR` + Monitores Técnicos Objetivos):**
  - **Nivel 1 (Menor)** y **Nivel 2 (Mediano 100% retrocompatible):** Implementar en el acto, validar `cd website; npx.cmd tsc -b --noEmit; npm.cmd run build` (`0` errores), hacer `git commit && git push origin master`, desplegar en Dokploy (`http://187.124.86.20:3000`, App `K5ptRlcqXHsqe0u1U5y6w`) y verificar `/__version.json`.
- **📋 Grupo B (`CLIENT`, `DISTRIBUIDOR`, `EJECUTIVO`, `FABRICA`, `VISITOR`):**
  - **No ejecutar en automático.** Diagnosticar archivo/capa exacta, redactar propuesta técnica y registrar en `.agents/state/persistent_suggestions_queue.json` como `EN_COLA_AUTORIZACION`.
- **🔴 Nivel 3 (Mayor / Arquitectónico / Precios / Fiscal / BD):**
  - **No ejecutar en automático.** Documentar plan técnico y registrar como `EN_ANALISIS_MAYOR` en `.agents/state/persistent_suggestions_queue.json`.

## 4. Cierre Anti-Spam y Registro en Ledger (Pilar 5 y 7)
Ejecuta siempre al cerrar:
```bash
node scripts/jdennis-evolution-notifier.mjs --run=1 --loop="loop1-consciente" --model="Gemini 4 Hydrogen (High)" --version="v4.0.X-..." --cycle=N --status="IMPLEMENTED|POSTPONED|ACTION_REQUIRED" --summary="..." --findings="..." --changes="..." --postponed="..." --commit="<sha>"
```
- En pulsos `POSTPONED` con `0` cambios y `0` ítems nuevos en cola, el script registra en `autonomous_evolution_logs` y `.agents/state/prompt_performance_ledger.jsonl` **sin enviar correo spam** (máximo 2 cortes ejecutivos diarios).
