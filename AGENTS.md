# Shopify Theme Agent Guide

## Goal
Make minimal, high-quality Shopify theme changes with the smallest safe context.

## Repo layout
- `sections/`: Online Store 2.0 section Liquid files.
- `snippets/`: reusable Liquid partials.
- `templates/`: JSON templates.
- `layout/theme.liquid`: global layout.
- `assets/`: JS, CSS, images.
- `config/settings_schema.json`: theme editor settings schema.
- `locales/`: translations.

## Before editing
- Inspect only files directly related to the task.
- Prefer `rg` over opening broad directories.
- Do not read generated/build/vendor files unless necessary.
- First identify: affected section/snippet/asset/template/settings.

## Coding standards
- Keep changes minimal and localized.
- Reuse existing snippets/classes/settings patterns.
- Avoid duplicating Liquid logic.
- Preserve Shopify theme editor compatibility.
- Do not introduce new dependencies unless explicitly asked.
- Prefer accessible HTML: labels, alt text, semantic buttons/links.
- Avoid large JS rewrites; patch only the needed behavior.

## Commands
- Search: `rg "term" sections snippets assets templates layout config`
- Lint if available: `npm run lint`
- Build if available: `npm run build`
- Theme check if available: `shopify theme check`

## Done means
- Explain changed files.
- Explain why the fix is minimal.
- Mention tests/checks run or why skipped.
