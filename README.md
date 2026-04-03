# LearnHub

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com/souvikpramanikgit/LearnHub)
[![License](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](./CONTRIBUTING.md)
[![Node](https://img.shields.io/badge/node-18%2B-blue)](https://nodejs.org)
[![Framework](https://img.shields.io/badge/docusaurus-3.8.1-green)](https://docusaurus.io)

**One-line description:** An open-source interactive platform to master technology skills.

![LearnHub Preview](static/img/preview.png)

---

## Why LearnHub?

- ✅ **Learn by doing:** Live code playground powered by Monaco Editor — no setup required
- ✅ **Stay on track:** Built-in progress tracking so you always know what's next
- ✅ **Test yourself:** Interactive quizzes at the end of every module
- ✅ **All in one place:** Web Dev, AI, Blockchain, DevOps, and DSA under one roof
- ✅ **Free forever:** Fully open-source, no paywalls, no accounts required

---

## Quick Start

```bash
# Clone the repository
git clone https://github.com/souvikpramanikgit/LearnHub.git

# Install dependencies
cd LearnHub && npm install

# Start the dev server
npm start
```

Open [http://localhost:3000](http://localhost:3000) — you're ready to learn!

---

## Installation

### Prerequisites

- Node.js 18+
- npm 9+ or yarn 1.22+

### Option 1: npm

```bash
git clone https://github.com/souvikpramanikgit/LearnHub.git
cd LearnHub
npm install
```

### Option 2: yarn

```bash
git clone https://github.com/souvikpramanikgit/LearnHub.git
cd LearnHub
yarn install
```

### Option 3: Build for production

```bash
npm run build
npm run serve
```

---

## Usage

### Start learning

Visit any course from the sidebar and follow the structured modules in order.

### Use the code playground

```bash
# Navigate to the playground from the top nav
More → Code Playground
```

Write, edit, and run code live in the browser. No local setup needed.

### Track your progress

Each course has a built-in progress bar. Complete modules and quizzes to advance.

### Watch video lectures

```bash
# Access video content from the top nav
More → Video Lectures
```

---

## Courses

| Domain | Level | Modules | Path |
|---|---|---|---|
| 🌐 Web Development | Beginner → Advanced | 44 | `/docs/web-development/` |
| 🤖 Artificial Intelligence | Intermediate | 20 | `/docs/AI/` |
| 🎨 Generative AI | Intermediate | 18 | `/docs/generative-ai/` |
| ⛓️ Blockchain Development | Advanced | 22 | `/docs/blockchain-development/` |
| 🧮 Data Structures & Algorithms | Beginner → Intermediate | 32 | `/docs/data-structure-algorithms/` |
| 🚀 DevOps | Intermediate | 26 | `/docs/devops/` |

---

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Docusaurus | 3.8.1 |
| Frontend | React | 19.1.1 |
| Language | TypeScript | 5.6.2 |
| Code Editor | Monaco Editor | 4.6.0 |
| Diagrams | Mermaid.js | ^3.8.1 |
| Analytics | Vercel Analytics | latest |

---

## Project Structure

```
LearnHub/
├── .github/                  # GitHub Actions & PR templates
├── docs/                     # All educational content (MDX)
│   ├── AI/
│   ├── blockchain-development/
│   ├── data-structure-algorithms/
│   ├── devops/
│   ├── generative-ai/
│   ├── notes/
│   └── web-development/
├── blog/                     # Blog posts and articles
├── src/
│   ├── components/
│   │   ├── CodePlayground/   # Monaco-based live editor
│   │   ├── CourseProgress.tsx
│   │   ├── Quiz.tsx
│   │   ├── ScrollProgressBar.tsx
│   │   └── ScrollToTopButton.tsx
│   ├── css/                  # Global styles
│   ├── pages/                # Custom pages
│   └── theme/                # Docusaurus theme overrides
├── static/
│   ├── img/
│   └── videos/
├── docusaurus.config.ts      # Site configuration
├── sidebars.ts               # Sidebar navigation
├── package.json
└── tsconfig.json
```

---

## Available Scripts

| Script | Description |
|---|---|
| `npm start` | Start local dev server at localhost:3000 |
| `npm run build` | Build for production |
| `npm run serve` | Preview the production build locally |
| `npm run typecheck` | Run TypeScript type checking |

---

## Roadmap

- [x] Live code playground
- [x] Progress tracking system
- [x] Quiz functionality
- [x] Video lecture integration
- [x] Blog system
- [x] Dark / light mode
- [ ] User authentication & profiles
- [ ] Certificate generation
- [ ] Mobile app
- [ ] Multi-language support

See our [issues page](https://github.com/souvikpramanikgit/LearnHub/issues) for the full roadmap.

---

## Contributing

Contributions are what make open source great. All contributions are welcome!

**Quick contribution guide:**

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

**What you can contribute:**
- Add new learning modules
- Fix bugs or typos
- Improve UI/UX
- Write blog posts
- Translate content

Look for issues labeled `good first issue` or `help wanted` to get started.

Read [CONTRIBUTING.md](./CONTRIBUTING.md) for full guidelines.

---

## Troubleshooting

### Error: "Cannot find module"

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Error: "Port 3000 already in use"

```bash
# Find and kill the process using the port
lsof -i :3000
kill -9 [PID]

# Or start on a different port
npm start -- --port 3001
```

### Build fails after changes

```bash
# Run type checking first to find errors
npm run typecheck

# Then rebuild
npm run build
```

### Still stuck?

- Check [existing issues](https://github.com/souvikpramanikgit/LearnHub/issues)
- Open a [new issue](https://github.com/souvikpramanikgit/LearnHub/issues/new)

---

## License

MIT © [LearnHub Contributors](https://github.com/souvikpramanikgit/LearnHub/graphs/contributors)

---

## Acknowledgements

- [Docusaurus](https://docusaurus.io) — The static site framework powering LearnHub
- [Monaco Editor](https://microsoft.github.io/monaco-editor) — The in-browser code editor
- [Mermaid.js](https://mermaid.js.org) — Diagram and chart rendering
- [Lucide React](https://lucide.dev) — Clean, consistent icon set
- All contributors who help make LearnHub better every day 💙

---

<div align="center">

If LearnHub helped you, give it a ⭐ — it helps more people find the project!

</div>
