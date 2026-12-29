# Included audio samples

These two 24 kHz, 16-bit mono PCM WAV files match the recordings embedded in simulator 1.10. The project author supplied the original MP3s. The build uses only the WAV files.

| File | Original recording | Use |
| --- | --- | --- |
| Buddy-russare-4s.wav | snoring-male-long.mp3 | Four-second loop with adjusted levels and short fades at both ends |
| Buddy-sbadiglio-2.5s.wav | sound-where-a-10-year-old-boy-yawned.mp3 | Yawn timed to the eyes opening, followed by silence during the two blinks |

## Source and terms of use

Both samples come from [SoundDino](https://sounddino.com/). We credit SoundDino voluntarily. The WAV files and their Base64 copies in `simulator/index.html` are excluded from the [Apache 2.0 license covering the code](../../LICENSE).

SoundDino’s FAQ permits use in commercial projects, editing, and looping without mandatory attribution. Before publishing the WAV files as standalone downloads, verify that this form of redistribution is permitted. See [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md).

If you replace a recording, update the credits, run `node tools/build.mjs` from the repository root, and review Git history before publication.
