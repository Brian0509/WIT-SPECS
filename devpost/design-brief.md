---
status: draft
---

# Design brief: WIT

## The one spatial moment
I toss something without issuing a command. My companion sees an opportunity for a joke in the room. Even if I laugh, another throw need not trigger another punchline.

## Why it belongs on glasses
- Uses shared sight, spatial drawing and hands-free reactions.
- The joke lands exactly where my throw landed. Looking down at a phone would break the timing.

## Product or overlay
- Overlay. The intended companion reads activity and context and notices laughter or banter without a rating prompt.
- Preview stand-in (default): a virtual paper ball and bin. A pinch launches a simulated throw. Label simulated inputs clearly. The outcome drives a real, local timing and novelty policy. No microphone or camera capture.

## Where things live
- Watch the bin, not a dashboard. All measurements are defaults.
- Bin 22 cm wide, 120 cm ahead and 16 cm below eye height. A brief ice-blue ring or arrow appears at the rim. Bright captions live just above it.
- Breathing light 1 cm wide, gently following the view 100 cm away at a 20 cm horizontal and 10 cm vertical offset. Pulse on speaking beats.
- Retractable information card 32 by 20 cm beside the bin, facing the viewer. Keep the throwing lane clear.

## Hands and input
- Pinch the ball to toss (default). Pinch the bin to inspect it, drag the card by its handle and close it.
- Large highlighted targets. A separate Preview controls panel (default) supplies simulated laughter, quiet mode and Forget. Forget stands in for a voice request. No thumbs up or down.

## When things show
- Start with the dot, ball and bin. Hide the gag after 3 seconds (default). No offscreen nagging. Silence wins when uncertain.
- A laugh can inform taste but never reduce the 12-second cooldown (default). Avoid the last joke family even after cooldown. Never queue a missed gag.

## Done criteria
1. At rest the light breathes. Walking sideways leaves the bin anchored.
2. The first successful toss reveals a spatial ring and STRIKE. A quick repeat stays quiet with or without simulated laughter.
3. After cooldown a different outcome can produce a silent arrow at the bin. Quiet mode suppresses new gags.
4. Inspect, move and close the card without changing humor preference.
5. Simulate laughter, inspect the session memory, forget the event and verify its preference contribution is gone.

## Out of scope
- For this preview slice (default), no live vision, laughter detection, cloud inference or cross-session storage. Show local compositions as such. Full voice selection and naming belong to the wider product.

## Risks and open questions
- Only real glasses can establish comfort, actual hand tracking and social timing. Avoid clipping on narrow previews.
- The contest rules require a video under two minutes. Target 100 seconds despite the generic checklist below. No publication without permission.

## Build notes for CLAD
- Build for SPECS so it runs and can be demonstrated in Lens Studio's preview. No SPECS device is available.
- Use Spectacles Interaction Kit (SIK) and UI Kit for all interactions, so they work with the mouse in Interactive Preview and with LEAF.
- Build any stand-in exactly as described above, and keep it obvious in the scene.
- Use real-world scale in centimeters. Keep content inside the user's view during the main task.
- The display is additive: black renders as transparent. Don't rely on black or very dark content to be seen; keep text light and readable from where the user stands.
- Get the basic flow working first, then add detail.
- Write LEAF scenarios for each done criterion, run them in preview, and report which pass. Say which criteria have no test.
- Don't record, identify, or follow people.

## After the build: judge it
This part is for you, after CLAD finishes.

1. **Does it work?** Ask your agent which LEAF tests passed and which done criteria have no test.
2. **Walk around it.** Open the preview in Interactive Preview. Use WASD to move, Q and E to go down and up, and right-drag (or hold Shift) to look around. Clicking acts as a pinch. Stand where a user would and look at the task.
3. **Ask the three questions.**
   - Does it use what I'm looking at?
   - Does it put something in my space, where it belongs?
   - Does it free my hands or let me keep my eyes up?
   - Would it be just as good on a phone? If so, what would make it need the glasses?
4. **Check comfort.**
   - Everything I need is in view while I do the task. Nothing sits at the edges, behind me, or stuck to my face.
   - Every control is within reach of someone standing there.
   - Text reads easily from where I stand. No dark UI disappearing.
   - Things show when needed and get out of the way.
5. **Label what you know.** Write "logic proven" next to anything the tests and preview show working, and "feel unproven" next to anything only real glasses could tell you (comfort over time, real hand tracking, real recognition).
6. **Fix with design notes, not code.** Tell your agent what to change in design terms, for example: "Move the step card 15 cm lower and next to the pan. Make the Next button twice as big. Re-run the tests." If a fix takes under a minute, like nudging a panel, do it yourself in the scene.
7. **Submit.** Record a video under 3 minutes of your Lens in the preview, public on YouTube. Make your repo public with your Lens Studio project and this `devpost/` folder. Details are on the hackathon site: https://learn-specs.devpost.com/resources

