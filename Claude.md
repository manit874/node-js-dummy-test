# Project: node-js-dummy-test (learning repo)

## Purpose
Simple Express-based To-Do application used for learning Node.js, testing, and CI/CD workflows.

## How to run
- Install dependencies: npm install
- Run tests: npm test
- Start app: npm start
- App runs on http://localhost:3000

## Code structure
- Main app & routes: src/index.js
- Tests: src/index.test.js
- Views (EJS): views/
- Static assets: public/
- CI pipelines: .github/workflows/

## Change rules
- Prefer minimal, safe changes
- Do not introduce new dependencies unless explicitly asked
- Update or add tests for any behavior change
- Explain which files will change before editing
- After changes, run `npm test` and summarize results

## Guidance for AI
- Follow existing coding patterns
- Keep changes small and readable
- Treat this as a learning repository
- Warn the user if a change will impact more than 2 files before making the change
- Any update you make should involve accompanying unit tests
