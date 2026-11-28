# TijoriWeight: script (Part 1)

- **Status:** DONE. out/tijori_weight_final.mp4: 38.4 s, -14.0 LUFS, TP -1.9.
  - voice/tijori_weight.mp3: eleven_v4, Rohit, 41.0 s, 601 credits. Cleaned: public/voice/tijori_weight.wav, 36.4 s, -16.1 LUFS,
    so the video is 38.4 s with the 2 s tail.
  - words.json: 108/108 words. First pass missed 13-19 s (18 words); the new repair pass re-transcribed that window.
    6 single words remain estimated between heard neighbours. Snapshot in src/videos/TijoriWeight/words.json.
- **Reference:** refs/reel2.mp4 (from main: reel2.mp4; not committed). We take only the idea and the logic.
- **Voice language:** Hindi (Devanagari for ElevenLabs). On-screen text is Roman capitals only.
- **Handle:** @daily.riddles.12
- **Length:** 108 words, 9 lines. Expected about 34-37 s after clean_voice, plus a 2 s tail.

## Reference study (5 lines)
1. **Idea:** a king gets a giant elephant, and no scale in the kingdom can weigh it. Pandits and ministers fail; an 8-year-old boy says "take it to the river".
2. **Rules:** exact weight, no big scale, don't hurt the elephant. Available: river, boat, small scale, stones.
3. **Answer (implied, not shown):** put the elephant in a boat and mark the waterline. Swap it for stones until the boat sinks to the same mark, then weigh the stones in small lots and add them.
   The logic is sound (equal sinking = equal weight). The reel never states the answer, and doesn't say the people must stay out of the boat both times.
4. **Hook:** "an elephant so big the kingdom's scale fell short", over the king on his throne. A 500 gold-coin prize counts up.
5. **Format:** 58.7 s (too long for our 30-40 s). Open question, no A-D options, 30-second timer, ranks (colonel, major, jawan, lucky wheel),
   "comment and tag a friend". No follow line.

## Made our own
- **Setting:** a riverside Indian town ghat. Dadaji's huge old iron **tijori** (safe) is being sold for scrap.
- **Characters:**
  - **Pappu**, our lead.
  - **Shambhu Kabadi:** scrap dealer, cart, red gamchha, a 100 kg platform scale.
  - **Dadaji:** watches from the haveli steps (cameo).
- **Numbers:** scale max 100 kg; price 30 rupees a kilo.
- **Object:** an iron safe, not an animal. No king, no court. A-D options instead of an open question.

## Script with part labels

| # | Part | Voice (Hindi) | Meaning | Picture |
|---|------|---------------|---------|---------|
| 1 | HOOK | [excited] दादाजी की लोहे की तिजोरी, और तराज़ू सिर्फ़ सौ किलो का! | Dadaji's iron safe, and the scale only goes to 100 kg! | Frame 0: the tijori slams down onto the scale and the needle spins past MAX, the scale squashes, dust. |
| 2 | BODY | [curious] शंभू कबाड़ी, तीस रुपये किलो में, तिजोरी ख़रीदेगा। | Shambhu the scrap man will buy the safe at 30 rupees a kilo. | Shambhu arrives with his cart; RS 30/KG board; coins clink. |
| 3 | BODY | पर तिजोरी इतनी भारी, कि तराज़ू बीच में जवाब दे गया। | But the safe is so heavy the scale gave up halfway. | Pappu and Shambhu heave; scale spring pops; needle wobbles at ERROR. |
| 4 | BODY | तिजोरी तोड़ नहीं सकते, पास में बस घाट, एक नाव, और रेत की बोरियाँ। | Can't break the safe; nearby only the ghat, a boat, and sand bags. | Cut to the ghat: boat bobbing, a stack of sand bags. Each item pops on its word. |
| 5 | RE-HOOK | [dramatically] तो पप्पू, बिना बड़े तराज़ू के, सही वज़न कैसे निकालेगा? | So how will Pappu find the exact weight without a big scale? | Slam "VAZAN KAISE?"; Pappu scratches his head; Shambhu taps his watch. |
| 6 | FINAL BODY | ए, साइज़ नाप कर, अंदाज़ा लगाओ। बी, एक कोना तराज़ू पर रखो, और चार से गुणा करो। | A: measure the size and guess. B: put one corner on the scale and multiply by four. | A-D tiles pop on each letter; Pappu's eyes follow. |
| 7 | FINAL BODY | सी, तिजोरी तोड़ कर, टुकड़े तोलो। डी, तिजोरी नाव पर रखो, पानी का निशान लगाओ, फिर बोरियों से वही निशान लाओ। | C: break the safe and weigh the pieces. D: put the safe on the boat, mark the waterline, then bring it to the same mark with sand bags. | Tiles C and D pop in. |
| 8 | CLIFFHANGER | [curious] सोच कर, जवाब कमेंट में लिखो। | Think, and write your answer in the comments. | Tiles wobble; comment bubble. |
| 9 | CLIFFHANGER | [excited] सही जवाब, अगली रील में, फ़ॉलो करो, डेली रिडल्स ट्वेल्व। | Right answer in the next reel; follow daily riddles twelve. | Locked "?" box, "ANSWER NEXT REEL", hand taps FOLLOW. |

## Clean text for ElevenLabs (no labels)

```
[excited] दादाजी की लोहे की तिजोरी, और तराज़ू सिर्फ़ सौ किलो का!
[curious] शंभू कबाड़ी, तीस रुपये किलो में, तिजोरी ख़रीदेगा।
पर तिजोरी इतनी भारी, कि तराज़ू बीच में जवाब दे गया।
तिजोरी तोड़ नहीं सकते, पास में बस घाट, एक नाव, और रेत की बोरियाँ।
[dramatically] तो पप्पू, बिना बड़े तराज़ू के, सही वज़न कैसे निकालेगा?
ए, साइज़ नाप कर, अंदाज़ा लगाओ। बी, एक कोना तराज़ू पर रखो, और चार से गुणा करो।
सी, तिजोरी तोड़ कर, टुकड़े तोलो। डी, तिजोरी नाव पर रखो, पानी का निशान लगाओ, फिर बोरियों से वही निशान लाओ।
[curious] सोच कर, जवाब कमेंट में लिखो।
[excited] सही जवाब, अगली रील में, फ़ॉलो करो, डेली रिडल्स ट्वेल्व।
```

## On-screen chips (Roman capitals, 2-4 words)
| On word (line) | Chip |
|---|---|
| frame 0 | DADAJI KI TIJORI |
| frame 0 | TARAAZU: SIRF 100 KG |
| तीस रुपये (2) | RS 30 / KG |
| जवाब दे गया (3) | TARAAZU FAIL! |
| तोड़ नहीं (4) | TODNA MANA |
| घाट / नाव / बोरियाँ (4) | GHAT · NAAV · RET KI BORI (icons pop) |
| कैसे (5) | VAZAN KAISE? (slam) |
| ए/बी/सी/डी (6-7) | A) SIZE SE ANDAZA · B) 1 KONA × 4 · C) TOD KE TOLO · D) NAAV + PAANI KA NISHAN |
| कमेंट (8) | COMMENT KARO |
| अगली रील (9) | ANSWER NEXT REEL |
| फ़ॉलो (9) | FOLLOW @DAILY.RIDDLES.12 |

## Frame 0
Already moving: the big green-grey iron tijori (brass handle, dial lock) is mid-drop onto Shambhu's small platform scale. The scale
squashes, dust bursts and the needle is spinning wildly past the red "100 KG MAX" mark. Pappu is mid-jump back with his hands up.
**DADAJI KI TIJORI** and **TARAAZU: SIRF 100 KG** are in the upper third from frame 0, clear of faces. A slam and a boing at 0 s.

## Right answer (do NOT show or say it in Part 1)
**D: put the tijori on the boat, mark the waterline, take it off, fill the boat with sand bags until it sinks to the same mark,
then weigh the bags on the 100 kg scale a few at a time and add them up.**
- A floating boat sinks until it pushes aside water equal to its load's weight. Same mark means same load, so the bags weigh
  exactly what the tijori weighs.
- Each bag (or small batch) is under 100 kg, so the small scale works. Add the readings for the total, times 30 rupees for the price.
- Keep the people the same both times (Pappu stays on the ghat both times).

Why the wrong options are tempting:
- **A (size and guess):** feels scientific, but a safe is hollow inside, so size says nothing reliable about weight.
- **B (one corner × 4):** common mistake. A tilted box doesn't put a quarter of its weight on each corner, and the corner may still be
  over 100 kg.
- **C (break it):** careless. Breaking is not allowed, and the kabadi buys it whole.
