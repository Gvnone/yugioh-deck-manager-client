# Yu-Gi-Oh Client

Week 10 separate client for the [Yu-Gi-Oh deck management backend](../ganduulga).

## Stack

- npm + webpack + webpack-dev-server (port **9000**)
- ESLint + dprint
- Sass (variables, nesting, mixins, `@each` loop) + Bootstrap + Bootswatch (Pulse)

## Features

- **SPA** navigation: Search / Add sections on one page (`display: block/none`, no Bootstrap JS)
- **Search** — `GET /api/decks?query=...` with async/await fetch
- **Add card** — `POST /api/cards/client` with async/await fetch, creating cards that are not otherwise creatable through the REST API
- **Add deck** — `POST /api/decks/client` with async/await fetch

## Run

```bash
# Backend first (port 8080)
cd ../ganduulga
docker compose up -d
./gradlew bootRun

# Client
npm install
npm start
```

## Scripts

| Command | Purpose |
|---|---|
| `npm start` | Dev server on http://localhost:9000 |
| `npm run build` | Production build to `dist/` |
| `npm run lint` | ESLint |
| `npm run fmt` | dprint format |
