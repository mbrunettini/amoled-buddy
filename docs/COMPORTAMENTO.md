# Buddy behavior

## Firmware 0.3.0

At every boot, leave the 480 × 480 board still on a level surface with the screen facing up. Wait two seconds after the eyes appear. With Buddy upright relative to you, raise the far (top) edge to tilt the display toward you by at least 30°. Hold still for a second. This first tilt defines up until reset. If you raised the wrong edge, restart and repeat.

1. Look for two orange eyes on black. They start centered, then glance around and blink. The first blink starts after three seconds. Later blinks start two to six seconds apart.
2. Tap near each edge. Check that the gaze follows in the correct direction for 1.5 seconds.
3. Drag more than six display pixels. Stop while keeping the finger down for a second. The eyes should continue looking at the finger until release.
4. Tap twice within 350 ms between releases. Both eyes should turn into pulsing red hearts for 1.5 seconds and fade back to orange. Two taps more than 350 ms apart should move the gaze twice.
5. Check that dragging cancels a pending double tap.
6. Hold still for a second. Buddy closes its eyes, breathes on a four-second cycle and shows rising Zs. Releasing the original touch leaves it asleep. A new tap opens the eyes over 1.6 seconds, followed by two blinks. The wake sequence lasts 2.5 seconds.
7. Leave Buddy untouched. Drowsiness starts at 30 seconds and sleep at 40 seconds. Dragging and holding after a drag prevent automatic sleep. A drag during sleep leaves Buddy asleep. Shaking and turning during sleep have no effect.
8. Give the board one short shake, then hold still. Expect a tremor and orange spirals for about four seconds. A second shake within ten seconds starts five seconds of anger. Each further shake during anger adds five seconds. A tap immediately calms Buddy and resets the shake sequence. A drag does not.
9. Starting with Buddy upright, turn the screen 90° clockwise in its own plane and pause. The eyes glance sideways for 250 ms, wait 400 ms, counter-rotate over 500 ms and center over 300 ms. Touch each edge to check gaze direction. Repeat counterclockwise.

10. While tilted, hold the board near 45° between two positions. The eyes should keep their orientation. Continue toward the next side and hold still. Repeat through all four sides. A stable upside-down target should take two quarter turns.
11. While asleep, turn the tilted board by 90°. The face stays still. Tap to wake, keep the board tilted and verify that orientation catches up after the wake animation.
12. Return to the table. The last orientation should hold. Try the relative gyro turn from 0.2.0, then tilt again and check the absolute orientation.

The board reacts after it detects a turn. The simulator also animates the device itself. Touch, waking and an active turn defer gravity corrections until the face is available and the board is still tilted. Relative motion events during those interactions are ignored. During dizziness and anger only shake events are accepted. Sleep is visual. The screen stays powered and this release has no audio.

## Simulator 1.10

Buddy has two eyes on a black background and no mouth. The default eye color is orange (`#FF9500`). Hearts always use `#FF3030`. Corner rounding ranges from 25% to 75% and defaults to 50%. The `params` array in `src/buddy.html` defines the initial settings.

## Events and priorities

| Event | Expected behavior |
| --- | --- |
| Hover without pressing a button | Buddy continues its spontaneous movements. Hovering neither directs its gaze nor resets the inactivity timer. |
| Single tap | Buddy looks at the point of contact for 1.5 seconds by default. This duration is adjustable. |
| Double tap within 350 ms | Pulsing red hearts appear for 1.5 seconds, then the selected eye color returns. |
| Drag more than 6 CSS pixels while pressing | The eyes follow the pointer until release. Holding still after dragging does not trigger sleep. |
| Hold still for 1 second from initial contact | Buddy falls asleep. |
| First shake | Buddy vibrates and shows spiral eyes for about 4 seconds. |
| Second shake within 10 seconds | Buddy gets angry for 5 seconds. The eyes tremble and retain their color. |
| Further shakes while angry | Each shake adds the configured anger duration to the remaining time. |
| Tap while angry | Buddy returns to neutral and clears the shake sequence. |
| Rotation | Buddy looks sideways for 250 ms, rotates 90° with the device over 700 ms, waits 400 ms, rotates its eyes back over 500 ms, then centers its gaze over 300 ms. |
| Inactivity | Buddy gets drowsy after 30 seconds and falls asleep 10 seconds later. |
| Sleep | Closed eyes move with each breath. Animated Zs rise above the right eye. Snoring loops. Rotation and shake controls are disabled. |
| Tap while asleep | Snoring stops. Buddy yawns as its eyes open over 1.6 seconds, blinks twice, and returns to neutral within 2.5 seconds. |

The control panel offers two additional expressions. **Curious** shows the standard pose for one second and its mirror image for another second. **Surprised** starts with one second of wide-open eyes, then plays the full Curious sequence. Waking up has its own animation. Spontaneous blinks occur at random intervals of 2 to 6 seconds. Winking is a manual command.

## Manual checks before a release

- Open the generated file offline. Test dragging with both mouse and touch, including after a rotation. After dragging, hold still for more than a second.
- Change the eye color, activate the hearts, and check that the selected color returns. Trigger anger and check the tremor and color.
- Rotate once in each direction. Watch the bezel marker to check the delay before the eyes reorient.
- Use the moon button to put Buddy to sleep. Listen for three cycles, change the volume, test mute and pause, then wake Buddy. Check for overlapping sounds and confirm the two wake-up blinks even with random blinking disabled.
- Shorten the inactivity thresholds and repeat the automatic sleep cycle. Restore the defaults.

Browsers may require a user gesture before audio playback. Changing the breathing period changes the snoring clip’s `playbackRate`, which can also change its pitch. The yawn plays independently.
