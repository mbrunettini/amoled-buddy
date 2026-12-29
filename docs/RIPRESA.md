# Resuming development in VS Code

Open the repository root so your assistant can access the project instructions alongside the HTML. Use Codex or GitHub Copilot, depending on which tools are available. The repository does not include previous chat history. Paste the following prompt into a new session.

> Resume work on Buddy. Read AGENTS.md, README.md, docs/RIPRESA.md, and docs/COMPORTAMENTO.md. Check Git status and verify the simulator without modifying files. Summarize confirmed decisions and suggest one next step. Always communicate with Matteo in Italian. Keep all repository Markdown in English.

The Copilot prompts `riprendi-buddy` and `modifica-buddy` are in `.github/prompts`. If your client does not list them, paste their contents into the chat. Codex project instructions are in `AGENTS.md`. No access tokens need to be stored in this repository.

## Current status

- Version 1.10 is a browser prototype with the approved snoring and yawning sounds. No custom firmware has been built or flashed.
- The standalone HTML was compared byte for byte with the original 1.10 file. Both WAV files matched their embedded copies.
- The Node.js tests simulate states and events. Repeat the manual checks in `docs/COMPORTAMENTO.md` before assessing animation and audio quality in a browser or on hardware.
- The next decision is whether to refine the simulator or begin step 2 on the personal computer. No additional gestures or sounds have been agreed on.
- For step 2, ask which Ubuntu release is running and whether VS Code is already installed on the personal computer. Avoid redundant checks. The company computer’s configuration does not establish what is installed on the personal computer.

## Ending a session

Record the current version, approved changes, test results, and next step here. Keep `docs/COMPORTAMENTO.md` aligned with current behavior and use Git for history. Keep personal conversations, local paths, and company data out of these notes.
