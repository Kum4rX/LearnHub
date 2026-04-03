<div align="center">

<img src="static/img/logo.png" alt="LearnHub Logo" width="120" height="120" />

# LearnHub

**Master technology. One module at a time.**

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Visit_Site-6366f1?style=for-the-badge)](https://learnhub-demo.vercel.app)
[![GitHub Stars](https://img.shields.io/github/stars/souvikpramanikgit/LearnHub?style=for-the-badge&color=f59e0b)](https://github.com/souvikpramanikgit/LearnHub/stargazers)
[![Forks](https://img.shields.io/github/forks/souvikpramanikgit/LearnHub?style=for-the-badge&color=10b981)](https://github.com/souvikpramanikgit/LearnHub/network/members)
[![License](https://img.shields.io/github/license/souvikpramanikgit/LearnHub?style=for-the-badge&color=3b82f6)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-brightgreen?style=for-the-badge)](./CONTRIBUTING.md)

<br/>

> An open-source, interactive learning platform for Web Development, AI, Blockchain, DevOps, and more — built with Docusaurus, React, and TypeScript.

<br/>

[🚀 Get Started](#-getting-started) · [📚 Explore Docs](#-learning-categories) · [🤝 Contribute](#-contributing) · [🐛 Report Bug](https://github.com/souvikpramanikgit/LearnHub/issues)

---

</div>

<br/>

## 📸 Preview

> _Interactive learning with a live code playground, quizzes, progress tracking, and video lectures._

```
┌─────────────────────────────────────────────────────┐
│  LearnHub  🌐   Tutorials   Blog   ▾ More           │
├─────────────────────────────────────────────────────┤
│                                                     │
│   Master Technology Skills                         │
│   with Interactive Learning                        │
│                                                     │
│   [Web Dev]  [AI]  [Blockchain]  [DSA]  [DevOps]   │
│                                                     │
│   ▶ Code Playground   📊 Track Progress   📝 Quiz  │
└─────────────────────────────────────────────────────┘
```

<br/>

## ✨ Features

| Feature | Description |
|---|---|
| 🖥️ **Live Code Playground** | Write and run code in the browser using Monaco Editor |
| 📊 **Progress Tracking** | Visual indicators to monitor your course completion |
| 🧠 **Interactive Quizzes** | Test your knowledge at the end of each module |
| 🎥 **Video Lectures** | Embedded video content for visual learners |
| 📝 **Blog System** | Articles, tutorials, and project updates |
| 🌗 **Dark / Light Mode** | Full theme support for comfortable reading |
| 📱 **Responsive Design** | Seamlessly works on desktop, tablet, and mobile |
| ⚡ **Fast & Static** | Powered by Docusaurus — blazing-fast page loads |

<br/>

## 📚 Learning Categories

LearnHub covers six major technology domains:

```
📁 docs/
├── 🌐 web-development/        → HTML, CSS, JavaScript, React, and more (44 modules)
├── 🤖 AI/                     → Machine Learning, Neural Networks, NLP
├── ⛓️ blockchain-development/ → Web3, Smart Contracts, Solidity
├── 🧮 data-structure-algorithms/ → Arrays, Trees, Graphs, DP
├── 🚀 devops/                 → Docker, CI/CD, Kubernetes, Cloud
└── 🎨 generative-ai/          → Prompting, LLMs, Diffusion Models
```

<br/>

## 🛠️ Tech Stack

<div align="center">

| Layer | Technology |
|---|---|
| Framework | [Docusaurus 3.8.1](https://docusaurus.io/) |
| Frontend | [React 19.1.1](https://react.dev/) |
| Language | [TypeScript 5.6.2](https://www.typescriptlang.org/) |
| Code Editor | [Monaco Editor](https://microsoft.github.io/monaco-editor/) |
| Diagrams | [Mermaid.js](https://mermaid.js.org/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Analytics | [Vercel Analytics](https://vercel.com/analytics) |

</div>

<br/>

## 🚀 Getting Started

### Prerequisites

- **Node.js** `v18.0` or higher
- **npm** or **yarn**

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/souvikpramanikgit/LearnHub.git

# 2. Navigate into the project
cd LearnHub

# 3. Install dependencies
npm install

# 4. Start the development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser. 🎉

### Available Scripts

```bash
npm start        # Start local dev server with hot reload
npm run build    # Build for production
npm run serve    # Preview the production build locally
npm run typecheck # Run TypeScript type checks
```

<br/>

## 📁 Project Structure

```
LearnHub/
├── .github/                    # GitHub Actions & PR templates
├── docs/                       # All educational content (MDX)
├── blog/                       # Blog posts and articles
├── src/
│   ├── components/
│   │   ├── CodePlayground/     # Monaco-based live editor
│   │   ├── HomepageFeatures/   # Landing page sections
│   │   ├── CourseProgress.tsx  # Progress bar components
│   │   ├── Quiz.tsx            # Quiz system
│   │   ├── ScrollProgressBar.tsx
│   │   └── ScrollToTopButton.tsx
│   ├── css/                    # Global styles & CSS variables
│   ├── pages/                  # Custom standalone pages
│   └── theme/                  # Docusaurus theme overrides
├── static/
│   ├── img/                    # Images and logos
│   └── videos/                 # Video content
├── docusaurus.config.ts        # Site configuration
├── sidebars.ts                 # Sidebar navigation
├── tsconfig.json               # TypeScript config
└── package.json                # Dependencies & scripts
```

<br/>

## 🤝 Contributing

Contributions are what make open source amazing. Every contribution — big or small — is welcome and appreciated!

### How to Contribute

```bash
# 1. Fork the repository on GitHub

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/LearnHub.git

# 3. Create a feature branch
git checkout -b feature/your-awesome-feature

# 4. Make your changes and commit
git commit -m "feat: add your awesome feature"

# 5. Push to your fork
git push origin feature/your-awesome-feature

# 6. Open a Pull Request on GitHub 🚀
```

### What You Can Contribute

- 📖 Add or improve learning modules
- 🧩 Build new interactive components
- 🐛 Fix bugs and issues
- 🎨 Improve UI/UX and design
- 🌍 Translate content

> Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for full guidelines before submitting a PR.

<br/>

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

<br/>

## 🙏 Acknowledgements

- [Docusaurus](https://docusaurus.io/) — for the incredible documentation framework
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) — for the in-browser code editor
- All contributors who help make LearnHub better every day 💙

<br/>

<div align="center">

**If LearnHub helped you, please consider giving it a ⭐ — it means a lot!**

[![Star on GitHub](https://img.shields.io/github/stars/souvikpramanikgit/LearnHub?style=social)](https://github.com/souvikpramanikgit/LearnHub)

<br/>

Made with ❤️ by the LearnHub community

</div>
