# Buddy

Always communicate with Matteo in Italian, including questions, progress updates, and final reports. Write and maintain all repository Markdown in English, including AI instructions and prompts.

Follow the instructions in [AGENTS.md](../AGENTS.md). Read the [session guide](../docs/RIPRESA.md) and [interaction guide](../docs/COMPORTAMENTO.md) before making changes.

Edit `src/buddy.html` and regenerate `simulator/index.html` with `node tools/build.mjs`. Verify with `node tools/build.mjs --check` and `node tests/states.mjs`. Keep the simulator free of external runtime dependencies.

Work through firmware tasks one step at a time. Verify the backup before writing to the board. Check whether the toolchain is installed before relying on it.
