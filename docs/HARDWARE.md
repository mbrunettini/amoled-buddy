# From simulator to hardware

The target board is the Waveshare ESP32-C6-Touch-AMOLED-2.16. Hardware development has yet to begin. The simulator’s controls do not read data from a physical IMU.

1. **Review the starting point.** See the [Waveshare repository](https://github.com/waveshareteam/ESP32-C6-Touch-AMOLED-2.16) and [ESP-IDF guide](https://docs.waveshare.com/ESP32-C6-Touch-AMOLED-2.16/ESP-IDF). The candidate examples are `09_LVGL_V9_Test` for the display and `07_Audio_Test` for audio. The project archive contains no external firmware source code.
2. **Set up the personal computer.** Check the native Ubuntu release, Python version, and installed tools. The initial plan calls for VS Code, ESP-IDF 5.5.2, the `esp32c6` target, C/C++, and LVGL 9. Verify version compatibility and licensing before installing anything. Record the revision of the examples used. Leave the company computer unchanged.
3. **Back up the board before writing to flash.** Identify the port, board model, and actual flash capacity. Check protection settings and restore requirements. Read the entire flash twice and compare file sizes and hashes. Store the dump and recovery notes on the NAS outside the repository. If protection settings prevent verification, stop before flashing.
4. **Test the baseline.** Once the backup is verified, build and test the original graphics example. Check the display, touch input, audio, and IMU separately before integrating them.
5. **Port the simulator incrementally.** Separate events, state, animation, audio, and drivers. Reproduce the documented behavior with nonblocking timers. Measure RAM usage, flash usage, and frame rate. Use the results to assess partial display buffers, audio conversion, and block reads.

The simulator knows when a rotation starts because a button triggers it. On the board, measure actual sensor events before choosing thresholds, hysteresis, and timing. A single physical shake should produce one logical event.
