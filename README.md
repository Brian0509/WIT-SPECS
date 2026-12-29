# WIT | A little humor in your reality

A paper ball lands in a bin. An ice-blue ring pulses and STRIKE! appears above the rim. Toss again right away and the companion stays quiet. WIT explores a simple question for glasses: can a joke feel personal without asking the wearer to rate it?

## Try the prototype
Open WIT.esproj in Lens Studio 5.26 and use the Spectacles interactive preview. Start at the initial viewpoint. A mouse click represents a pinch.

1. Click the blue ball for a simulated throw. Watch the arc and the space above the rim.
2. During the first four seconds after the landing, click SIM LAUGH to provide a synthetic laughter signal. The memory readout should include LAUGH. This control is a test input, not a rating prompt for the proposed wearable.
3. Toss again before 12 seconds have elapsed since the last punchline. The ball still travels. The companion stays quiet.
4. After the cooldown, toss again. A recent response cannot be selected. The choice among the remaining responses is weighted, so the next line is not fixed.
5. Click the middle of the bin to toggle the session card. Drag the BIN line within the lower part of the view. With two or more entries, use PREVIOUS to cycle through them. X closes the card. FORGET removes the displayed event and its contribution to taste. With the card closed it removes the most recent event. It does not end the cooldown.
6. QUIET suppresses commentary until RESUME. No reactions are queued.

## What runs locally
The prototype uses Lens Studio, InteractionKit and TypeScript. It draws a virtual target, animates throws and chooses among six authored cues. A laugh gives a style a weight of 1.1 instead of 1 when eligible. The two most recent styles are excluded. Only the latest 20 events survive within a session. The prototype does not acquire camera frames or microphone audio, call a remote model, identify people or persist a user profile.

## Verification
Run node tests/timing.mjs with Node 26 to exercise the policy independently. This test cannot establish visual comfort, tracking accuracy or scene interaction. See devpost/verification.md for the separate preview record.

Run node tests/project.mjs from the local Git working copy to check the project inventory and scene script reference. Keep local editor credentials, caches and private development notes out of the submission. Muting cancels the current feedback window. Resuming does not reopen it.

## Reproduce the Preview tests
Open the LEAF panel with the supplied Leaf package in Lens Studio. Run one scenario at a time from a fresh Preview. Leave the Preview active and allow 45 seconds for the walkthrough.

- `wit_timing_walkthrough` triggers the paper ball, simulates laughter, checks a silent repeat, waits out the cooldown, then checks a different cue. It selects the first memory, forgets it and closes the card.
- `wit_quiet_roundtrip` checks that two presses restore the initial quiet setting.
- `wit_toss_reach` uses an inverse-kinematics avatar to launch the ball and check its return. The avatar can request remote animation assets. This does not test physical glasses.

Aim at the center of the bin and hold the simulated pinch for about 0.2 seconds. The latest Preview check opened and closed the card in one press each. The lower card can be repositioned without covering the throw controls.


## Build and credits
The project started with the SPECS Base Template. The planning record is in [devpost/design-brief.md](devpost/design-brief.md). Development used Codex, Snap’s CLAD workflows, the Lens Studio MCP and Lens Studio 5.26.0 on Windows. The experience uses TypeScript, InteractionKit targets and Lens text components. A screen-touch path supplements Preview dragging and card taps. The tests use LEAF 4.0.1 and the reach test uses its Bitmoji avatar. Bundled Snap templates, packages, the LEAF plugin and Preview environment belong to their respective providers. Their licensing terms still apply. No external generative service runs inside WIT.

For a Git checkout, fetch Git LFS content before opening the project. For a ZIP, extract the entire folder first. The inventory test accepts either. Open WIT.esproj, allow the editor to import the packages and wait for TypeScript compilation. Preview evaluation does not require physical glasses. Only enable plugins you trust. The LEAF plugin is needed for the automated runs. The manual demo has no dependency on an active test run.

See [the verification record](devpost/verification.md) for evidence and open limitations. The planning checklist describes initial goals. The actual demo is 59 seconds long and uses English captions throughout.
