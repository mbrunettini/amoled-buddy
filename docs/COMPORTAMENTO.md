# Buddy 1.10 behavior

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
