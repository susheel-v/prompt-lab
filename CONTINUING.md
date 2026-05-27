# Continuing your project on your own computer

Your project lives in a GitHub repo under your account. You can keep building locally — Claude on your own machine will pick up where the workshop left off (there are notes for it in your project's `CLAUDE.md`).

## Five steps

1. **Sign up for Claude Pro** at https://claude.ai (~$20/month — includes Claude Code usage).
2. **Install Node.js** from https://nodejs.org (LTS version; skip if you already have it).
3. **Install Git** from https://git-scm.com (skip if you already have it — Mac users likely do).
4. **Open a terminal** (Mac: "Terminal" app; Windows: PowerShell; Linux: your usual one) and run:
   ```
   npm install -g @anthropic-ai/claude-code
   git clone https://github.com/YOUR-USERNAME/YOUR-PROJECT-NAME.git
   cd YOUR-PROJECT-NAME
   claude
   ```
5. **When Claude starts**, tell it: *"I want to keep building this. What's the current state?"* Claude will read your project notes and walk you through anything else (running it locally, deploying changes, getting your own API key if your app needs one, etc.).

Replace `YOUR-USERNAME/YOUR-PROJECT-NAME` with your actual GitHub username and repo name — Claude gave you the URL at the end of the workshop, and it's on your GitHub profile.

## Questions?

Contact Daniela Ganelin (dganelin@stanford.edu, https://diganelin.github.io/).
