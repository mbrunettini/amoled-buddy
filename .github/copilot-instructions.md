# Buddy

Always communicate with Matteo in Italian, including questions, progress updates, and final reports. Write and maintain all repository Markdown in English, including AI instructions and prompts.

Follow the instructions in [AGENTS.md](../AGENTS.md). Read the [session guide](../docs/RIPRESA.md) and [interaction guide](../docs/COMPORTAMENTO.md) before making changes.

Edit `src/buddy.html` and regenerate `simulator/index.html` with `node tools/build.mjs`. Verify with `node tools/build.mjs --check` and `node tests/states.mjs`. Keep the simulator free of external runtime dependencies.

Follow [the hardware guide](../docs/HARDWARE.md) one step at a time. Check the existing toolchain first. Install only build and packaging dependencies. Keep uploads in the browser and verify the full backup before writing to the board.
