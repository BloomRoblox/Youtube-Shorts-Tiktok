# "In this town" Shorts kit
Blocky 3D story videos, 1080x1920, 30 fps, drawn in code with an AI narrator, original music and captions.

## Make an episode
1. `kit/setup.sh` (fresh workspace only)
2. Make `kit/ep/NAME/script.json` and `kit/ep/NAME/shots.js`. Copy the shape of `ep/money`, never its story, jokes or shots.
3. `python3 voice.py NAME` records the lines and times every word.
4. `python3 check.py NAME` prints shot lengths and draws one frame per shot in `ep/NAME/sheet.jpg`. LOOK at it. Fix hidden faces, cropped heads, captions over the joke. Redraw until it is right.
5. `python3 audio.py NAME`, then `./film.sh NAME` in the background (6-9 min). Look at frames of `final.mp4`.

script.json: `lines` (id, text, voice, `cap` = words per caption, must add up to the word count, last word is the big coloured one; `gap` seconds after), `moods` [line, word, day|night|red], `sfx` [line, word, offset, name, gain] (names are the FX list in audio.py), `mute` ranges for silent punchlines, `key`, `bpm`, `title`.
shots.js: list of [startTime, build, options]. `A(line, word)` is when a word is said, `End(line)` when a line ends. `build()` makes a scene and returns `t => {...}`, which must depend only on t. Options: gray (flashback), black (cut to black after s).
Voices: narrator (198 Hz, matches the trend), deep, mayor, squeaky, granny, kid.

## House style
- Story: the strange rule in the first 3 seconds. Funny examples of it. One kid it hits hardest. A mystery, a surprising reveal of why the rule exists, a last-second twist. The bright, purple, red order is one option: vary the order, places and structure so episodes do not feel like one template.
- Read HOOKS.md first: hooks, titles, descriptions and the idea bank.
- 45-65 seconds, a new shot every 1-1.7 s, a visual joke in most shots, giant close-ups, lopsided googly eyes, moustaches, wild hair, deadpan narrator.
- The audience is children: spooky-silly only. The scary thing turns out goofy and nobody is really hurt. No gore, weapons, death, cruelty, dares kids could copy, romance, or real people, brands and copyrighted characters.
- Every episode must differ clearly: new rule, new hero look, new places and props, new ending, new key and tempo. YouTube does not pay channels whose videos look made from one template.
- Honest titles: they must match what happens. Max 3 hashtags.
- Do not copy another creator's story, characters or script. Trends are for topics and pacing.

## Lessons learned
- Two round hair puffs or round ears on a dark silhouette look like a famous cartoon mouse. Check every silhouette for look-alikes of known characters.
- With the camera 15 units away and fov 50, only about x = -3.9 to 3.9 is visible. Put side characters at x within 3.2 and a little behind the main thing.
- Captions sit about 69% down the frame. Keep faces, signs and the joke above that.
- Never move things by adding a little each frame. Use t, or test frames and halves of the film will not match.
- Extra moods: teal, dream, gold. Extra cast: ink() living shadows, cat(), dog(). Dark characters need a bright background.
- No fast flashing lights (police lights, strobes): keep any light change slower than about once a second. The audience is children.
- Hands, horns and megaphones easily hide faces: keep them at chest height. Sign text needs about 10% spare width.
- New this time: pink mood (tuba waltz), faces tired / yawn / puff, sounds honk / bigyawn / cluck.
- Added with stairs: moods rag (climbing piano) and creep (ticking clock), voice stairs, sounds sneeze / croak / creak / steps. In ep/stairs/shots.js the DY table slides the camera down per shot, which lifts a face above the caption without redoing the shot.
- Hide a clue in plain sight from the first shots (Nia's hair clip is a lit window). It gives people a reason to rewatch and comment.
- Keep warm point lights at least 6 units from hair and faces, or they burn to pink.
- Added with gravity: moods float (rising 6/8 marimba), hush (wide empty air) and cellar (sneaky office tango), voice doug, sounds bong / moo / lift / bloop / splat / snore / tick / stomp / crunch. In ep/gravity/shots.js `sign` shrinks its own text to fit, `rope` draws a line between two points, and `wrap` + `drift` make anything float.
- Indoor ceilings must not cast shadows, or the whole room goes brown.
- Added with ocean: moods shanty (squeezebox), abyss (deep chimes) and grand (little brass parade), voices brenda / crab, sounds giggle / hic / shutter / roll / zip / vac / bleat / whale. In ep/ocean/shots.js `sea(s, f)` is a cloth surface shaped by any height function, and `bmp` / `fold` make bumps and waves.
- To lift a joke above the caption, lower the point the camera looks at by 1 to 2 units. That fixed most of the hidden props here.
- White shapes, not dark ones, for laughing eyes on a dark character.
- Added with statue: moods plaza (mandolin tarantella), still (heartbeat and one held note) and pan (steel drums), voice captain, sounds poof / coo / scribble / whistle / jingle / neigh / grind. In ep/statue/shots.js `flour` / `stone` repaint any character in one material (`set(false)` turns it back, `keep` protects a part), and `puff` / `drops` make clouds and splashes.
- A busy street of houses fights with the characters. Starting the fog 17 units away fades it and makes faces pop.
- Never show anyone riding on the outside or roof of a vehicle. Give the bus an open top with high sides and seat them inside.
