# Prompt Lab — project context for Claude

## What this is

An interactive web app for teaching high school / early undergrad students how to write clear, context-rich AI prompts. Students pick a scenario, write a prompt, get heuristic feedback across 4 dimensions, iterate up to 3 rounds, then see a "prompt journey" showing how their thinking evolved.

**Pedagogical goal:** Students walk away knowing how to think through what context AI needs — not just prompt tips, but structured thinking before prompting.

## Tech stack

- React + Vite (no TypeScript)
- No backend, no database, no live AI calls
- Scoring is entirely heuristic — keyword/signal analysis in `src/utils/rubric.js`
- All state in React (no persistence between sessions)

## Run locally

```bash
npm install
npm run dev
# opens on http://localhost:5173
```

## Project structure

```
src/
  App.jsx           # All UI: 3 screens (pick / workshop / journey)
  App.css           # Dark theme styles
  index.css         # Global reset
  data/
    scenarios.js    # 3 scenario objects with keyword pools + question pools
  utils/
    rubric.js       # scorePrompt(), getGuidingQuestions(), getTakeaway()
```

## Current state

- All 3 scenarios working: research paper, email reply agent, personal statement
- Scoring across 4 dimensions: specificity, context, output clarity, constraints
- 3 guiding questions per round (rotated so you don't see the same twice)
- Journey screen with per-round scores + key takeaway
- "Use a vague starter" button for teacher demo
- Max 3 rounds per session

## Open todos / next ideas

- Add more scenarios (e.g. "help me negotiate a deadline extension", "help me plan a gap year")
- Let teacher customize scenarios before class
- Add a "share your journey" export (screenshot or link)
- Show a concrete "before/after" example of a real AI response to illustrate the difference a better prompt makes

## API key situation

This project does NOT call AI at runtime. No API key needed in production — the app works entirely in the browser with no external services.

## For future Claude sessions

You are likely running on the teacher's own computer. They want to continue building this project. Steps:

1. Run `git --version` and `node --version`. If anything is missing, walk the teacher through installing it (nodejs.org, git-scm.com).
2. Try running the project locally: `npm install && npm run dev`. Fix any errors.
3. Ask the teacher what they want to do. Common cases: add a new scenario, tweak the scoring, add a feature, or redeploy. For deploy: if the Vercel GitHub App is installed, `git push` triggers auto-redeploy. Otherwise `vercel --prod` from this directory redeploys manually.

## Attribution

Built during the [Teach with Claude workshop](https://github.com/diganelin/teach-with-claude) by Daniela Ganelin (https://diganelin.github.io/).
