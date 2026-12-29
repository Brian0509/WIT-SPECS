# Verification log

Lens Studio 5.26.0 on Windows, SPECS Base Template. Local prototype only.

- Verified via MCP: WIT root and enabled WitStage component, compilation, preview startup. Initial log had two InteractionKit deprecation warnings and a material batching warning.
- Observed manually: pinch simulation launches the ball, STRIKE appears, the rim shows BIN / STRIKE, FORGET changes that to BIN / NO MEMORY. The revised card opens and closes with X.
- Still open: drag position was unchanged on the first simulated drag. The revised release handler compiled and needs retesting. The simulated laugh control still needs a timed preview check.
- Logic only: node tests/timing.mjs covers 500 cycles, cooldown invariance, uncertainty, quiet mode, preference removal, novelty, memory cap and a paired weighted draw.
- Leaf 4.0.1 installed. The permissions dialog closed. Verify plugin readiness before running tests. No Leaf result claimed.
- No physical glasses test. All throws and laughter signals are synthetic.

- Manual quiet-mode check on the revised build: QUIET changed to RESUME, the simulated toss showed no punchline at 1.25 s and RESUME restored QUIET. Project saved after compilation.
- Feedback edge cases passed in Node: no event, muted, resumed after mute, expired at exactly 4 s, duplicate feedback and feedback after forgetting. The Lens compiled successfully. Pending visual confirmation of clearing an active caption on Forget.
- Local project inventory passed with node tests/project.mjs. It checks expected files, metadata, the attached script ID and excluded private paths. It does not verify distribution rights or a clean-machine import.
- Controlled comparison: 4,100 evenly spaced draws per condition with four eligible styles. STRIKE rose from 1,025 selections (25.00%) to 1,100 (26.83%) after one simulated laugh. Both recent styles stayed excluded. Earliest next response remained at 48 seconds in both arms. This measures selection logic only, not human preferences.

## Paired feedback test | 2026-12-29

Local logic only. In the paired sweep in `node tests/timing.mjs`, STRIKE was selected in 1,025 of 4,100 baseline trials and 1,100 of 4,100 trials with simulated feedback. The next eligible interruption time stayed identical. This tests joke selection and timing separately. It does not establish that a microphone detected laughter or that anyone preferred the result.
- Selective deletion passed in the policy test. Removing one of two similar moments preserved the other feedback entry. Removing both cleared that preference and left the cooldown unchanged. At that revision the button targeted only the latest event. See the later Preview run below.


## Preview regression | 2026-12-29, 20:39–20:44 Taiwan time

LEAF 4.0.1, Lens Studio 5.26.0, Preview 1. Runs were serial. The installed package README, cheat sheet, examples and component reference supplied the scenario APIs. Object names were checked against WitStage.ts.

| Observed target | Expected change | Result |
|---|---|---|
| Quiet / Text | QUIET and RESUME swap, then return to the original state | wit_quiet_roundtrip passed in 0.861 s |
| Paper / Transform and Simulation / Text | The ball moves over 2 cm, the hint disappears, then both return | wit_toss_reach passed in 5.704 s with the simulated IK avatar |
| Paper, Punchline, Reaction and Memory | Synthetic laughter appears on the card. The immediate second throw adds no cue or memory. After 12 seconds a different caption appears. | wit_timing_walkthrough passed in 20.684 s |
| Browse memories, Forget and Close card | Retrieve the earlier laughed-at entry, remove it, retain the newer entry, then close the card | Same walkthrough passed |

The first two runs preceded the final ring animation. The walkthrough tested the updated build. The avatar log reported a failed remote idle animation download and differing interactor counts on restore. The walkthrough restored all four interactors. Deprecation and material batching warnings remain.

Manual MCP gestures in Preview moved the BIN row about 7% left and 7% down. Its position held after 0.75 seconds. Restricting the card to the lower area resolved the earlier label overlap. Opening the card and closing with X each took two attempts in this run. The cursor can obscure the target. No physical reach, comfort, microphone or live recognition claim follows from these tests.

The first recording attempt returned a save error and a zero-byte file. No footage was verified. The temporary automatic start was removed from LeafIndex. The three scenarios remain manually runnable.


## Final checks | 2026-12-29, 21:14 Taiwan time

- The official MCP captured the Lens Studio Headless Preview at 1590 × 1590. The recording log shows a 21.272 s pass of wit_timing_walkthrough. A temporary seven-second start delay invoked that scenario. The driver was removed and the normal index was restored. An idle observation of 25 s showed no auto-start.
- The edited film uses one continuous, center-cropped 30-second Preview take from 00:06 to 00:36. All pinches and laughter in that take are LEAF inputs. The Lens itself chooses the captions. GRAVITY WINS is the outcome in this run. Later runs may differ. Explanatory captions, the timing comparison and the design note were added in editing. The 59-second silent H.264 file decoded through all 1,770 frames at 1920 × 1080, 30 fps.
- A simulated 8 cm right step moved the ball left by about 18.1% of frame width, the rim by 11.8% and a distant lamp by 0.5%. The nearer target moved farther in the image. QUIET initially clipped. After the recording, the controls were adjusted to follow small lateral steps. On retest the ball and all three controls remained visible. The camera was restored.
- An additional screen tap path fixed missed desktop clicks. A 200 ms press at normalized (0.50, 0.35) opened BIN / NO MEMORY. A drag of (−0.06, +0.06) moved the card. One press at (0.725, 0.697) closed it. These two post-recording fixes do not change the stationary walkthrough or selection policy.
- Final TypeScript compilation succeeded. All three LEAF scenarios passed again in sequence with 45 s timeouts. Quiet took about 1.5 s, simulated reach 4.1 s and the timing walkthrough 21.5 s. Preview 1 was reset to idle. InteractionKit deprecation and batching warnings remain relevant. No on-device performance conclusion follows from these passes.

### Scope of evidence

The local tests establish timing, limited novelty, preference deletion and quiet-state behavior. The walkthrough checks the visible feedback loop and selective removal. The arrow choice is covered in the logic test only. The breathing light, card drag and parallax were inspected in Preview rather than asserted by LEAF. A longer room walk, full field-of-view comfort, actual laughter detection and physical hand reach remain unverified. The prototype has no persistent memory or voice output. The bin stays in the simulated scene, with no claim of real-world object recognition or persistent spatial anchors.
