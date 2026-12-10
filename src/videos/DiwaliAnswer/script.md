# DiwaliAnswer: script (Part 2 of DiwaliChor)

- **Status:** DONE. out/diwali_answer_final.mp4: 35.7 s, -14.1 LUFS, TP -1.9.
  - Voice: voice/diwali_answer.mp3 (eleven_v4, Rohit, 38.1 s, 285 credits). Cleaned: 33.7 s.
  - words.json: 100/100 words (99 heard, 1 estimated). Snapshot in src/videos/DiwaliAnswer/words.json.
- **Job:** reveal B (Pramod Mama), explain amavasya (no moon on Diwali), clear Bunty and Chachi, show the coins found in Mama's kurta pocket.
- **Length:** 100 words, 10 lines. Expected about 32-35 s after clean_voice, plus a 2 s tail.

## Script with part labels

| # | Part | Voice (Hindi) | Meaning | Picture |
|---|------|---------------|---------|---------|
| 1 | HOOK | [excited] चोर निकले, प्रमोद मामा! सही जवाब, बी! | The thief: Pramod Mama! Answer B! | Frame 0: Mama's suspect card gets a red CHOR stamp; tile B glows, A/C/D crossed. |
| 2 | BODY | [curious] मामा बोले थे, बालकनी में बैठ कर, पूरे चाँद की रोशनी देखी। | Mama said he sat on the balcony watching full moonlight. | Replay of the balcony with his full-moon thought bubble. |
| 3 | BODY | पर दिवाली, हमेशा अमावस्या की रात को आती है। | But Diwali always falls on the amavasya night. | A calendar page: "KARTIK AMAVASYA = DIWALI"; moon-phase strip ending in a dark new moon. |
| 4 | BODY | [dramatically] और अमावस्या को, आसमान में चाँद, होता ही नहीं! | And on amavasya there's no moon in the sky at all! | The bubble's moon pops like a balloon; camera tilts up to the real, moonless sky full of crackers. |
| 5 | RE-HOOK | पर रुको, बाकी दोनों का क्या? | But wait, what about the other two? | Slam "BAAKI DO?"; Bunty and Chachi cards wobble. |
| 6 | FINAL BODY | बंटी के पटाखे, और चाची की चाय, दोनों बातें, दिवाली की रात में, बिल्कुल सही बैठती हैं। | Bunty's crackers and Chachi's tea both fit Diwali night perfectly. | Green ticks on Bunty (anaar sparks) and Chachi (steaming kettle). |
| 7 | FINAL BODY | और मामा के कुर्ते की जेब से, पाँचों सिक्के निकले! | And all five coins came out of Mama's kurta pocket! | Mama's pocket bulges; five silver coins pop out one by one with clinks; Mama sweats. |
| 8 | FINAL BODY | [excited] तो याद रखो, दिवाली पर, चाँद नहीं, दीये चमकते हैं! | So remember: on Diwali it's not the moon, it's the diyas that shine! | A row of diyas lights up one by one across the screen. |
| 9 | CLIFFHANGER | [curious] अगली रील में, नई पहेली, सही बताया था? कमेंट करो। | New riddle next reel. Did you get it right? Comment. | Mystery box; comment bubble. |
| 10 | CLIFFHANGER | [excited] और ऐसी पहेलियों के लिए, फ़ॉलो करो, डेली रिडल्स ट्वेल्व। | For more riddles like this, follow daily riddles twelve. | Handle chip; hand taps FOLLOW; Bunty waves. |

## Clean text for ElevenLabs

```
[excited] चोर निकले, प्रमोद मामा! सही जवाब, बी!
[curious] मामा बोले थे, बालकनी में बैठ कर, पूरे चाँद की रोशनी देखी।
पर दिवाली, हमेशा अमावस्या की रात को आती है।
[dramatically] और अमावस्या को, आसमान में चाँद, होता ही नहीं!
पर रुको, बाकी दोनों का क्या?
बंटी के पटाखे, और चाची की चाय, दोनों बातें, दिवाली की रात में, बिल्कुल सही बैठती हैं।
और मामा के कुर्ते की जेब से, पाँचों सिक्के निकले!
[excited] तो याद रखो, दिवाली पर, चाँद नहीं, दीये चमकते हैं!
[curious] अगली रील में, नई पहेली, सही बताया था? कमेंट करो।
[excited] और ऐसी पहेलियों के लिए, फ़ॉलो करो, डेली रिडल्स ट्वेल्व।
```

## On-screen chips (Roman capitals, 2-4 words)
JAWAB: B! · CHOR: PRAMOD MAMA · "POORA CHAAND?" · DIWALI = AMAVASYA · CHAAND HI NAHI! · BAAKI DO? (slam) · BUNTY ✓ · CHACHI ✓ ·
5 SIKKE MILE! · CHAAND NAHI, DIYE! · NAYI PAHELI NEXT · SAHI THA? COMMENT KARO · FOLLOW @DAILY.RIDDLES.12
(✓ marks drawn as SVG ticks, not text.)

## Frame 0
Already moving: the detective board from Part 1, with a red "CHOR" stamp mid-slam onto Mama's card (dust, shake). The A-D tiles are on top,
with B glowing and red crosses striking through A, C and D. "JAWAB: B!" and "CHOR: PRAMOD MAMA" are on screen from frame 0.

## Logic check
- Diwali (Lakshmi puja) is on Kartik amavasya, the new-moon night, so the moon is not visible.
- Mama's alibi needs a full moon, so it's false. Bunty's crackers and Chachi's tea are both normal on Diwali night.
- Confirmation: the coins are found on Mama.
