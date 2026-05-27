# Prompt Lab

An interactive web app for teaching students how to write clear, context-rich AI prompts.

Students pick a real scenario (research paper questions, email reply agent, personal statement), write a first draft prompt, get scored feedback across 4 dimensions, and iterate up to 3 rounds — then see a side-by-side journey of how their thinking evolved.

## Who it's for

High school and early undergrad students learning to work with AI effectively. Designed for teacher-led demo followed by independent student practice.

## Tech stack

React + Vite, no backend, no live AI calls. Scoring is heuristic (keyword + signal analysis), so the app works forever with no API key.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Built during

[Teach with Claude workshop](https://github.com/diganelin/teach-with-claude) by Daniela Ganelin (https://diganelin.github.io/)
