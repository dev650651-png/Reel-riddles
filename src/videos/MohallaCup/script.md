# MohallaCup: script (Part 1)

- **Status:** DONE. out/mohalla_cup_final.mp4: 37.8 s, -14.0 LUFS, TP -1.5.
  - voice/mohalla_cup.mp3: eleven_v4, Rohit, 40.7 s, 560 credits. Cleaned: public/voice/mohalla_cup.wav, 35.8 s, -16.2 LUFS,
    so the video is 37.8 s with the 2 s tail.
  - words.json: 109/109 words (first pass 89; the repair pass recovered 15; 5 single words estimated).
    Snapshot in src/videos/MohallaCup/words.json.
- **Reference:** refs/reel3.mp4 (from main: reel3.mp4; not committed). We take only the idea and the cricket law.
- **Voice language:** Hindi (Devanagari for ElevenLabs). On-screen text is Roman capitals only.
- **Handle:** @daily.riddles.12
- **Length:** 109 words, 9 lines. Expected about 35-37 s after clean_voice, plus a 2 s tail.

## Reference study (5 lines)
1. **Idea:** a final, last ball, 7 needed. The batter hits, but the ball doesn't reach the boundary. They run 2, turn for the 3rd, and the
   ball goes dead; the fielders celebrate. Then the umpire taps his shoulder and the score jumps +5 to 7.
2. **Rules:** a 100% legal ball: no no-ball, no wide, no boundary, no overthrow.
3. **Answer:** the ball hit the fielding side's helmet lying on the ground: 5 penalty runs to the batting side (MCC Law 28.3; the signal
   is tapping a shoulder with the opposite hand). 2 completed runs + 5 = 7. The 3rd run is not counted (not crossed at impact).
   The logic is correct. One thing is unclear: the frames show both "HELMET PAR LAGI" and "CAP PAR LAGI"; only a helmet on the
   ground gives penalty runs, a cap never does.
4. **Hook:** "India vs Pakistan final, last ball, 7 needed", with real teams, flags and a real star player. It claims "99% hardcore fans
   fail", which can't be checked.
5. **Format:** 73 s (far too long). Open question, no A-D options, "watch again", first right answer gets pinned, Follow + Subscribe.

## Made our own
- **Setting:** the Mohalla Cup final on a dusty colony ground: neem tree, a tin scoreboard with flip numbers, a tea stall, kids on a wall.
- **Characters:**
  - **Pappu** (batting, our lead).
  - **Golu Bhaiya** (non-striker).
  - **Sharma Sir**, the PT teacher umpiring: white cap, whistle, track suit (Kaka's body with new colours, or a new kind).
  - A rival keeper whose spare helmet lies on the ground behind him.
- **Numbers:** 8 needed off the last ball; they run 3, then +5 penalty = 8.
- **No real teams, players, flags or brands.** A-D options instead of an open question.

## Script with part labels

| # | Part | Voice (Hindi) | Meaning | Picture |
|---|------|---------------|---------|---------|
| 1 | HOOK | [excited] आख़िरी गेंद, जीत के लिए आठ रन! | Last ball, 8 runs to win! | Frame 0: bowler mid-delivery, ball already in the air; tin scoreboard flips to "8 / 1 BALL"; Pappu crouched, bat raised. |
| 2 | BODY | [curious] मोहल्ला कप फ़ाइनल, अंपायर हैं, पीटी वाले शर्मा सर। | Mohalla Cup final; the umpire is Sharma Sir, the PT teacher. | Trophy glints on a table; Sharma Sir blows his whistle and adjusts his cap. |
| 3 | BODY | पप्पू ने शॉट मारा, और दोनों ने दौड़ कर, तीन रन लिए। | Pappu hit the ball, and they ran three. | Crack of the bat; ball rolls (stops short of the rope); 1, 2, 3 counter as they run. |
| 4 | BODY | चौथे रन के लिए मुड़े ही थे, कि थ्रो, कीपर के पीछे जा लगा। | They had just turned for the fourth when the throw hit something behind the keeper. | They turn; the fielder's throw zips past the keeper; a THUD behind him (the helmet is not shown yet, only a dust puff). |
| 5 | BODY | पर शर्मा सर ने, कंधा थपथपाया, और स्कोर में, सीधे आठ! | But Sharma Sir tapped his shoulder, and the score went straight to 8! | Sir taps his shoulder; scoreboard flips 3 to 8; the rivals freeze mid-celebration. |
| 6 | RE-HOOK | [dramatically] ना नो बॉल, ना वाइड, ना चौका, तो आठ रन कैसे? | No no-ball, no wide, no four: so how 8 runs? | Three crossed-out chips slam one by one, then "8 RUN KAISE?". |
| 7 | FINAL BODY | ए, गेंद ज़मीन पर रखे, हेलमेट से लगी। बी, गेंद फ़ील्डर की टोपी से लगी। सी, ओवरथ्रो के चार रन मिले। डी, सर ने गलती से, छक्का दे दिया। | A: the ball hit a helmet lying on the ground. B: it hit a fielder's cap. C: four overthrow runs. D: Sir gave a six by mistake. | A-D tiles pop on each letter; Pappu's eyes follow. |
| 8 | CLIFFHANGER | [curious] सोच कर, जवाब कमेंट में लिखो। | Think, and write your answer in the comments. | Tiles wobble; comment bubble. |
| 9 | CLIFFHANGER | [excited] सही जवाब, अगली रील में, फ़ॉलो करो, डेली रिडल्स ट्वेल्व। | Right answer next reel; follow daily riddles twelve. | Locked "?" box, "ANSWER NEXT REEL", hand taps FOLLOW. |

## Clean text for ElevenLabs

```
[excited] आख़िरी गेंद, जीत के लिए आठ रन!
[curious] मोहल्ला कप फ़ाइनल, अंपायर हैं, पीटी वाले शर्मा सर।
पप्पू ने शॉट मारा, और दोनों ने दौड़ कर, तीन रन लिए।
चौथे रन के लिए मुड़े ही थे, कि थ्रो, कीपर के पीछे जा लगा।
पर शर्मा सर ने, कंधा थपथपाया, और स्कोर में, सीधे आठ!
[dramatically] ना नो बॉल, ना वाइड, ना चौका, तो आठ रन कैसे?
ए, गेंद ज़मीन पर रखे, हेलमेट से लगी। बी, गेंद फ़ील्डर की टोपी से लगी। सी, ओवरथ्रो के चार रन मिले। डी, सर ने गलती से, छक्का दे दिया।
[curious] सोच कर, जवाब कमेंट में लिखो।
[excited] सही जवाब, अगली रील में, फ़ॉलो करो, डेली रिडल्स ट्वेल्व।
```

## On-screen chips (Roman capitals, 2-4 words)
| On word (line) | Chip |
|---|---|
| frame 0 | 1 BALL, 8 RUN |
| frame 0 | MOHALLA CUP FINAL |
| शर्मा सर (2) | UMPIRE: SHARMA SIR |
| तीन रन (3) | 1 · 2 · 3 RUN! |
| चौथे / लगा (4) | THROW... THUD! |
| कंधा (5) | KANDHA TAP? |
| आठ (5) | SCORE: 8! |
| ना नो बॉल / वाइड / चौका (6) | NO-BALL ✗ · WIDE ✗ · CHAUKA ✗ |
| कैसे (6) | 8 RUN KAISE? (slam) |
| ए/बी/सी/डी (7) | A) ZAMEEN WALA HELMET · B) FIELDER KI TOPI · C) OVERTHROW KE 4 · D) GALTI SE CHHAKKA |
| कमेंट (8) | COMMENT KARO |
| अगली रील (9) | ANSWER NEXT REEL |
| फ़ॉलो (9) | FOLLOW @DAILY.RIDDLES.12 |

The ✗ mark needs checking in our Poppins subset; if it's missing, draw the cross as SVG.

## Frame 0
Already moving: the rival bowler is mid-delivery, arm over the top, with the ball already in the air towards Pappu. Pappu is crouched in
his stance, bat lifted, and behind the stumps the keeper is crouched with a spare helmet lying on the grass behind him (shown small,
not highlighted). The tin scoreboard is flipping to "8 / 1 BALL". "1 BALL, 8 RUN" and "MOHALLA CUP FINAL" are in the upper third
from frame 0, clear of faces. Crowd cheer (sparkle) + whoosh at 0 s.

## Right answer (do NOT show or say it in Part 1)
**A: the throw hit the keeper's spare helmet lying on the ground behind him.**
- Cricket law (MCC Law 28.3): if the ball hits a fielding side's protective helmet that is lying on the field, the ball is dead and the
  batting side gets **5 penalty runs**, plus the runs already completed. The umpire signals penalty runs by tapping a shoulder with the
  opposite hand. That's exactly what Sharma Sir did.
- Runs: 3 completed + 5 penalty = **8**. The 4th run doesn't count: they had only just turned and had not crossed when the ball hit
  the helmet.

Why the wrong options are tempting:
- **B (fielder's cap):** a common mix-up, which even the reference blurs. Only a helmet on the ground gives 5; a cap or a fielder's
  body gives nothing.
- **C (overthrow 4):** 3 + 4 = 7, not 8. And the voice says no four went to the boundary.
- **D (a six by mistake):** careless. The ball never left the ground.
