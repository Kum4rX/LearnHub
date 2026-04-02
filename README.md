Reorganize the LearnHub project folder structure to be cleaner and more 
professional. Here is the exact current structure from the project:

CURRENT STRUCTURE (from screenshot):
LearnHub/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── workflows/
│   └── pull_request_template.md
├── blog/
│   ├── 2021-08-26-welcome/
│   ├── 2019-05-28-first-blog-post.md
│   ├── 2019-05-29-long-blog-post.md
│   ├── 2021-08-01-mdx-blog-post.mdx
│   ├── authors.yml
│   └── tags.yml
├── docs/
│   ├── AI/
│   ├── blockchain-development/
│   ├── data-structure-algorithms/
│   ├── devops/
│   ├── generative-ai/
│   ├── notes/
│   ├── web-developement/          ← typo: should be web-development
│   ├── code-playground-demo.md
│   └── intro.md
├── lectures/
│   └── Videoelectures.js          ← this is misplaced
├── src/
│   ├── components/
│   ├── css/
│   ├── pages/
│   └── theme/
├── static/
│   ├── img/
│   ├── videos/
│   └── .nojekyll
├── .gitignore
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── docusaurus.config.ts
├── LEARN.md
├── LICENSE
├── package-lock.json
├── package.json
├── README.md
├── SECURITY.md
├── sidebars.ts
└── tsconfig.json

IMPROVEMENTS TO MAKE:

1. RENAME folder: docs/web-developement → docs/web-development (fix typo)

2. MOVE lectures/Videoelectures.js → src/components/VideoLectures/
   VideoLectures.js (fix filename typo too: Videoelectures → VideoLectures)
   Then DELETE the now-empty lectures/ folder

3. MOVE docs/code-playground-demo.md → docs/notes/code-playground-demo.md
   (it belongs with supplementary docs, not root of docs/)

4. In sidebars.ts — update any reference from:
   'web-developement' → 'web-development'
   'lectures/Videoelectures' → wherever the new path is

5. In docusaurus.config.ts — check and update any path references to 
   'web-developement' or 'lectures/' accordingly

6. Do NOT delete or move any other files.

7. After all changes, show a summary of every file renamed, moved, or updated.
