# From simulator to hardware

The target board is the Waveshare ESP32-C6-Touch-AMOLED-2.16. Matteo successfully tested the original Waveshare graphics example and Buddy 0.2.0. Buddy 0.3.0 still needs a board test. The simulator’s controls do not read data from a physical IMU.

## Prepare the build environment

Build in Ubuntu on WSL2 on the personal computer. Leave the company computer unchanged. Keep the SDK and projects in the Linux home directory. VS Code is optional.

Review the [Waveshare repository](https://github.com/waveshareteam/ESP32-C6-Touch-AMOLED-2.16) and [ESP-IDF guide](https://docs.waveshare.com/ESP32-C6-Touch-AMOLED-2.16/ESP-IDF). Start with `09_LVGL_V9_Test` for graphics and use `07_Audio_Test` separately for audio. Record the example revision and check compatibility and licenses before installation. The selected example requires ESP-IDF 6.1.1 and LVGL 9.6.1 for `esp32c6`.

Install only the selected SDK's build prerequisites, ESP32-C6 toolchain and required project libraries. Keep SDK dependencies used to generate and package images, including the bundled esptool dependency. Skip separate flash utilities, ESPHome CLI, IDE upload extensions and optional debugging tools.

## Ubuntu on WSL2

### 1. Install host prerequisites

Run these commands in Ubuntu. The package list below is specific to the checked Ubuntu 26.04.1 installation, which already has Git, wget, Python 3, python3-pip and libssl-dev. Include any missing prerequisites on a fresh machine. See the [Espressif release notes](https://github.com/espressif/esp-idf/releases/tag/v6.1.1) for SDK installation options.

```sh
sudo apt update
sudo apt install --no-install-recommends flex bison gperf python3-venv cmake ninja-build libffi-dev
```

Check the installed tools and confirm that Python can create an isolated environment.

```sh
python3 --version
cmake --version
ninja --version
flex --version
bison --version
gperf --version
python3 -m venv "$HOME/.venvs/buddy-check" &&
    "$HOME/.venvs/buddy-check/bin/python" -m pip --version
```

This checks the host only. Keep Ubuntu's system Python intact. If SDK dependencies reject it, use a separate compatible interpreter.

### 2. Prepare the SDK and compiler

Use the exact SDK version in the [Waveshare example manifest](https://github.com/waveshareteam/ESP32-C6-Touch-AMOLED-2.16/blob/955fffd9c1c352094706761b416807d871d6a7ba/examples/esp-idf/09_LVGL_V9_Test/main/idf_component.yml). The online tutorial may cover an earlier release. For a new checkout, run as the normal Linux user.

```sh
mkdir -p "$HOME/sources"
git clone --branch v6.1.1 --depth 1 --recursive --shallow-submodules https://github.com/espressif/esp-idf.git "$HOME/sources/esp-idf-v6.1.1"
cd "$HOME/sources/esp-idf-v6.1.1"
git describe --tags --exact-match
git submodule status --recursive
python3 tools/idf_tools.py list
```

Confirm the tag is `v6.1.1` and every submodule line starts with a space. A leading `-`, `+` or `U` means the checkout needs attention.

Review the [pinned tools manifest](https://github.com/espressif/esp-idf/blob/v6.1.1/tools/tools.json) before installing. The standard installer includes OpenOCD on Linux. For a build-only setup, select the RISC-V compiler explicitly.

```sh
python3 tools/idf_tools.py install riscv32-esp-elf
python3 tools/idf_tools.py list
```

Check that `riscv32-esp-elf` shows `esp-15.2.0_20251204 (recommended, installed)`.

### 3. Prepare the SDK Python environment

Run as the normal WSL user in a shell outside any active Python virtual environment.

```sh
cd "$HOME/sources/esp-idf-v6.1.1"
python3 tools/idf_tools.py install-python-env --features=core
```

The core environment includes SDK utilities such as esptool and the serial monitor. The selective install omits standalone GDB and OpenOCD. ESP-IDF 6.1.1 normally checks for those tools during activation. For this build-only shell, limit the exception to the activation command and verify the compiler explicitly.

```sh
IDF_SKIP_TOOLS_CHECK=1 . "$HOME/sources/esp-idf-v6.1.1/export.sh"
python -m pip check
idf.py --version
riscv32-esp-elf-gcc --version
```

Review warnings and stop if a build dependency is missing. Do not set the exception globally. Once activation works, repeat it in each new shell. To test the toolchain without modifying the SDK, use a temporary copy of the example in the activated shell.

```sh
test_dir=$(mktemp -d) &&
    cp -r "$IDF_PATH/examples/get-started/hello_world" "$test_dir/" &&
    cd "$test_dir/hello_world" &&
    idf.py -D IDF_TARGET=esp32c6 build merge-bin &&
    test -s build/merged-binary.bin
```

With this minimal installation, CMake may report a missing `ESP_ROM_ELF_DIR` while generating `esp_rom gdbinit`. This affects GDB ROM symbols. The example built and merged successfully without them. Check the command exit status and the new binary. Ignore the local flash commands printed by ESP-IDF. Do not upload the test image. Defer LVGL and board drivers until the Waveshare example and its component manifests have been reviewed.

## Build Buddy firmware

Use the activated SDK from step 3. Run the following in the Buddy repository root. The helper is installed in the SDK environment. Board Manager downloads the packages and generates the board configuration on first use. Repeat board selection after changing the board package or removing generated files.

```sh
python -m pip install esp-bmgr-assist==0.8.5
python -m pip check
cd firmware
idf.py bmgr -b esp32_c6_touch_amoled_2_16
idf.py -D IDF_TARGET=esp32c6 build merge-bin
```

For subsequent builds in the configured firmware directory, run the last command alone. Inspect `build/merged-binary.bin` and `build/flash_args`. Keep `dependencies.lock` under version control. Review changes in the resolved components before updating the [inventory](../THIRD_PARTY_NOTICES.md#waveshare-graphics-example). The checked-in Waveshare display helper lets Buddy build without the vendor demo checkout.

Test the animation logic from the repository root with a host C++17 compiler.

```sh
g++ -std=c++17 -Wall -Wextra -Werror tests/firmware.cpp -o /tmp/buddy-firmware-test
/tmp/buddy-firmware-test
```

Follow the backup and browser upload instructions below. Select the Buddy merged binary at `0x0`. The versioned local copy `firmware/build/Buddy-0.3.0-esp32c6.bin` contains the same bytes from the verified 0.3.0 build. Use the [board checklist](COMPORTAMENTO.md#firmware-030) after reset.

### 4. Prepare the Waveshare graphics example

Use [Waveshare revision 955fffd](https://github.com/waveshareteam/ESP32-C6-Touch-AMOLED-2.16/tree/955fffd9c1c352094706761b416807d871d6a7ba). With ESP-IDF 6.1.1 active, install the [Board Manager helper](https://pypi.org/project/esp-bmgr-assist/0.8.5/) in the SDK environment. Start in the Buddy root and use a fresh output directory. Skip the clone if the local Waveshare repository already contains this commit.

```sh
python -m pip install esp-bmgr-assist==0.8.5
python -m pip check
repo="$HOME/sources/ESP32-C6-Touch-AMOLED-2.16"
git clone https://github.com/waveshareteam/ESP32-C6-Touch-AMOLED-2.16.git "$repo"
```

Copy the original example and shared display component together. The relative directory layout matters. This keeps generated files and external code outside Buddy's tracked sources.

```sh
out="$PWD/build/waveshare-955fffd"
mkdir -p "$out"
git -C "$repo" archive 955fffd9c1c352094706761b416807d871d6a7ba \
  examples/esp-idf/09_LVGL_V9_Test examples/esp-idf/common/components/example_display LICENSE | tar -x -C "$out"
cd "$out/examples/esp-idf/09_LVGL_V9_Test"
idf.py bmgr -b esp32_c6_touch_amoled_2_16
idf.py -D IDF_TARGET=esp32c6 reconfigure
```

The first setup downloads registry components. Board Manager generates `components/gen_bmgr_codes` for this project. Its settings take precedence over `sdkconfig.defaults`. Check the final `dependencies.lock` after reconfiguration because board selection adds drivers. Compare the resolved versions with [the local build inventory](../THIRD_PARTY_NOTICES.md#waveshare-graphics-example). Repeat board selection for each new project.

The demo starts the SH8601 display and CST9217 touch controller, then runs LVGL widgets. It cycles brightness from 100% to 0% in 20-point steps every two seconds. A brief black screen is expected. The configuration assumes 16 MB of flash and a 480 × 480 display. Verify both on the actual device before any write.

## Build without a board

Activate the ESP-IDF environment. From a fresh example or firmware project directory containing the top-level `CMakeLists.txt`, run

```sh
idf.py -D IDF_TARGET=esp32c6 build merge-bin
```

Alternatively, start VS Code from the activated environment, open Buddy and select **Run Task → Buddy - Compila firmware ESP32-C6 e genera BIN**. Enter the absolute path to the ESP-IDF project. If an existing configuration targets another chip, stop and check the project settings. The Buddy repository root currently builds only the simulator.

After a successful build, check the target and flash size against the board. Use the newly generated `build/merged-binary.bin` from that project. The [ESP-IDF 6.1.1 merge target](https://github.com/espressif/esp-idf/blob/v6.1.1/components/esptool_py/project_include.cmake#L691-L718) uses `build/flash_args` to place the bootloader, partition table, application and any additional configured images. Keep the default raw format and zero base address. An application-only or OTA binary cannot replace this image at address `0x0`.

## Verify the backup before any write or erase

Identify the USB port, board revision, chip and actual flash capacity. Check protection settings and restore requirements. Use a browser backup function only if it can read the entire flash from address zero. Read twice and save both dumps separately. Compare each file's byte count with the full capacity and compare SHA-256 hashes. Store the verified backup and recovery notes on the NAS outside the repository. Stop if full readback, protection status or recovery cannot be verified.

## Upload from the browser

Open the project directory in Windows Explorer from WSL with `explorer.exe build` and locate `merged-binary.bin`. Leave USB attached to Windows. Use a USB data cable and a Windows browser with Web Serial such as Chrome or Edge. Close other serial sessions, grant access only to the intended port and confirm ESP32-C6 detection. Choose one web tool.

- [ESP Web Tool](https://esptool.spacehuhn.com/) lists ESP32-C6 support. Select **Connect**, add the merged file at `0x0`, check the file and address, then select **Program**. Leave full-chip erase disabled.
- [ESPHome Web](https://web.esphome.io/) offers a [local file installation flow](https://esphome.io/guides/faq/). Use **Connect → Install** only if the detected chip and zero-based merged image are supported. Compatibility with Buddy is unverified. Skip device preparation and any erase prompt. If unsure, use ESP Web Tool.

## QMI8658 calibration

Buddy uses the existing Board Manager device `imu_qmi8658` and Waveshare QMI8658 2.0.3. The board package configures acceleration in m/s² and angular speed in radians per second. The application polls every 20 ms outside the LVGL lock. Initialization failure leaves touch and animation available. Read errors trigger a retry after 500 ms.

### Startup and first tilt

1. Boot with the display facing up on a level surface. Leave the board still for two seconds after the eyes appear.
2. With the eyes already upright relative to you, raise the top edge to tilt the screen toward you by at least 30°. Keep that position steady for one second. Repeat after every reset. Restart if the wrong edge was used.

[BootCalibration](../firmware/main/orientation.hpp) averages 50 consecutive stable samples, usually about one second. It estimates zero-rate offsets on all three gyro axes and acceleration offsets relative to the expected flat reading, preserving one g along Z. Motion or a sampling gap over 100 ms restarts the sample count. After four seconds without a valid window, Buddy uses raw readings and logs a warning. A single flat pose cannot calibrate sensor scale. Calibration values and the top-edge reference live in RAM.

### Tilted and flat operation

The first stable tilt learns the in-plane direction of up over 500 ms. Thereafter the accelerometer selects an absolute quarter turn after 240 ms of stable measurements near one g. The in-plane magnitude must reach 4 m/s² to enter tilted mode and fall below 2.5 m/s² to leave it. A dead band around the diagonals prevents repeated switching. The face corrects one quarter at a time. Sleep, waking, touch and active expressions defer gravity corrections until a stable target is available again.

With the display horizontal, gravity cannot identify the viewer's location or distinguish rotations in the plane. Buddy keeps the last orientation and uses the [0.2.0 relative gyro detector](../firmware/main/motion.hpp). It integrates Z rates above 0.25 rad/s, triggers at 1.15 radians and resets accumulation after a pause over 180 ms. The two turn detectors are mutually exclusive.

A shake still requires opposing changes of at least 7 m/s² relative to a filtered baseline within 260 ms. A quiet interval of 450 ms rearms the detector. Verify the [board checklist](COMPORTAMENTO.md#firmware-030) before considering the new gravity thresholds calibrated on hardware.
