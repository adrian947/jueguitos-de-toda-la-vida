# Arcade Game Hub

A collection of classic games built with React, TypeScript and Vite, served through a unified arcade dashboard.

## Games included

- **Connect Four** — Drop discs and get four in a row. Player vs Player or Player vs CPU.
- **Tic Tac Toe** — Classic 3×3 grid. Player vs Player or Player vs CPU.
- **Rock Paper Scissors** — Classic mode (3 choices) and Bonus mode (5 choices: Rock, Paper, Scissors, Lizard, Spock).
- **Memory** — Flip cards and find matching pairs.

## Tech stack

- React 19 + TypeScript
- Vite 8
- Plain CSS (no framework)
- Docker + Nginx (production)

---

## Getting started

### Option A — Local (no Docker)

**Requirements:** Node.js 18+

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

### Option B — Docker (development with hot-reload)

**Requirements:** Docker + Docker Compose

```bash
docker compose -f docker-compose.dev.yml up
```

Open [http://localhost:5173](http://localhost:5173).

Changes to source files are reflected immediately — no rebuild needed.

To stop:

```bash
docker compose -f docker-compose.dev.yml down
```

---

### Option C — Docker (production build)

Builds the app and serves it through Nginx.

```bash
docker compose up --build
```

Open [http://localhost:8080](http://localhost:8080).

To stop:

```bash
docker compose down
```

---

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
