<div align="center">

<h1>⚡ OCode</h1>
<h3>Deterministic. Optimized. Explainable.</h3>
<p><em>Stop Guessing. Start Optimizing.</em></p>

<p>
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Supabase-Edge_Functions-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" />
  <img src="https://img.shields.io/badge/OpenAI-GPT--4o--mini-412991?style=for-the-badge&logo=openai&logoColor=white" />
  <img src="https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
</p>

<p>
  <a href="#-overview">Overview</a> •
  <a href="#-features">Features</a> •
  <a href="#-demo">Demo</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-deployment">Deployment</a>
</p>

</div>

---

## 📖 Overview

**OCode** is a full-stack, serverless AI application that generates **constraint-aware, deterministic code solutions** — one optimal answer, not a list of alternatives. Unlike generic AI code assistants, OCode accepts structured inputs (optimization priority, use case, language) and uses a low-temperature prompt with strict JSON schema enforcement to guarantee consistent, reproducible output every time.

The architecture uses **Supabase Edge Functions** (Deno runtime) as a secure backend proxy to the OpenAI API, keeping credentials server-side while serving a React + TypeScript frontend. Solutions are delivered with a four-part breakdown: approach, complexity analysis, clean code, and trade-offs.

> Built to showcase full-stack AI product engineering: prompt design, serverless backend, type-safe frontend, and production deployment.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎯 **Constraint-Driven Generation** | Accepts optimization priority (time / space / readability) and use case (interview / learning / production) to tailor every solution |
| 🔁 **Deterministic Output** | Uses `temperature: 0.1` and `response_format: json_object` for consistent, reproducible results |
| 🌐 **10 Language Support** | Python, JavaScript, TypeScript, Java, C++, C#, Go, Rust, Ruby, Swift |
| 📊 **Structured Solution Breakdown** | Every response includes approach, time/space complexity, clean code, and trade-offs |
| 🔒 **Secure Serverless Backend** | OpenAI API key stored and used exclusively in Supabase Edge Functions — never exposed to the browser |
| 📋 **One-Click Code Copy** | Clipboard API integration with visual confirmation feedback |
| ⚡ **Instant Loading States** | Animated spinner with disabled form controls during generation |
| 📱 **Fully Responsive** | Mobile-first Tailwind CSS layout that works across all screen sizes |

---

## 🎬 Demo

### Input
```
Problem:     Find the longest palindromic substring in a string
Language:    Python
Priority:    Time Efficiency
Use Case:    Interview
```

### Output

**📐 Approach** — Manacher's algorithm for linear-time palindrome detection, explaining the center-expansion strategy.

**⏱️ Complexity** — Time: `O(n)` · Space: `O(n)`

**💻 Code** — Clean, interview-ready Python with comments, copyable in one click.

**⚖️ Trade-offs** — Explanation of what was gained (speed) and what was sacrificed (code simplicity vs. a naive O(n²) approach).

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                  React Frontend                      │
│  ┌──────────┐  ┌────────────┐  ┌─────────────────┐  │
│  │  Header  │  │ProblemForm │  │SolutionDisplay  │  │
│  └──────────┘  └────────────┘  └─────────────────┘  │
│         State: loading │ solution │ error            │
└─────────────────────┬───────────────────────────────┘
                      │ POST /functions/v1/generate-solution
                      │ Authorization: Bearer <anon_key>
                      ▼
┌─────────────────────────────────────────────────────┐
│           Supabase Edge Function (Deno)              │
│                                                     │
│  ┌──────────────────────────────────────────────┐   │
│  │  buildUserPrompt()                           │   │
│  │  → Injects: problem + language +             │   │
│  │    optimization_priority + use_case          │   │
│  └──────────────────────────────────────────────┘   │
│                      │                              │
│                      ▼                              │
│  ┌──────────────────────────────────────────────┐   │
│  │  OpenAI API (GPT-4o-mini)                    │   │
│  │  temperature: 0.1                            │   │
│  │  response_format: { type: "json_object" }    │   │
│  └──────────────────────────────────────────────┘   │
│                      │                              │
│        Returns typed CodeSolution JSON              │
└─────────────────────┬───────────────────────────────┘
                      │
                      ▼
            React state update → SolutionDisplay renders
```

### Key Engineering Decisions

**1. Serverless Edge Function as API Proxy**
The OpenAI API key is stored as a Supabase secret and accessed only within the Deno Edge Function runtime. The frontend holds only the public Supabase anon key, which is safe to expose. This is the correct production security model for AI-powered frontend apps.

**2. Determinism via Temperature + JSON Schema**
`temperature: 0.1` minimizes token sampling randomness. `response_format: { type: "json_object" }` forces the model into structured output mode, eliminating markdown wrapping and parse failures. Together, these make outputs reproducible and reliable.

**3. TypeScript End-to-End**
Shared type contracts (`ProblemInput`, `CodeSolution`) are defined in `src/types.ts` and mirrored in the Edge Function. This ensures the request/response contract is enforced at compile time on the frontend and at runtime on the backend.

**4. Prompt Engineering for Single-Solution Output**
The system prompt explicitly instructs: *"You never produce multiple alternative solutions."* Combined with the structured user prompt that injects all four constraints, this shapes the model into a deterministic advisor rather than a suggestion engine.

**5. Component Architecture**
`App.tsx` owns all state (`loading`, `solution`, `error`) and API calls. UI components (`ProblemForm`, `SolutionDisplay`, `Hero`, `Header`) are stateless or have only local UI state (e.g., copy button toggle). This keeps the data flow unidirectional and components easily testable.

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| **React** | 18.3 | Component-based UI with hooks |
| **TypeScript** | 5.6 | End-to-end type safety |
| **Vite** | 5.4 | Fast dev server and optimized builds |
| **Tailwind CSS** | 3.4 | Utility-first responsive styling |
| **Lucide React** | 0.344 | Consistent icon system |

### Backend / Serverless
| Technology | Purpose |
|---|---|
| **Supabase Edge Functions** | Deno-based serverless runtime hosting the API proxy |
| **OpenAI GPT-4o-mini** | Core AI model for solution generation |
| **Supabase JS SDK** | Client-side integration with Supabase infrastructure |

### Tooling
| Technology | Purpose |
|---|---|
| **ESLint + TypeScript-ESLint** | Static analysis and code quality |
| **PostCSS + Autoprefixer** | CSS processing and cross-browser compatibility |
| **Vite Env Variables** | Type-safe environment variable access via `ImportMetaEnv` |

---

## 📂 Project Structure

```
ocode/
├── src/
│   ├── components/
│   │   ├── Header.tsx          # App branding and navigation bar
│   │   ├── Hero.tsx            # Landing section with feature highlights
│   │   ├── ProblemForm.tsx     # Problem input with language/priority/use-case controls
│   │   └── SolutionDisplay.tsx # Structured 4-section solution renderer with copy button
│   ├── App.tsx                 # Root: state management + Supabase Edge Function call
│   ├── types.ts                # Shared TypeScript interfaces (ProblemInput, CodeSolution)
│   ├── main.tsx                # React entry point
│   ├── index.css               # Tailwind directives
│   └── vite-env.d.ts           # ImportMetaEnv type declarations for VITE_ vars
├── supabase/
│   └── functions/
│       └── generate-solution/
│           └── index.ts        # Deno Edge Function: prompt builder + OpenAI call
├── index.html                  # App shell with SEO meta tags
├── vite.config.ts              # Vite configuration
├── tailwind.config.js          # Tailwind content paths
├── tsconfig.app.json           # Frontend TypeScript config (strict mode)
├── tsconfig.node.json          # Node tooling TypeScript config
├── DEPLOYMENT.md               # Step-by-step deployment guide
└── .env.example                # Environment variable template
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js `v18+`
- A [Supabase](https://supabase.com) account and project
- An [OpenAI API key](https://platform.openai.com/api-keys)
- [Supabase CLI](https://supabase.com/docs/guides/cli) (for Edge Function deployment)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/ocode.git
cd ocode

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
```

Edit `.env` with your Supabase credentials:
```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### Deploy the Edge Function

```bash
# Log in to Supabase CLI
supabase login

# Link to your project
supabase link --project-ref your-project-ref

# Set your OpenAI API key as a secret (never stored in .env)
supabase secrets set OPENAI_API_KEY=sk-...

# Deploy the Edge Function
supabase functions deploy generate-solution
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint checks |
| `npm run typecheck` | Run TypeScript compiler checks |

---

## 🔐 Environment Variables

| Variable | Description | Exposed to Browser |
|---|---|---|
| `VITE_SUPABASE_URL` | Your Supabase project URL | ✅ Safe (public) |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key | ✅ Safe (public) |
| `OPENAI_API_KEY` | OpenAI secret key | ❌ Server-only (Edge Function secret) |

> ⚠️ **Security:** The OpenAI API key is **never** in the frontend codebase or `.env`. It lives exclusively as a Supabase Edge Function secret, accessed via `Deno.env.get('OPENAI_API_KEY')` at runtime.

---

## 🚢 Deployment

OCode is a static frontend + serverless backend — deployable with zero server management.

### Frontend — Vercel (Recommended)

```bash
npm i -g vercel
vercel --prod
```

Add environment variables in the Vercel dashboard: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

### Frontend — Netlify

Set build command to `npm run build`, publish directory to `dist`, and add the same two environment variables in Site Settings → Environment Variables.

### Backend — Supabase (already handled)

The Edge Function runs on Supabase's global edge network automatically after `supabase functions deploy`. No additional infrastructure is needed.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for a full walkthrough including Cloudflare Pages, custom domains, and troubleshooting steps.

---

## 💰 Cost Considerations

| Service | Free Tier | Pay-as-you-go |
|---|---|---|
| Vercel / Netlify / Cloudflare Pages | 100GB bandwidth/month | Very low |
| Supabase Edge Functions | 500k invocations/month | $2 / 1M after |
| OpenAI GPT-4o-mini | — | ~$0.15 / 1M input tokens |

A typical solution generation uses ~500–800 tokens, making this extremely affordable at scale.

---

## 🔭 Roadmap

- [ ] **Solution History** — Persist previous queries with localStorage or Supabase database
- [ ] **Syntax Highlighting** — Integrate Prism.js or Shiki for language-aware code rendering
- [ ] **Side-by-Side Comparison** — Compare time vs. space vs. readability solutions for the same problem
- [ ] **PDF/Markdown Export** — Download solutions as formatted notes
- [ ] **Code Execution** — Run and benchmark solutions in a sandboxed environment
- [ ] **Authentication** — User accounts with solution history and personal problem library

---

## 🤝 Contributing

Contributions are welcome! Please open an issue first to discuss what you'd like to change.

```bash
git checkout -b feature/your-feature-name
git commit -m "feat: description of your change"
git push origin feature/your-feature-name
```
## 👨‍💻 Author

**Kartikeya**
Full-Stack Developer

<p>
  <a href="https://github.com/your-username">
    <img src="https://img.shields.io/badge/GitHub-0kartik?style=flat-square&logo=github" />
  </a>
  <a href="https://linkedin.com/in/your-profile">
    <img src="https://img.shields.io/badge/LinkedIn-Connect-janardan-kartikeya-agnihotram?style=flat-square&logo=linkedin" />
  </a>
</p>

---

<div align="center">
  <p>If this project helped you, give it a ⭐ — it motivates further development!</p>
  <sub>Built with precision. Engineered for clarity.</sub>
</div>
