# MohallaAnswer: script (Part 2 of MohallaCup)

- **Status:** DONE. out/mohalla_answer_final.mp4: 37.3 s, -14.1 LUFS, TP -1.7.
  - voice/mohalla_answer.mp3: eleven_v4, Rohit, 39.7 s, 590 credits. Cleaned: public/voice/mohalla_answer.wav, 35.3 s, -16.2 LUFS,
    so the video is 37.3 s with the 2 s tail.
  - words.json: 108/108 words (106 heard; रन, दौड़ estimated). Snapshot in src/videos/MohallaAnswer/words.json.
- **Job:** reveal A, replay the throw hitting the spare helmet, state the law (5 penalty runs), do the sum 3 + 5 = 8, explain why the
  4th run doesn't count, and show what the umpire's shoulder tap means. Same cricket ground set.
- **Length:** 108 words, 10 lines. Expected about 35-37 s after clean_voice, plus a 2 s tail.

## Script with part labels

| # | Part | Voice (Hindi) | Meaning | Picture |
|---|------|---------------|---------|---------|
| 1 | HOOK | [excited] आठ रन का राज़, ज़मीन पर पड़ा हेलमेट! सही जवाब, ए! | The secret of the 8 runs: a helmet lying on the ground! Answer A! | Frame 0: tile A slams down glowing, B-D crossed; the helmet spins in a spotlight with a "5" badge. |
| 2 | BODY | [curious] कीपर ने अपना दूसरा हेलमेट, पीछे घास पर रखा था। | The keeper had put his spare helmet on the grass behind him. | Rewind wipe; the keeper drops the spare helmet on the grass; a circle highlights it. |
| 3 | BODY | और फ़ील्डर का थ्रो, सीधा उसी हेलमेट से जा टकराया। | And the fielder's throw smashed straight into that helmet. | Slow-motion replay: the ball with a trail, CLANG on the helmet, yellow flash, the helmet spins. |
| 4 | BODY | क्रिकेट का नियम है, गेंद ज़मीन पर रखे हेलमेट से लगे, तो बल्लेबाज़ी टीम को, पाँच रन मुफ़्त! | Cricket law: if the ball hits a helmet lying on the ground, the batting side gets five free runs! | A rule-book card pops: "HELMET PAR LAGI = +5"; Sharma Sir nods. |
| 5 | RE-HOOK | [dramatically] पर रुको, तो कुल आठ कैसे बने? | But wait, how did it total eight? | Slam "KUL 8 KAISE?" with a shake. |
| 6 | FINAL BODY | तीन रन दौड़ के, और पाँच पेनल्टी, यानी आठ! | Three runs run plus five penalty: eight! | Scoreboard math: 3 + 5 = 8; the tin board flips; confetti. |
| 7 | FINAL BODY | चौथा रन नहीं गिना, क्योंकि दोनों, एक दूसरे को पार नहीं कर पाए थे। | The fourth run didn't count because they hadn't crossed each other. | Freeze frame mid-pitch: the two batters with a gap and a red "NOT CROSSED" line between them. |
| 8 | FINAL BODY | [excited] और कंधा थपथपाना, यही है, पेनल्टी रन का इशारा! | And tapping the shoulder is the signal for penalty runs! | Sharma Sir repeats the tap; a label points to it: "PENALTY KA ISHARA". |
| 9 | CLIFFHANGER | [curious] अगली रील में, नई पहेली, सही बताया था? कमेंट करो। | New riddle next reel. Did you get it right? Comment. | Mystery box; comment bubble. |
| 10 | CLIFFHANGER | [excited] और ऐसी पहेलियों के लिए, फ़ॉलो करो, डेली रिडल्स ट्वेल्व। | For more riddles like this, follow daily riddles twelve. | Handle chip; hand taps FOLLOW; Pappu waves with his bat. |

## Clean text for ElevenLabs

```
[excited] आठ रन का राज़, ज़मीन पर पड़ा हेलमेट! सही जवाब, ए!
[curious] कीपर ने अपना दूसरा हेलमेट, पीछे घास पर रखा था।
और फ़ील्डर का थ्रो, सीधा उसी हेलमेट से जा टकराया।
क्रिकेट का नियम है, गेंद ज़मीन पर रखे हेलमेट से लगे, तो बल्लेबाज़ी टीम को, पाँच रन मुफ़्त!
[dramatically] पर रुको, तो कुल आठ कैसे बने?
तीन रन दौड़ के, और पाँच पेनल्टी, यानी आठ!
चौथा रन नहीं गिना, क्योंकि दोनों, एक दूसरे को पार नहीं कर पाए थे।
[excited] और कंधा थपथपाना, यही है, पेनल्टी रन का इशारा!
[curious] अगली रील में, नई पहेली, सही बताया था? कमेंट करो।
[excited] और ऐसी पहेलियों के लिए, फ़ॉलो करो, डेली रिडल्स ट्वेल्व।
```

## On-screen chips (Roman capitals, 2-4 words)
JAWAB: A! · ZAMEEN PAR HELMET · SPARE HELMET · CLANG! · HELMET = +5 RUN · KUL 8 KAISE? (slam) · 3 + 5 = 8 · 4TH RUN NAHI ·
CROSS NAHI KIYA · PENALTY KA ISHARA · NAYI PAHELI NEXT · SAHI THA? COMMENT KARO · FOLLOW @DAILY.RIDDLES.12

## Frame 0
Already moving: the A-D tiles from Part 1 are on screen. A is mid-slam with a green glow and red crosses strike through B, C and D.
Below them the spare helmet is spinning on the grass in a spotlight with a gold "+5" badge popping out, and Pappu is mid-jump with his
bat raised. "JAWAB: A!" and "ZAMEEN PAR HELMET" are in the upper third from frame 0, clear of faces.

## Logic check
- MCC Law 28.3: if the ball strikes a fielding side's protective helmet placed on the ground, the ball is dead and 5 penalty runs go to
  the batting side.
- Runs scored = completed runs (3) + the run in progress only if the batters had already crossed (they had not) + 5 penalty = 8.
- The umpire signals penalty runs to the batting side by repeatedly tapping one shoulder with the opposite hand.
- Option B (a fielder's cap) gives nothing, which is why the helmet being on the ground is the key.
