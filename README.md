\# AI Personal Learning Assistant



\*Learn Smarter. Understand Better. Practice More.\*



An AI-powered learning website that teaches programming and theory like a personal teacher. It explains concepts, generates code with line-by-line explanations, creates quizzes and games, and gives syntax references for many languages.



\## Features



\- \*\*Programming Questions:\*\* Suggests suitable languages, then generates a lesson with the code, line-by-line explanation, concepts, sample input and output, execution steps, and a dry run table. Supports Telugu explanations.

\- \*\*Theory Questions:\*\* A structured explanation with introduction, definition, step-by-step working, real-world examples, advantages and disadvantages, summary, and revision points.

\- \*\*Code Games:\*\* Coding challenges with lives, scores, and streaks. Round types are predict the output, find the bug, and fill in the blank.

\- \*\*Study Games:\*\* Matching games that the AI builds for any topic.

\- \*\*Syntax Reference:\*\* 12 languages with 20 topics each. Every topic shows the syntax, an example, and its output.

\- \*\*Learning History:\*\* Saves your lessons and explanations in the browser, with search, filters, and delete.

\- \*\*Themes:\*\* Nine colour themes, saved in the browser, and light and dark mode.



\## Technology



\- Next.js 14 (App Router), React, TypeScript

\- Tailwind CSS and Framer Motion

\- Lucide React icons

\- Google Gemini API (free tier)

\- Deployed on Vercel



\## Project structure



```

app/              pages and API routes

&#x20; api/            AI routes (programming, theory, games, syntax)

components/       UI parts (home, programming, theory, games, syntax, history, theme, ui)

lib/              AI connection, prompts, history storage, validation, language list

types/            shared data types

middleware.ts     placeholder for login protection

.env.example      template for environment variables

```



\## Getting started



\### 1. Requirements



\- Node.js LTS from nodejs.org

\- A free Gemini API key from \[Google AI Studio](https://aistudio.google.com)



\### 2. Install



```bash

npm install

```



\### 3. Add your key



Create a file named `.env.local` in the project root:



```

GEMINI\_API\_KEY=your-gemini-key-here

GEMINI\_MODEL=gemini-3.5-flash-lite

```



Never commit `.env.local`. It's already excluded by `.gitignore`.



\### 4. Run



```bash

npm run dev

```



Open http://localhost:3000.



\## Environment variables



| Name | Required | Purpose |

| --- | --- | --- |

| `GEMINI\_API\_KEY` | Yes | Your Gemini API key |

| `GEMINI\_MODEL` | No | Model name, default `gemini-3.5-flash-lite` |



\## Deployment on Vercel



1\. Push the project to GitHub.

2\. In Vercel, click \*\*Add New → Project\*\* and import the repository.

3\. Add `GEMINI\_API\_KEY` and `GEMINI\_MODEL` under \*\*Environment Variables\*\*.

4\. Click \*\*Deploy\*\*.



After changing environment variables, redeploy the project.



\## Roadmap



\- Login with Supabase and account-based history

\- Quizzes with scores and weakness detection

\- Mermaid diagrams

\- Monaco code editor and a secure code-run sandbox

\- Dashboard charts

