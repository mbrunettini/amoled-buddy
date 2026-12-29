# Third-party notices

## Audio · SoundDino

The following sound effects were obtained from [SoundDino](https://sounddino.com/). Credit is provided voluntarily.

| Original MP3 | Adapted project asset | Use |
| --- | --- | --- |
| snoring-male-long.mp3 | [Buddy-russare-4s.wav](assets/audio/Buddy-russare-4s.wav) | Looped breathing during sleep |
| sound-where-a-10-year-old-boy-yawned.mp3 | [Buddy-sbadiglio-2.5s.wav](assets/audio/Buddy-sbadiglio-2.5s.wav) | Yawn during wake-up |

The recordings have been edited for timing, level and synchronization. Both the WAV files and their embedded copies in [simulator/index.html](simulator/index.html) are excluded from the project's Apache-2.0 license. SoundDino's applicable terms govern use of the recordings.

SoundDino's [FAQ](https://sounddino.com/) describes free use, including commercial projects, editing and looping, without mandatory attribution. It does not expressly address public redistribution as standalone audio files. This notice does not grant separate redistribution rights. See [audio notes](assets/audio/README.md).

## Software · Simulator 1.10

The simulator uses native browser APIs. The generation and test scripts use Node.js built-in modules. No external JavaScript libraries or Node.js runtime are bundled.

## Waveshare graphics example

This local build inventory covers the [Waveshare example and shared display code](https://github.com/waveshareteam/ESP32-C6-Touch-AMOLED-2.16/tree/955fffd9c1c352094706761b416807d871d6a7ba/examples/esp-idf) at `955fffd9c1c352094706761b416807d871d6a7ba` (Apache-2.0) and [ESP-IDF v6.1.1](https://github.com/espressif/esp-idf/tree/v6.1.1) (Apache-2.0 at the root, with component-specific terms). Firmware 0.3.0 includes the unchanged `example_display` component and main component manifest from that revision. Its partition layout and build settings are adapted from example 09. The application and gesture logic are Buddy code. Registry packages, generated board files and binaries are excluded from Git. [esp-bmgr-assist 0.8.5](https://pypi.org/project/esp-bmgr-assist/0.8.5/) (Apache-2.0) is a host tool.

Buddy 0.3.0 and the demo resolved identical versions in [dependencies.lock](firmware/dependencies.lock). The last column indicates a matching component archive in the application size report. Generated board code, headers and data can contribute without a separately named archive.

| Registry component | Version | Package license | Named archive |
| --- | --- | --- | --- |
| [espressif/button](https://components.espressif.com/components/espressif/button/versions/4.2.3) | 4.2.3 | Apache-2.0 | No |
| [espressif/cmake_utilities](https://components.espressif.com/components/espressif/cmake_utilities/versions/0.5.3) | 0.5.3 | Apache-2.0 | No |
| [espressif/esp_board_manager](https://components.espressif.com/components/espressif/esp_board_manager/versions/0.7.6) | 0.7.6 | Espressif Modified MIT | Yes |
| [espressif/esp_boards](https://components.espressif.com/components/espressif/esp_boards/versions/0.7.3) | 0.7.3 | Espressif Modified MIT | No |
| [espressif/esp_codec_dev](https://components.espressif.com/components/espressif/esp_codec_dev/versions/2.0.0) | 2.0.0 | Espressif Modified MIT | Yes |
| [espressif/esp_lcd_touch](https://components.espressif.com/components/espressif/esp_lcd_touch/versions/1.2.1) | 1.2.1 | Apache-2.0 | Yes |
| [espressif/esp_lv_decoder](https://components.espressif.com/components/espressif/esp_lv_decoder/versions/0.5.1) | 0.5.1 | Apache-2.0 | No |
| [espressif/esp_lv_fs](https://components.espressif.com/components/espressif/esp_lv_fs/versions/1.0.1) | 1.0.1 | Apache-2.0 | No |
| [espressif/esp_lvgl_adapter](https://components.espressif.com/components/espressif/esp_lvgl_adapter/versions/0.6.4) | 0.6.4 | Apache-2.0 | Yes |
| [espressif/esp_mmap_assets](https://components.espressif.com/components/espressif/esp_mmap_assets/versions/2.0.1) | 2.0.1 | Apache-2.0 | No |
| [espressif/esp_new_jpeg](https://components.espressif.com/components/espressif/esp_new_jpeg/versions/1.0.2) | 1.0.2 | Espressif MIT | No |
| [espressif/freetype](https://components.espressif.com/components/espressif/freetype/versions/2.15.0) | 2.15.0 | FTL or GPL-2.0-or-later | No |
| [espressif/knob](https://components.espressif.com/components/espressif/knob/versions/1.1.0) | 1.1.0 | Apache-2.0 | No |
| [espressif/libpng](https://components.espressif.com/components/espressif/libpng/versions/1.6.59~1) | 1.6.59~1 | libpng-2.0 | No |
| [espressif/qoi](https://components.espressif.com/components/espressif/qoi/versions/0.20260529.0) | 0.20260529.0 | MIT | No |
| [espressif/zlib](https://components.espressif.com/components/espressif/zlib/versions/1.4.0) | 1.4.0 | Zlib | Yes |
| [lvgl/lvgl](https://components.espressif.com/components/lvgl/lvgl/versions/9.6.1) | 9.6.1 | MIT | Yes |
| [waveshare/esp_lcd_sh8601](https://components.espressif.com/components/waveshare/esp_lcd_sh8601/versions/2.0.0) | 2.0.0 | Apache-2.0 | Yes |
| [waveshare/esp_lcd_touch_cst9217](https://components.espressif.com/components/waveshare/esp_lcd_touch_cst9217/versions/2.0.0) | 2.0.0 | Apache-2.0 | Yes |
| [waveshare/pcf85063a](https://components.espressif.com/components/waveshare/pcf85063a/versions/2.1.0) | 2.1.0 | Apache-2.0 | Yes |
| [waveshare/qmi8658](https://components.espressif.com/components/waveshare/qmi8658/versions/2.0.3) | 2.0.3 | Apache-2.0 | Yes |
| [waveshare/waveshare_boards](https://components.espressif.com/components/waveshare/waveshare_boards/versions/0.4.1) | 0.4.1 | Apache-2.0 | No |

### Distribution review

- Keep Espressif-specific terms separate from standard MIT. The modified MIT packages restrict use to Espressif products and require retention of their notices. The JPEG package has its own Espressif product clause. Review both source and binary uses before redistribution.
- FreeType offers alternative terms. Review the FTL attribution requirement or GPL obligations if distributing it. The application report showed no separate FreeType archive.
- Review SDK subcomponents, generated code, embedded images and fonts before any release. Buddy links the LVGL 14 px Montserrat font with Font Awesome glyphs. It includes no SoundDino recordings. Verify their individual notices and terms. Retain the applicable license texts and attribution files for each distribution. This inventory alone does not clear a release.
