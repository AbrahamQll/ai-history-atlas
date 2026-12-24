# AI History Atlas

An interactive, primary-source archival atlas tracing the global intellectual and technological prehistory and evolution of Artificial Intelligence from **c. 800 BCE to 2026 CE**.

## Scope & Contents

- **76 historical milestones** (`src/data/events.json`, `src/i18n/events/en.json`) organized across **7 historical eras** and **7 converging intellectual lineages** (Formal Logic, Linguistics, Automata, Control / RL, Computation, Info & Probability, Neural Nets).
- **130 locally hosted archival images** (`public/images/`, catalogued in `src/data/media.json`), each with Wikimedia Commons provenance, creator credit, license metadata, dimensions, and source URL.
- **16 interactive ML & AI laboratories** (`src/components/atlas/InteractiveLabs.tsx`, `src/components/labs/`):
  1. Ramon Llull Volvelle (1308)
  2. McCulloch–Pitts (1943) vs. Rosenblatt Perceptron (1958)
  3. Syllogism & Relay Gates (350 BCE / 1937)
  4. Turing Machine (1936)
  5. Live Optimizer Race: SGD vs. Momentum vs. Adam (1986 / 2014)
  6. XOR Backpropagation MLP (1986)
  7. 2D Convolution, ReLU & Max-Pooling CNN (1989 / 2012)
  8. Shannon Entropy (1948)
  9. Bayes & Softmax Temperature Sampler (1763 / 2020s)
  10. Multi-Head Scaled Dot-Product Self-Attention (2017)
  11. Interactive K-Means++ Clustering & Voronoi Regions (1957 / 2007)
  12. Polynomial Regression, Overfitting & Ridge Regularization (1805 / 1970)
  13. Support Vector Machine & RBF Kernel Trick (1995)
  14. Hopfield Associative Memory & Lyapunov Energy Descent (1982 / 2024)
  15. Q-Learning Reinforcement Learning Gridworld (1989 / 2016)
  16. Live Byte-Pair Encoding (BPE) Tokenizer & N-Gram Language Model (2016 / 2020s)
- **5 editorial themes** (Parchment, Obsidian, Swiss, Botanical, Porcelain).
- **14 locale routes** (including RTL layouts for Arabic, Persian, and Urdu).

## Translation Status

The atlas supports 14 locale routes with automatic English fallback and explicit per-entry fallback badges:

| Locale | Status |
| :--- | :--- |
| `en` (English) | Complete source edition (`76/76` entries + full UI, monograph, labs & errata) |
| `fa` (Persian / فارسی) | Complete (`76/76` entries + full UI, monograph, labs & errata, RTL) |
| `ar` (Arabic / العربية) | Complete (`76/76` entries + full UI, monograph, labs & errata, RTL) |
| `de` (German / Deutsch) | Complete (`76/76` entries + full UI, monograph, labs & errata) |
| `fr` (French / Français) | Complete (`76/76` entries + full UI, monograph, labs & errata) |
| `nl` (Dutch / Nederlands) | Complete (`76/76` entries + full UI, monograph, labs & errata) |
| `fi`, `hi`, `ja`, `ko`, `ru`, `tr`, `ur`, `zh` | Route & typography scaffolding ready; currently falls back to EN source |

## Research Methodology & Documents

- **[`research000.md`](./research000.md)** — Consolidated, revised historical investigation and bibliography.
- **[`research001.md`](./research001.md)** & **[`research002.md`](./research002.md)** — Earlier English and Persian drafts, **explicitly marked as superseded** and retained only for transparency.

The atlas explicitly separates verified primary-source facts from modern retrospective analogies (e.g., Pāṇini's grammar vs. modern formal-language theory, Talmudic narrative vs. the Turing Test), distinguishes automation/mechanical regulation from adaptive intelligence, and corrects common historiographical errors (such as al-Jazarī's unverified birth year and device count, McCulloch–Pitts 1943 vs. Rosenblatt 1958 formulas, DeepSeek-R1-Zero vs. DeepSeek-R1 training pipelines, and UN Panel establishment vs. appointment dates).

## Project Structure

```text
/
├── public/
│   └── images/          # 130 locally stored archival images (Wikimedia Commons)
├── src/
│   ├── components/
│   │   ├── atlas/       # AtlasShell, MonographEssay, ErrataSourcesView, WorldMap, etc.
│   │   └── labs/        # Standalone interactive lab simulations
│   ├── data/
│   │   ├── events.json  # 76 milestone records, coordinates, citations & URLs
│   │   └── media.json   # Provenance, credits, licenses & captions for all 130 images
│   ├── i18n/            # Locale config, fallback loader, UI & event translations
│   ├── layouts/         # Base Astro layouts (RTL/LTR, themes, fonts)
│   ├── pages/           # Landing page + 14 locale routes
│   └── styles/          # Global design tokens and theme styles
├── research000.md       # Current consolidated research document
├── research001.md       # Superseded earlier English draft
└── research002.md       # Superseded earlier Persian draft
```

## Development

```sh
npm install
npm run dev        # Start local dev server (or `astro dev --background`)
npm run build      # Build production static site to ./dist/
npm run preview    # Preview the built site locally
```

## Deployment & License

Built with **Astro**, **React**, **TypeScript**, **Tailwind CSS**, **D3 / TopoJSON**, and **KaTeX**. Deployed via GitHub Actions (`.github/workflows/deploy.yml`).

- Code license: see [`LICENSE`](./LICENSE).
- Archival images: individually licensed (Public Domain, CC0, CC BY-SA, etc.) as recorded per item in [`src/data/media.json`](./src/data/media.json).
