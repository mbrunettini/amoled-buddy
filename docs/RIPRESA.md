# Resuming development in VS Code

Open the repository root so your assistant can access the project instructions alongside the HTML. Use Codex or GitHub Copilot, depending on which tools are available. The repository does not include previous chat history. Paste the following prompt into a new session.

> Resume work on Buddy. Read AGENTS.md, README.md, docs/RIPRESA.md, and docs/COMPORTAMENTO.md. Check Git status and verify the simulator without modifying files. Summarize confirmed decisions and suggest one next step. Always communicate with Matteo in Italian. Keep all repository Markdown in English.

The Copilot prompts `riprendi-buddy` and `modifica-buddy` are in `.github/prompts`. If your client does not list them, paste their contents into the chat. Codex project instructions are in `AGENTS.md`. No access tokens need to be stored in this repository.

## Current status

- Simulator 1.10 remains offline with its approved audio. The standalone build and state tests passed. See [the interaction guide](COMPORTAMENTO.md) for separate simulator and firmware checks.
- Ubuntu 26.04.1 on WSL2 uses Python 3.14.4, CMake 4.2.3, Ninja 1.13.2, ESP-IDF 6.1.1 and GCC 15.2.0. Use [the build guide](HARDWARE.md#build-buddy-firmware). Only the browser writes to the board.
- Matteo confirmed a valid backup and a successful hardware test of Waveshare example 09 at `955fffd`. The backup was not independently inspected.
- Matteo reported that firmware 0.2.0 passed the board tests, including silent sleep, shake reactions and relative turns. Its binary is retained.
- Firmware 0.3.0 adds flat boot calibration and gravity-based quarter turns. At every boot, keep the display face up and still for two seconds after the eyes appear. Then lift the top edge toward vertical for one second to establish up. Horizontal use retains the gyro behavior.
- Host tests covered startup offsets, timeout, diagonal hysteresis, all four orientations, deferred alignment after wake and the previous gestures. The ESP32-C6 firmware built successfully. Next, [test the new behavior on the board](COMPORTAMENTO.md#firmware-030). No publication or push has been requested.

## Ending a session

Record the current version, approved changes, test results, and next step here. Keep `docs/COMPORTAMENTO.md` aligned with current behavior and use Git for history. Keep personal conversations, local paths, and company data out of these notes.
