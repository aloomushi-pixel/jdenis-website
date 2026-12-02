---
name: jdennis-autonomous-growth
description: Ecosistema Autónomo v4.0 (7 Pilares) de J. Denis Cosméticos con exactamente DOS loops diurnos en America/Mexico_City (cero madrugada): Loop 1 Principal (Autoperfeccionamiento Consciente SEO <=60c/<=160c + GEO + Catálogo/CRO + Monitores UX >=44x44px) y Loop 2 Secundario (Meta-Agente Auditor Continuo de Prompts), con candado SHA-256, Gobernanza Grupo A/B Nivel 1-3 y Anti-Spam Resend.
---

# Skill: J. Denis Ecosistema Autónomo Auto-Perfeccionable (Estándar Maestro v4.0 — 2 Loops)

Esta skill rige exclusivamente los **2 Loops Diurnos** de **J. Denis Cosméticos** (`https://jdenis.store`, Supabase `zdciwzeokkrwcxvsgusc`, Google Search Console `sc-domain:jdenis.store`, Dokploy `187.124.86.20:3000`).

> **Regla de Progressive Disclosure y Sincronización Pre-Plan:**
> 0. **Compuerta Cero Obligatoria (Git Sync Pre-Plan):** Antes de inspeccionar archivos, diagnosticar o redactar cualquier plan, ejecuta `node .agents/scripts/sync_repo_before_plan.js` (`git fetch --all --prune` + `git pull --rebase origin master`) para asegurar que el workspace esté `100%` al día con `origin/master`.
> 1. Verifica siempre `node .agents/scripts/verify_immutable_guardrails.js`.
> 2. Lee **únicamente** la referencia del loop que se disparó:
>    - **Loop 1 (Principal — Consciente SEO + GEO + CRO + Monitores UX):** [`references/loop1-consciente-seo-geo-ux.md`](references/loop1-consciente-seo-geo-ux.md)
>    - **Loop 2 (Secundario — Meta-Agente Auditor de Prompts):** [`references/loop2-meta-prompt-auditor.md`](references/loop2-meta-prompt-auditor.md)
> 3. Consulta las reglas y gobernanza en [`.agents/rules/reglas_autonomas_proyecto.md`](../../../.agents/rules/reglas_autonomas_proyecto.md).

## Matriz Resumen de los 2 Únicos Loops Autorizados (`America/Mexico_City`)

| Loop | ID / Sidecar | Horario Diurno (`America/Mexico_City`) | Modelo / Esfuerzo Óptimo | Dueño Exclusivo de |
| :--- | :--- | :--- | :--- | :--- |
| **Loop 1 (Principal)** | `jdenis-loop-consciente` | `5 10,15,20 * * *` (`10:05`, `15:05` y `20:05` hrs — 0 madrugada) | `Hydrogen (Low/Med)` en pulso limpio · `Hydrogen (High)` al editar/desplegar · `Argon (High)` en cruce profundo | `jdennis-digest-engine.mjs`, GSC `sc-domain:jdenis.store`, `<title> <=60c`, `<meta description> <=160c`, Schema `JSON-LD` 1:1, `/llms.txt`, búsqueda/CRO, Monitores UX (`>=44x44px`, `ux_feedback`, `js_exception`, CWV) y deploy Dokploy |
| **Loop 2 (Secundario)** | `jdenis-meta-prompt-auditor` | `45 20 1,6,11,16,21,26 * *` (días `1,6,11,16,21,26` a las `20:45` hrs CDMX) | `Gemini 4 Carbon (High)` | Auditoría de `.agents/state/prompt_performance_ledger.jsonl` + decisiones en `persistent_suggestions_queue.json`, refinamiento de `SKILL.md` / reglas mutables y evolución con respaldo de `prompt_maestro_ecosistema_autonomo_universal.md` |
