# Evolution of Dell — Storyboard & LLM Processing Brief

**Purpose of this page:** Everything an AI/LLM video tool needs to process the "Evolution of Dell" vertical video, scene by scene. Give your tool this page's URL. Upload each scene's keyframe image as the start frame, paste that scene's prompt exactly, and keep the global settings identical for every scene.

**The project:** A 9:16 vertical video (1080×1920), ~61 seconds. Nine manga-style versions of the same man — Dell Harris, one per era of his music career — walk in a Darwin "March of Progress" line, morphing era to era, while a quick voiceover story plays per era and a song FROM that era switches seamlessly underneath, DJ-style. Reference style: SWAGDEM "Who is Baby Osamaa" — quick story per era, avatar animates the story.

**Hard rules for any tool processing this:**

- Use each keyframe as the FIRST / START frame. Do not redesign the character.
- Keep the style sentence (below) identical in every prompt — consistency makes the morph cuts work.
- NO generated text, captions, logos or watermarks in any scene. Titles and captions are added later in the video editor.
- Every walking scene ends MID-STRIDE walking right; the next scene starts mid-stride, so the cuts read as one continuous morph.
- No Kling, no paid generation assumptions — this brief is tool-agnostic.

## Global settings (all 12 scenes)

- Aspect ratio: **9:16 vertical (1080×1920)**
- Duration: **5 seconds** per scene (10s for Scene 01 if the tool allows)
- Mode: image-to-video, start frame = keyframe, end frame = none / free
- Motion strength: **medium** (about 0.5–0.6 if numeric)
- Camera: **static / locked-off** unless the scene prompt says pan or push-in
- Style/creativity: lowest "deviation from image" setting (faithfulness high, creativity low)
- FPS: 24 or tool default; loop: off

## The style sentence (identical in every prompt — do not reword)

> Manga anime illustration in the exact style of the start image, same character likeness, same outfit, plain cream background, clean line art, flat colors.

## Global negative prompt (all scenes)

> photorealistic, 3D render, CGI, changing face, different person, face morphing into someone else, changing outfit, changing hairstyle, extra limbs, extra fingers, distorted hands, text, captions, subtitles, watermark, logo, new objects, background scenery, camera shake, zoom (unless the prompt says push-in), flicker, warping

If the tool has no negative-prompt field, append the negative prompt to the scene prompt after "Avoid:".

## Voiceover script (full, in order)

- HOOK (VO line runs 0.3–4.2s): "Nine eras. One Dell. Which one did you meet?"
- ThunderKatz (VO 4.7–10.4s): "You knew me when I won the BMI showcase and Irv Gotti signed T!Katz."
- White Light (VO 10.9–15.8s): "You knew me when dance music took me — White Light, Atlanta nights."
- AC & Dell (VO 16.2–22.1s): "You knew me when me and AC were blog rap, building Night Bass out of laptops."
- Dell in Asia (VO 22.5–26.2s): "You knew me blond in China, Samo on my back."
- DellGod (VO 26.7–30.6s): "You knew me masked up as DellGod, song with Lil B."
- Dad Rap (VO 31.1–35.7s): "You knew me in Dad Rap mode — no naps, kids in the next room."
- Club DJ (VO 36.1–40.2s): "You knew me with the locks, Atlanta clubs behind the decks."
- The Chop (VO 40.6–45.2s): "You knew me cut down to a buzzcut, rough times, before the jazz."
- Modern Dell (VO 45.7–49.0s): "You know me now — glasses, both sides of the glass."
- END CARD (VO 49.6–59.9s): "Make your own Evolution: radio.dellharris.com/evolution-template. Send this to somebody who only knows one version of me."

Narration sits on top of the music; music ducks about −12 dB under each line and swells in the gaps so each song switch lands while he isn't talking.

## Music plan — one continuous mix, seamless song-to-song

Each era plays a song FROM that era. The music never stops — it switches track-to-track like a DJ set under the narration. A low continuous percussion/room-tone bed (100 BPM) runs under the whole piece so no cut drops to silence, except The Chop (deliberate, see below).

- Every switch is an equal-power crossfade (0.5–1s) on a downbeat, timed to the avatar morph/walk cut — picture and track change in the same instant.
- DJ FX transitions where they fit: fast echo-out of the outgoing song, then a hard start of the next song right on the one beat.
- Tempo clashes are bridged half-time: outgoing track rings out on its last bar while the next track's drum fill enters underneath.
- The Chop is the one deliberate break: music thins to percussion bed, then near-silence for the "rough times" beat, then the jazz track enters clean. That contrast is the story turn.
- Final assembled mix is 60.8s; Gold's big drop lands at 49.6s in the mix, exactly on the end-card reveal.

### Song cues (start times are in the assembled 60.8s mix)

1. **"Anything"** — ThunderKatz — starts 0.0s. Cold open: first bar full volume, then duck under the hook. Switch out: ring-out + drum fill into White Light.
2. **"Atlanta Trick"** (White Light Syndrome / DJ Smiles, 128 BPM) — White Light — starts 10.4s. Switch out: straight beat-matched crossfade (blog-house tempos sit together).
3. **"Right Now"** (AC & Dell) — starts 15.7s. Switch out: crossfade on the downbeat as letterman Dell morphs blond.
4. **"Salute"** (Dell in Asia) — starts 22.0s. Switch out: crossfade; the DellGod skully reveal masks the join.
5. **"Bigman" ft. Lil B** (DellGod) — starts 26.2s. Switch out: crossfade into Dad Rap.
6. **"No Naps"** (Dad Rap) — starts 30.6s. Switch out: crossfade into Club DJ (club blend, ~1s).
7. **"Night Bass Thing"** (Club DJ) — starts 35.6s. Switch out: the club groove thins to percussion bed only, heading into The Chop.
8. **"Jazz Night Ting"** (The Chop) — starts 42.6s (near-silence 40.6–42.6s first). Enters clean after the near-silence drop. Switch out: echo-out, then hard-start Gold on the one.
9. **"Gold"** (Modern Dell / closer) — drop cut starts 45.1s in the mix. Use only the drop section of the track: source cut is Gold 131.3–147.0s of the track; the breakdown runs under the end of the Modern Dell line and **the big drop (2:15.8 in the full track; 4.5s into the cut) hits exactly on the end-card / all-nine lineup reveal at 49.6s**. Post-drop groove rides the end card out. No fade-out mid-phrase.

All songs are Dell Harris's own recordings; the finished video is posted as original audio.

## Keyframes — order and descriptions

All keyframes are 1080×1920 manga illustrations on a plain cream background, one per scene, in timeline order. The images are embedded in this folder as SVG files (each SVG contains the full-resolution JPEG) and are shown in order in the storyboard table below and on the HTML version of this page.

1. **kf-01-hook-strip** — Nine versions of Dell in a March-of-Progress lineup on cream. Slow pan left to right; figures step forward in sequence.
2. **kf-02-thunderkatz** — Close haircut, tank top, skinny jeans. Walks left to right, ends mid-stride.
3. **kf-03-white-light** — Curly hair, tank top with the White Light Syndrome logo (logo must not change). Walks left to right, ends mid-stride.
4. **kf-04-ac-dell** — Letterman jacket, snapback, streetwear. Walks left to right, ends mid-stride.
5. **kf-05-dell-in-asia** — Blond hair (keep blond), dark jacket. Walks left to right, ends mid-stride.
6. **kf-06-dellgod** — Purple skully-mask avatar (never remove the mask). Walks left to right, ends mid-stride.
7. **kf-07-dad-rap** — Cap, dad energy. Walks left to right, ends mid-stride.
8. **kf-08-club-dj** — Locks, cap, graphic tee. Walks left to right with a slight bounce, ends mid-stride.
9. **kf-09-the-chop** — Lean build, buzzcut, patchy goatee, plain black tee. SLOW, heavy walk, head down; head lifts slightly at the very end.
10. **kf-10-modern-dell** — Curly hair, glasses (keep on), box tee, big pants, dad sneakers. Upright confident walk; ends standing tall.
11. **kf-11-end-card-lineup** — All nine in the final lineup, settling into place; slow camera push-in. Nobody walks off.
12. **kf-12-cover-two-row** — Nine figures in a two-row poster arrangement; subtle breathing, very slow zoom-in.

## Scene prompts (paste-ready, one per scene)

### Scene 01 — Hook strip · keyframe kf-01-hook-strip

Animate the start image. Manga anime illustration in the exact style of the start image, same character likeness, same outfit, plain cream background, clean line art, flat colors. A lineup of nine versions of the same man stands in a row in March-of-Progress order. Slow smooth camera pan from left to right across the lineup; each figure subtly shifts its weight and takes one small step forward in sequence as the camera passes. Calm, confident energy. End with the full lineup in frame.

Negative: global negative prompt.

### Scene 02 — ThunderKatz · keyframe kf-02-thunderkatz · song "Anything"

Animate the start image. Manga anime illustration in the exact style of the start image, same character likeness, same outfit, plain cream background, clean line art, flat colors. The standing figure — close haircut, tank top, skinny jeans — walks confidently from left to right across the frame with a natural walking cycle, arms swinging, like one step in a March of Progress. Static camera, full body always in frame. End mid-stride, still walking right.

Negative: global negative prompt.

### Scene 03 — White Light · keyframe kf-03-white-light · song "Atlanta Trick"

Animate the start image. Manga anime illustration in the exact style of the start image, same character likeness, same outfit, plain cream background, clean line art, flat colors. The standing figure — curly hair, tank top with the White Light Syndrome logo — walks confidently from left to right across the frame with a natural walking cycle, arms swinging, like one step in a March of Progress. Static camera, full body always in frame. Do not change or remove the logo on the tank top. End mid-stride, still walking right.

Negative: global negative prompt + logo change, logo removal.

### Scene 04 — AC & Dell · keyframe kf-04-ac-dell · song "Right Now"

Animate the start image. Manga anime illustration in the exact style of the start image, same character likeness, same outfit, plain cream background, clean line art, flat colors. The standing figure — letterman jacket, snapback, streetwear — walks confidently from left to right across the frame with a natural walking cycle, arms swinging, like one step in a March of Progress. Static camera, full body always in frame. End mid-stride, still walking right.

Negative: global negative prompt.

### Scene 05 — Dell in Asia · keyframe kf-05-dell-in-asia · song "Salute"

Animate the start image. Manga anime illustration in the exact style of the start image, same character likeness, same outfit, plain cream background, clean line art, flat colors. The standing figure — blond hair, dark jacket — walks confidently from left to right across the frame with a natural walking cycle, arms swinging, like one step in a March of Progress. Static camera, full body always in frame. Keep the hair blond. End mid-stride, still walking right.

Negative: global negative prompt + hair color change, dark hair.

### Scene 06 — DellGod · keyframe kf-06-dellgod · song "Bigman" ft. Lil B

Animate the start image. Manga anime illustration in the exact style of the start image, same character likeness, same outfit, plain cream background, clean line art, flat colors. The standing figure — purple skully-mask avatar look — walks confidently from left to right across the frame with a natural walking cycle, arms swinging, like one step in a March of Progress. Static camera, full body always in frame. Do not remove or change the mask. End mid-stride, still walking right.

Negative: global negative prompt + mask removal, face reveal.

### Scene 07 — Dad Rap · keyframe kf-07-dad-rap · song "No Naps"

Animate the start image. Manga anime illustration in the exact style of the start image, same character likeness, same outfit, plain cream background, clean line art, flat colors. The standing figure walks confidently from left to right across the frame with a natural walking cycle, arms swinging, like one step in a March of Progress. Static camera, full body always in frame. End mid-stride, still walking right.

Negative: global negative prompt.

### Scene 08 — Club DJ · keyframe kf-08-club-dj · song "Night Bass Thing"

Animate the start image. Manga anime illustration in the exact style of the start image, same character likeness, same outfit, plain cream background, clean line art, flat colors. The standing figure — locks, cap, graphic tee — walks confidently from left to right across the frame with a natural walking cycle and a slight bounce, like one step in a March of Progress. Static camera, full body always in frame. End mid-stride, still walking right.

Negative: global negative prompt.

### Scene 09 — The Chop · keyframe kf-09-the-chop · song "Jazz Night Ting"

Animate the start image. Manga anime illustration in the exact style of the start image, same character likeness, same outfit, plain cream background, clean line art, flat colors. The standing figure — lean build, buzzcut, patchy goatee, plain black tee — walks SLOWLY from left to right with a heavy, tired walking cycle, head slightly down, the quiet rough-times chapter. Static camera, full body always in frame. End mid-stride, still walking right, head lifting slightly at the very end.

Negative: global negative prompt + smiling, energetic, fast walking.

### Scene 10 — Modern Dell · keyframe kf-10-modern-dell · song "Gold" (drop cut)

Animate the start image. Manga anime illustration in the exact style of the start image, same character likeness, same outfit, plain cream background, clean line art, flat colors. The standing figure — curly hair, glasses, box tee, big pants, dad sneakers — walks confidently from left to right with a natural walking cycle, posture upright, the evolved final form. Static camera, full body always in frame. Do not remove the glasses. End standing tall, facing slightly toward camera.

Negative: global negative prompt + glasses removal.

### Scene 11 — End card lineup · keyframe kf-11-end-card-lineup

Animate the start image. Manga anime illustration in the exact style of the start image, same character likeness, same outfit, plain cream background, clean line art, flat colors. All nine versions of the same man stand in the final lineup and subtly settle into place — small weight shifts, heads lifting — while the camera makes one slow confident push-in. Nobody walks off. End on the full lineup, still.

Negative: global negative prompt + walking away, figures exiting frame.

### Scene 12 — Cover, two rows · keyframe kf-12-cover-two-row

Animate the start image. Manga anime illustration in the exact style of the start image, same character likeness, same outfit, plain cream background, clean line art, flat colors. The nine figures hold their two-row poster arrangement, subtly breathing and shifting in place, while the camera makes a very slow gentle zoom-in on the whole composition. Nothing changes position between rows.

Negative: global negative prompt + rearranged figures, row change.

## Storyboard (keyframes in order)

![Scene 01 — Hook strip](keyframes/kf-01-hook-strip.svg)
![Scene 02 — ThunderKatz](keyframes/kf-02-thunderkatz.svg)
![Scene 03 — White Light](keyframes/kf-03-white-light.svg)
![Scene 04 — AC & Dell](keyframes/kf-04-ac-dell.svg)
![Scene 05 — Dell in Asia](keyframes/kf-05-dell-in-asia.svg)
![Scene 06 — DellGod](keyframes/kf-06-dellgod.svg)
![Scene 07 — Dad Rap](keyframes/kf-07-dad-rap.svg)
![Scene 08 — Club DJ](keyframes/kf-08-club-dj.svg)
![Scene 09 — The Chop](keyframes/kf-09-the-chop.svg)
![Scene 10 — Modern Dell](keyframes/kf-10-modern-dell.svg)
![Scene 11 — End card lineup](keyframes/kf-11-end-card-lineup.svg)
![Scene 12 — Cover, two rows](keyframes/kf-12-cover-two-row.svg)

## Assembly / morph-cut tip

Each walking scene (02–10) ends mid-stride walking right and the next begins mid-stride — cut on the stride, add a 2–3 frame white/cream flash or a quick cross-dissolve (0.1s) at each era change, and it reads as one figure morphing era to era. Music switches land on the same frame as the picture cut. Era titles and captions are added in the editor (Videoleap), never generated: THUNDERKATZ · WHITE LIGHT · AC & DELL · DELL IN ASIA · DELLGOD · DAD RAP · CLUB DJ · THE CHOP · MODERN DELL, plus the end card "Make your own Evolution — radio.dellharris.com/evolution-template".

## Output Dell expects back from the tool

One clip per scene (01–12), 9:16, named in scene order, likeness and outfit unchanged from each keyframe, no text or watermarks. Dell assembles, fixes and posts himself.
