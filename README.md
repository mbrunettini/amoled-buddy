# Buddy · ESP32-C6

Buddy is a desktop companion with two expressive eyes on a black screen. It follows your finger, shows its excitement, gets annoyed when shaken, and falls asleep when left alone.

**Firmware 0.3.0** calibrates the IMU at startup and aligns the eyes in 90° steps. Start face up on a level surface, wait two seconds after the eyes appear, then lift the top edge toward vertical and hold for one second. [Build and test Buddy](docs/HARDWARE.md#build-buddy-firmware) with ESP-IDF 6.1.1. The offline simulator remains at version 1.10 and includes additional behaviors.

## Try it in a minute

Download the project and open [simulator/index.html](simulator/index.html) in a modern browser. This standalone file includes both sounds and runs without a server, external web libraries, or an internet connection.

1. Click near one side of the display. Hold the left mouse button and drag to guide Buddy’s gaze.
2. Double-click to see two red hearts.
3. Click **Put Buddy to sleep** (the moon button in the sleep panel), then tap the display to hear Buddy wake up. Some browsers require a click or tap before they enable audio.

The simulator interface is in Italian. Settings last for the current session. See the [interaction guide](docs/COMPORTAMENTO.md) for timings and event priorities.

## Development in VS Code

Open the folder containing this README. To continue with an AI assistant, start with the [session guide](docs/RIPRESA.md). See [AGENTS.md](AGENTS.md) for project conventions.

| Path | Purpose |
| --- | --- |
| [src/buddy.html](src/buddy.html) | Editable HTML, CSS, and JavaScript. Run the build to replace the audio placeholders. |
| [assets/audio](assets/audio) | Two WAV samples adapted from files supplied by the project author |
| [simulator/index.html](simulator/index.html) | Generated standalone simulator, identical to the original Buddy-1.10.html prototype at the initial release |
| [tools/build.mjs](tools/build.mjs) | Embeds the WAV files and checks JavaScript syntax |
| [tests/states.mjs](tests/states.mjs) | Tests interactions using a simulated DOM and clock |
| [docs/HARDWARE.md](docs/HARDWARE.md) | Target board, references, and firmware roadmap |

Use Node.js 22 or 24 to build and test the simulator. No npm packages are required. Run these commands from the repository root in order.

```sh
node tools/build.mjs
node tools/build.mjs --check
node tests/states.mjs
```

In VS Code, press **Ctrl+Shift+B** to build and use **Run Task** to run the checks. To launch with **F5**, select the Edge or Chrome profile for an installed browser. After editing the source, rebuild and reload the page.

## Target hardware

The [Waveshare ESP32-C6-Touch-AMOLED-2.16](https://www.waveshare.com/esp32-c6-touch-amoled-2.16.htm) features a 480 × 480 AMOLED touchscreen, an IMU, and audio hardware.

Build [the firmware](firmware/) in Ubuntu on WSL2. After board configuration, the VS Code task **Buddy - Compila firmware ESP32-C6 e genera BIN** accepts the absolute path to the `firmware` directory. The output is `firmware/build/merged-binary.bin`. The [Waveshare example](docs/HARDWARE.md#4-prepare-the-waveshare-graphics-example) is a separate hardware check.

## GitHub repository

To clone `amoled-buddy` over SSH, replace `YOUR-ACCOUNT` with the repository owner’s GitHub username.

```sh
git clone git@github.com:YOUR-ACCOUNT/amoled-buddy.git
cd amoled-buddy
```

## License

Copyright 2026 Matteo Brunettini

The original AMOLED Buddy code is licensed under the [Apache License 2.0](LICENSE) (SPDX `Apache-2.0`). See [NOTICE](NOTICE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for attributions.

The audio samples, including the copies embedded in the HTML simulator, are excluded from the code license. See the [audio notes](assets/audio/README.md) for sources and terms.

## Acknowledgments

- [SoundDino](https://sounddino.com/) for the sleep and wake-up sound effects.
- [Waveshare](https://www.waveshare.com/) for the board and hardware documentation.
- [Espressif](https://www.espressif.com/) for the ESP32 platform.
