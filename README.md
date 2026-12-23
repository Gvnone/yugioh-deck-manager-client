# Yu-Gi-Oh Deck Manager: client

A small one-page web app that talks to the REST API of
[yugioh-deck-manager](https://github.com/Gvnone/yugioh-deck-manager): search decks, add a card, add a deck.

![Search results with the archetype and duelist of each deck](docs/screenshot.png)

## What it does

| Page        | API call                   |
|-------------|----------------------------|
| Search      | `GET /api/decks?query=...` |
| Add a card  | `POST /api/cards/client`   |
| Add a deck  | `POST /api/decks/client`   |

Mistakes from the server are shown on the page, and you also get a clear message when the back end is not running.

## Built with

Plain JavaScript (no framework), webpack 5, Sass, Bootstrap with the Bootswatch theme Pulse, ESLint and dprint.

## Run it

1. Start [yugioh-deck-manager](https://github.com/Gvnone/yugioh-deck-manager) first, on port 8080.
2. Then, with Node.js:

   ```bash
   npm install
   npm start
   ```

3. Open http://localhost:9000. Use exactly this address, the back end only accepts calls from there.

| Command         | What it does                      |
|-----------------|-----------------------------------|
| `npm start`     | development server on port 9000   |
| `npm run build` | production build in `dist/`       |
| `npm run lint`  | ESLint                            |
| `npm run fmt`   | formats the code with dprint      |

The address of the back end is in `src/deck-client.js`.

## About

I built this by myself. It is a fan project: Yu-Gi-Oh! and its characters belong to their owners.
