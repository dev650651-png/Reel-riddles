# TijoriAnswer: script (Part 2 of TijoriWeight)

- **Status:** DONE. out/tijori_answer_final.mp4: 39.2 s, -14.1 LUFS, TP -1.7.
  - voice/tijori_answer.mp3: eleven_v4, Rohit, 42.5 s, 602 credits. Cleaned: public/voice/tijori_answer.wav, 37.1 s, -16.2 LUFS,
    so the video is 39.1 s with the 2 s tail (close to the 40 s limit).
  - words.json: 109/109 words (104 heard; 5 single words estimated). Snapshot in src/videos/TijoriAnswer/words.json.
- **Job:** reveal D and show the boat trick step by step on the same ghat set (Boat `sink` and `mark`), explain why it works,
  give the total and the price, tease the next riddle.
- **Numbers:** 8 sand bags × 80 kg = 640 kg (each bag is under the 100 kg scale limit). 640 × RS 30 = RS 19,200.
- **Length:** 109 words, 9 lines. Expected about 35-37 s after clean_voice, plus a 2 s tail.

## Script with part labels

| # | Part | Voice (Hindi) | Meaning | Picture |
|---|------|---------------|---------|---------|
| 1 | HOOK | [excited] बिना बड़े तराज़ू के, तिजोरी तोल दी! सही जवाब, डी, नाव वाला तरीका! | Weighed the safe without a big scale! Answer D, the boat way! | Frame 0: tile D slams down glowing, A-C crossed; Pappu mid-jump on the ghat steps with the boat behind. |
| 2 | BODY | [curious] पप्पू ने तिजोरी, नाव पर रखी, और नाव, पानी में इतनी डूबी। | Pappu put the safe on the boat, and the boat sank this much into the water. | The tijori lands in the boat (squash, splash); the hull sinks with a wobble; a down-arrow shows the depth. |
| 3 | BODY | लाल चॉक से, पानी का निशान लगाया। | He marked the waterline with red chalk. | Close-up: Pappu's hand draws a red dashed line on the hull, chalk squeak (tick). |
| 4 | BODY | फिर तिजोरी उतारी, और रेत की बोरियाँ चढ़ाईं, जब तक नाव, ठीक उसी निशान तक न डूबी। | Then he took the safe off and loaded sand bags until the boat sank exactly to the same mark. | Safe lifted off, the boat rises; bags drop in one by one (thud each); the boat sinks step by step and the line meets the water, ding. |
| 5 | RE-HOOK | [dramatically] पर रुको, बोरियों का वज़न, तिजोरी के बराबर कैसे? | But wait: how is the bags' weight equal to the safe's? | Slam "BARABAR KAISE?" with a shake; Shambhu raises an eyebrow. |
| 6 | FINAL BODY | नाव उतनी ही डूबती है, जितना भारी सामान, निशान एक, तो वज़न एक! | A boat sinks exactly as much as its load weighs: same mark, same weight! | Split: boat with safe and boat with bags side by side, both lines level; "=" pops between. |
| 7 | FINAL BODY | [excited] आठ बोरियाँ, हर एक अस्सी किलो, यानी छह सौ चालीस किलो, और दाम, उन्नीस हज़ार दो सौ रुपये! | 8 bags of 80 kg each = 640 kg, and the price is RS 19,200! | Each bag on the 100 kg scale (needle at 80); counter 80, 160 … 640; Shambhu pays RS 19,200; notes fly; confetti. |
| 8 | CLIFFHANGER | [curious] अगली रील में, नई पहेली, सही बताया था? कमेंट करो। | New riddle next reel. Did you get it right? Comment. | Mystery box; comment bubble. |
| 9 | CLIFFHANGER | [excited] और ऐसी पहेलियों के लिए, फ़ॉलो करो, डेली रिडल्स ट्वेल्व। | For more riddles like this, follow daily riddles twelve. | Handle chip; hand taps FOLLOW; Pappu waves. |

## Clean text for ElevenLabs

```
[excited] बिना बड़े तराज़ू के, तिजोरी तोल दी! सही जवाब, डी, नाव वाला तरीका!
[curious] पप्पू ने तिजोरी, नाव पर रखी, और नाव, पानी में इतनी डूबी।
लाल चॉक से, पानी का निशान लगाया।
फिर तिजोरी उतारी, और रेत की बोरियाँ चढ़ाईं, जब तक नाव, ठीक उसी निशान तक न डूबी।
[dramatically] पर रुको, बोरियों का वज़न, तिजोरी के बराबर कैसे?
नाव उतनी ही डूबती है, जितना भारी सामान, निशान एक, तो वज़न एक!
[excited] आठ बोरियाँ, हर एक अस्सी किलो, यानी छह सौ चालीस किलो, और दाम, उन्नीस हज़ार दो सौ रुपये!
[curious] अगली रील में, नई पहेली, सही बताया था? कमेंट करो।
[excited] और ऐसी पहेलियों के लिए, फ़ॉलो करो, डेली रिडल्स ट्वेल्व।
```

## On-screen chips (Roman capitals, 2-4 words)
JAWAB: D! · NAAV WALA TARIKA · NAAV DOOBI · LAL NISHAN · TIJORI UTAARI · BORIYAN CHADHAAO · WAHI NISHAN! ·
BARABAR KAISE? (slam) · NISHAN 1 = VAZAN 1 · 8 × 80 KG · = 640 KG · RS 19,200! · NAYI PAHELI NEXT · SAHI THA? COMMENT KARO ·
FOLLOW @DAILY.RIDDLES.12

## Frame 0
Already moving: the A-D tiles from Part 1 are on screen. D is mid-slam with a green glow and red crosses strike through A, B and C.
Pappu is mid-jump on the ghat steps; the boat bobs behind him with the red chalk line already on the hull (a preview of the answer).
"JAWAB: D!" and "NAAV WALA TARIKA" are in the upper third from frame 0, clear of every face.

## Logic check
- A floating boat sinks until the water it pushes aside weighs as much as the boat plus its load (Archimedes).
- Same waterline means same load, so the 8 bags weigh exactly what the tijori weighs.
- Each bag is 80 kg, under the 100 kg scale limit, so the small scale can weigh every bag. 8 × 80 = 640 kg; 640 × 30 = RS 19,200.
- Nobody stands in the boat either time (Pappu loads from the steps), so only the cargo changes.
