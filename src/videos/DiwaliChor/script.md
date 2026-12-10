# DiwaliChor: script (Part 1)

- **Status:** DONE. out/diwali_chor_final.mp4: 36.0 s, -14.0 LUFS, TP -1.8.
  - Voice: voice/diwali_chor.mp3 (eleven_v4, Rohit, 39.2 s, 274 credits). Cleaned: 33.9 s.
  - words.json: 105/105 words heard (the repair pass recovered 5). Snapshot in src/videos/DiwaliChor/words.json.
- **Reference:** refs/reel4.mp4 (from main: reel4.mp4; not committed). We take only the idea: one alibi is physically impossible.
- **Voice language:** Hindi (Devanagari for ElevenLabs). On-screen text is Roman capitals only.
- **Handle:** @daily.riddles.12
- **Length:** 105 words, 9 lines. Expected about 33-36 s after clean_voice, plus a 2 s tail.

## Reference study (5 lines)
1. **Idea:** 2 a.m. in a moving AC train coach. A woman's gold necklace is gone, both coach doors are locked from inside, and only 3
   people were awake. Each gives an alibi; the TT stops one and the necklace is in his pocket.
2. **Rules:**
   - The boy was on the side lower berth watching a movie with earphones.
   - The uncle was on the upper berth "couldn't sleep, watched the moon through the window all night".
   - The aunty "went to the toilet, came back to the commotion".
3. **Answer:** the uncle. In an AC 3-tier coach the upper berth is above the window, so he can't see out from there; his own alibi gives
   him away. The logic is sound. The reel's "most people pick the aunty: wrong" is an unverifiable claim.
4. **Hook:** "2 a.m., moving train, a woman screams", over a night train under a clock and the moon.
5. **Format:** 64 s (too long). It spends a stretch answering the previous case (a bank closed on 15 August). Suspects are numbered 1-3
   ("comment only the number"). Answer next day, Follow.

## Made our own
- **Setting:** an Indian family home on **Diwali night**: diyas, rangoli, string lights, crackers in a moonless sky.
- **The trick:** Diwali falls on **amavasya (new moon)**, so nobody could sit watching a full moon that night.
- **What's missing:** five silver Lakshmi-puja coins from the puja thali. The front door is locked from inside.
- **Suspects:**
  - **Bunty:** cousin, on the roof bursting crackers.
  - **Kamla Chachi:** in the kitchen making tea for everyone.
  - **Pramod Mama:** "sat on the balcony watching the full moonlight".
- **No train, no necklace, no TT. Our own names** (we avoid Gupta and Sharma). A-D options instead of 1-3.

## Script with part labels

| # | Part | Voice (Hindi) | Meaning | Picture |
|---|------|---------------|---------|---------|
| 1 | HOOK | [excited] दिवाली की रात, पूजा की थाली से, चाँदी के पाँच सिक्के गायब! | Diwali night: five silver coins gone from the puja thali! | Frame 0: a hand-drawn puja thali, coins vanishing one by one with a poof; diyas flicker; crackers burst in a dark, moonless sky. |
| 2 | BODY | [curious] घर का दरवाज़ा अंदर से बंद था, और सिर्फ़ तीन लोग जाग रहे थे। | The house door was locked from inside, and only three people were awake. | Door with a bolt slamming shut (padlock icon); three silhouettes pop in a row. |
| 3 | BODY | बंटी बोला, मैं छत पर, पटाखे जला रहा था। | Bunty: "I was on the roof bursting crackers." | Bunty on the roof lighting an anaar; sparks. |
| 4 | BODY | कमला चाची बोलीं, मैं रसोई में, सबके लिए चाय बना रही थी। | Kamla Chachi: "I was in the kitchen making tea for everyone." | Chachi at the stove, kettle steaming. |
| 5 | BODY | प्रमोद मामा बोले, मैं बालकनी में बैठा, पूरे चाँद की रोशनी देख रहा था। | Pramod Mama: "I sat on the balcony watching the full moonlight." | Mama on a balcony chair, his thought bubble shows a big full moon. (The real sky behind him is dark and moonless.) |
| 6 | RE-HOOK | [dramatically] तीनों में से एक, झूठ बोल रहा है, तो चोर कौन? | One of the three is lying. So who's the thief? | Slam "CHOR KAUN?"; three suspect cards on a string board. |
| 7 | FINAL BODY | ए, कमला चाची। बी, प्रमोद मामा। सी, बंटी। डी, कोई बाहर का चोर। | A: Kamla Chachi. B: Pramod Mama. C: Bunty. D: someone from outside. | A-D tiles pop on each letter. |
| 8 | CLIFFHANGER | [curious] हर बात ध्यान से सुनो, और जवाब कमेंट में लिखो। | Listen to every word carefully and write your answer in the comments. | Tiles wobble; comment bubble. |
| 9 | CLIFFHANGER | [excited] सही जवाब, अगली रील में, फ़ॉलो करो, डेली रिडल्स ट्वेल्व। | Right answer next reel; follow daily riddles twelve. | Locked "?" box, "ANSWER NEXT REEL", hand taps FOLLOW. |

## Clean text for ElevenLabs

```
[excited] दिवाली की रात, पूजा की थाली से, चाँदी के पाँच सिक्के गायब!
[curious] घर का दरवाज़ा अंदर से बंद था, और सिर्फ़ तीन लोग जाग रहे थे।
बंटी बोला, मैं छत पर, पटाखे जला रहा था।
कमला चाची बोलीं, मैं रसोई में, सबके लिए चाय बना रही थी।
प्रमोद मामा बोले, मैं बालकनी में बैठा, पूरे चाँद की रोशनी देख रहा था।
[dramatically] तीनों में से एक, झूठ बोल रहा है, तो चोर कौन?
ए, कमला चाची। बी, प्रमोद मामा। सी, बंटी। डी, कोई बाहर का चोर।
[curious] हर बात ध्यान से सुनो, और जवाब कमेंट में लिखो।
[excited] सही जवाब, अगली रील में, फ़ॉलो करो, डेली रिडल्स ट्वेल्व।
```

## On-screen chips (Roman capitals, 2-4 words)
DIWALI KI RAAT · 5 SIKKE GAAYAB! · DARWAZA ANDAR SE BAND · SIRF 3 JAAGE · BUNTY: CHHAT PE PATAKHE · CHACHI: RASOI MEIN CHAI ·
MAMA: POORA CHAAND · CHOR KAUN? (slam) · A) KAMLA CHACHI · B) PRAMOD MAMA · C) BUNTY · D) BAHAR KA CHOR · DHYAN SE SUNO ·
COMMENT KARO · ANSWER NEXT REEL · FOLLOW @DAILY.RIDDLES.12

## Frame 0
Already moving: a glowing puja thali with diyas, a Lakshmi-ji silhouette card (no deity face drawn) and coins. The coins are vanishing one by one
with a poof, and the last one is spinning in the air. Behind the window, crackers burst in a dark sky with stars and **no moon**.
"DIWALI KI RAAT" and "5 SIKKE GAAYAB!" are on screen from frame 0. Cracker boom + sparkle at 0 s.

## Right answer (do NOT show or say it in Part 1)
**B: Pramod Mama.**
- Diwali (Lakshmi puja) is celebrated on **Kartik amavasya**, the new-moon night. There is no moon in the sky at all, let alone a full moon.
- So Mama's alibi "watching the full moonlight on the balcony" is impossible. He lied, so he's the thief.
- The video plays fair: every outdoor shot shows a moonless sky full of crackers.

Why the wrong options are tempting:
- **A (Kamla Chachi):** the kitchen is next to the puja room, so she had the easiest access (the "obvious suspect" trap).
- **C (Bunty):** alone on the roof, and kids are the usual suspects; but bursting crackers on Diwali night is perfectly believable.
- **D (outsider):** careless. The door was locked from inside.
