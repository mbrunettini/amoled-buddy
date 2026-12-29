# Working on Buddy

**Always communicate with Matteo in Italian**, including questions, progress updates, explanations, and final reports. **Write and maintain all repository Markdown in English**, including AI instructions and prompts. Preserve existing file paths.

Work one step at a time, especially during environment setup and hardware testing. Use Vim when a Linux command requires an editor. Do not assume access to previous conversations.

## Starting a session

1. Read README.md, docs/RIPRESA.md, and docs/COMPORTAMENTO.md. For board work, also read docs/HARDWARE.md.
2. Check `git status` and review local changes before editing. A freshly extracted archive may have no .git directory.
3. Distinguish the simulator from the firmware. Discuss unresolved behavior choices with Matteo. Implement and verify changes that are already defined.

## Simulator changes

- Edit `src/buddy.html`. Generate `simulator/index.html` through the build script. Avoid loading the generated file’s long Base64 strings into AI context.
- Keep the 480 × 480 canvas and the single-file offline simulator. Discuss the need for any new dependency or network request before adding it.
- Preserve the `@@soundData@@` and `@@yawnData@@` placeholders. The build script replaces them with WAV data from assets/audio. Change the samples only on request.
- Preserve approved behaviors, including the special handling of taps during sleep and anger. Check interactions with pause, timers, and concurrent events.
- When behavior changes, update tests, the visible version, and documentation. Keep docs/RIPRESA.md concise and record decisions and checks actually performed.
- Run `node tools/build.mjs`, `node tools/build.mjs --check`, and `node tests/states.mjs`. Include the regenerated file in the changes. Automated tests cannot assess visual quality, audible playback, or hardware behavior.
- Report changed files, checks passed, limitations, and how to try the change. Publish or push only on request.

## Hardware

Install only the dependencies required to build and package ESP32-C6 firmware. Stop local tasks at the merged binary. Use Web Serial in the browser for uploads as described in docs/HARDWARE.md. Do not install separate flashing tools or run local upload commands.

Do not install tools on the company computer. Use Ubuntu on WSL2 on the personal computer for builds and the Windows browser for USB access. Verify a complete flash backup before writing to the board. Keep dumps, credentials, keys, and personal configuration out of the repository. Flag unknown hardware details and verify pins and versions before using them.

## Licensing and dependencies

- The original code uses Apache-2.0. Keep the full standard text in LICENSE, attributions in NOTICE, and details in THIRD_PARTY_NOTICES.md.
- Check the selected version’s license and the licenses of distributed transitive dependencies before integration. Evaluate source and binary distribution separately. Flag copyleft, proprietary, noncommercial, or unclear terms for review.
- Record each included component’s name, version or commit, upstream URL, and license. Preserve required notices, modification statements, and applicable license texts.
- Before distributing firmware, inspect manifests, dependencies.lock, and linked components. Distinguish local development tools from components shipped in the firmware.
- Review audio, image, and font terms individually. The two SoundDino samples, including their embedded HTML copies, are excluded from Apache-2.0. Do not assume permission to redistribute standalone assets.
