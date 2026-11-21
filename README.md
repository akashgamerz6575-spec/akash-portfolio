# Akash V — Developer Portfolio

> Full-Stack Web Developer & AI/IoT Builder · Bengaluru, India

Interactive personal portfolio showcasing projects across full-stack engineering, applied artificial intelligence, and connected hardware.

---

## 🛠 Tech Stack & Architecture

- **Core Client**: Semantic HTML5, modern CSS3 (custom properties, responsive layout), and vanilla JavaScript.
- **Source & Types**: Strict TypeScript (`src/`) with modular utilities and structured error handling.
- **Testing**: [Vitest](https://vitest.dev/) with JSDOM for unit and DOM integrity testing.
- **Linting & Formatting**: [ESLint](https://eslint.org/) flat configuration, [Biome](https://biomejs.dev/), and [Prettier](https://prettier.io/).
- **CI/CD Automation**: GitHub Actions workflow validating every pull request and push to `main`.

### Repository Structure

```text
├── .github/
│   └── workflows/
│       └── ci.yml             # Automated CI workflow for PRs and pushes
├── src/
│   ├── types.ts               # TypeScript interfaces and type definitions
│   ├── utils.ts               # Resilient client utilities (DOM, error handling)
│   ├── script.ts              # Modular TypeScript client entrypoint
│   └── script.test.ts         # Unit tests for client utilities
├── tests/
│   └── portfolio.test.ts      # HTML markup and accessibility integrity tests
├── assets/                    # Project screenshots and architecture diagrams
├── dist/                      # Compiled production JavaScript bundles
├── index.html                 # Main portfolio markup
├── styles.css                 # Portfolio styles and responsive layout
├── script.js                  # Production client bundle for zero-build GitHub Pages
├── tsconfig.json              # Strict TypeScript compiler configuration
├── biome.json                 # Biome linter and formatter configuration
├── eslint.config.mjs          # ESLint flat configuration
├── .prettierrc                # Prettier code style configuration
├── .gitignore                 # Secret protection and build artifact exclusions
├── package.json               # Node.js project manifest and automation scripts
└── package-lock.json          # Deterministic dependency lockfile
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20 or newer recommended)
- `npm`

### Installation

```bash
# Clone the repository
git clone https://github.com/akashgamerz6575-spec/akash-portfolio.git
cd akash-portfolio

# Deterministic dependency install
npm ci
```

---

## 📋 NPM Scripts & Automation

| Command                | Description                                                               |
| :--------------------- | :------------------------------------------------------------------------ |
| `npm run validate`     | Runs lint, typecheck, tests, format check, and security audit in one pass |
| `npm test`             | Runs the Vitest test suite                                                |
| `npm run typecheck`    | Validates TypeScript strictness without emitting output                   |
| `npm run lint`         | Lints codebase using ESLint                                               |
| `npm run lint:biome`   | Runs Biome checks                                                         |
| `npm run format:check` | Verifies code formatting style with Prettier                              |
| `npm run format`       | Automatically formats codebase with Prettier                              |
| `npm run build`        | Compiles TypeScript sources to `dist/`                                    |
| `npm run audit`        | Verifies dependency security with npm audit                               |

---

## 🔄 CI/CD Pipeline

The repository includes a GitHub Actions pipeline (`.github/workflows/ci.yml`) that triggers on:

- All pull requests targeting `main`
- All direct pushes to `main`

The pipeline automatically validates:

1. Deterministic dependency installation via `npm ci`
2. Security vulnerabilities via `npm audit --audit-level=high`
3. ESLint rules and code hygiene
4. Strict TypeScript type compliance
5. Unit tests and DOM regression tests with Vitest
6. Production build generation

---

## 🌐 Deployment to GitHub Pages

The portfolio is designed to work seamlessly with GitHub Pages:

1. In GitHub, navigate to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select the `main` branch and `/(root)` folder.
4. Click **Save**. The live portfolio will be served at `https://<your-username>.github.io/akash-portfolio/`.

Because `script.js` is kept in sync with `src/script.ts`, no build step is required for GitHub Pages static hosting, while the full development and testing suite guarantees strict quality and regression prevention.
