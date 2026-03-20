# Strategia IT

Sito web del podcast **Diamo Voce alla Strategia IT** — riflessioni e conversazioni su tecnologia, business e innovazione.

## Stack

- [Astro](https://astro.build/) + TypeScript
- Content Collections per episodi, aziende e libri
- CSS custom (no framework)
- Deploy su GitHub Pages

## Sviluppo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy

Il sito viene deployato automaticamente su GitHub Pages tramite GitHub Actions ad ogni push su `main`.

## Struttura

```
src/
  content/       # Dati: episodi, aziende, libri (JSON)
  components/    # Componenti Astro riutilizzabili
  layouts/       # Layout base
  pages/         # Pagine del sito
  styles/        # CSS globali
```

## 📬 Segui il Build Log

Documento ogni esperimento, feature e lezione imparata costruendo strategiait.info nella mia newsletter settimanale.

[![Stack Decisions](https://img.shields.io/badge/Stack%20Decisions-Segui%20il%20viaggio-orange?style=flat-square&logo=substack)](https://stackdecisions.substack.com)
