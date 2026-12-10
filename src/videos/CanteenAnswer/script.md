# CanteenAnswer: script (Part 2 of CanteenRupee)

- **Status:** DONE. out/canteen_answer_final.mp4: 33.4 s, -14.0 LUFS, TP -1.8.
  - Voice: voice/canteen_answer.mp3 (eleven_v4, Rohit, 35.4 s, 265 credits). Cleaned: 31.4 s.
  - words.json: 97/97 words. Whisper's full pass + repair mis-aligned 13.8-22.6 s (times going backwards). That window was
    re-transcribed on its own and patched by hand (marked heard="window-retranscribe"). Snapshot in src/videos/CanteenAnswer/words.json.
- **Job:** reveal C (nothing is missing; the sum was wrong), show where the 54 went (50 bill + 4 Munna), and rebuild 60 the right way
  (54 + 6 returned). Same canteen set.
- **Length:** 97 words, 9 lines. Expected about 32-35 s after clean_voice, plus a 2 s tail.

## Script with part labels

| # | Part | Voice (Hindi) | Meaning | Picture |
|---|------|---------------|---------|---------|
| 1 | HOOK | [excited] कोई रुपया गायब नहीं हुआ! सही जवाब, सी, जोड़ ही गलत था! | No rupee went missing! Answer C: the sum itself was wrong! | Frame 0: tile C slams down glowing, A/B/D crossed; the "58" chip from Part 1 cracks and falls apart. |
| 2 | BODY | [curious] दोस्तों ने आख़िर में, कुल चौवन रुपये दिए। | In the end the friends paid 54 rupees in total. | Three stacks of 18 slide together into one "54" pile on the table. |
| 3 | BODY | इन चौवन में से, पचास गए लल्लन भैया के गल्ले में, और चार मुन्ना की जेब में। | Of those 54, 50 went into Lallan Bhaiya's cash box and 4 into Munna's pocket. | The 54 pile splits: 50 flies to the counter's cash box, 4 into Munna's pocket. |
| 4 | BODY | [dramatically] यानी मुन्ना के चार, चौवन के अंदर ही हैं! | So Munna's 4 are already inside the 54! | Big bracket: "54 = 50 + 4", with the 4 glowing inside it. |
| 5 | RE-HOOK | पर रुको, तो साठ का हिसाब कैसे मिलेगा? | But wait, how does the 60 add up then? | Slam "60 KAHAN SE?" with a shake. |
| 6 | FINAL BODY | चौवन में जोड़ो, दोस्तों को वापस मिले छह रुपये, और बन गए पूरे साठ! | Add the 6 rupees the friends got back to the 54, and you get the full 60! | The friends' three 2-coins hop onto the pile; the counter rolls 54 → 60; green tick. |
| 7 | FINAL BODY | [excited] चौवन में चार दोबारा जोड़ना, बस यही थी चाल! | Adding the 4 to the 54 again: that was the trick! | "54 + 4" crossed out in red, "54 + 6" ticked in green. |
| 8 | CLIFFHANGER | [curious] अगली रील में, नई पहेली, सही बताया था? कमेंट करो। | New riddle next reel. Did you get it right? Comment. | Mystery box; comment bubble. |
| 9 | CLIFFHANGER | [excited] और ऐसी पहेलियों के लिए, फ़ॉलो करो, डेली रिडल्स ट्वेल्व। | For more riddles like this, follow daily riddles twelve. | Handle chip; hand taps FOLLOW; Pappu waves. |

## Clean text for ElevenLabs

```
[excited] कोई रुपया गायब नहीं हुआ! सही जवाब, सी, जोड़ ही गलत था!
[curious] दोस्तों ने आख़िर में, कुल चौवन रुपये दिए।
इन चौवन में से, पचास गए लल्लन भैया के गल्ले में, और चार मुन्ना की जेब में।
[dramatically] यानी मुन्ना के चार, चौवन के अंदर ही हैं!
पर रुको, तो साठ का हिसाब कैसे मिलेगा?
चौवन में जोड़ो, दोस्तों को वापस मिले छह रुपये, और बन गए पूरे साठ!
[excited] चौवन में चार दोबारा जोड़ना, बस यही थी चाल!
[curious] अगली रील में, नई पहेली, सही बताया था? कमेंट करो।
[excited] और ऐसी पहेलियों के लिए, फ़ॉलो करो, डेली रिडल्स ट्वेल्व।
```

## On-screen chips (Roman capitals, 2-4 words)
JAWAB: C! · KUCH GAAYAB NAHI · KUL DIYE: 54 · 50 GALLE MEIN · 4 MUNNA KI JEB · 54 = 50 + 4 · 60 KAHAN SE? (slam) · 54 + 6 = 60 ✓ ·
54 + 4 ✗ (CHAAL!) · NAYI PAHELI NEXT · SAHI THA? COMMENT KARO · FOLLOW @DAILY.RIDDLES.12 (✓/✗ drawn as SVG, not text)

## Frame 0
Already moving: the A-D tiles from Part 1 are on screen. C is mid-slam with a green glow and red crosses strike through A, B and D. Below them,
the "58" chip is cracking into pieces over the canteen table, with the friends gasping. "JAWAB: C!" and "KUCH GAAYAB NAHI" are on screen
from frame 0.

## Logic check
- Friends' final payment: 3 × 18 = 54. Where it is: 50 (bill, cash box) + 4 (Munna) = 54. ✓
- All the money: 54 (paid and kept) + 6 (returned to the friends) = 60. ✓
- The Part 1 "54 + 4 = 58" adds Munna's 4 twice, so the 58 means nothing.
