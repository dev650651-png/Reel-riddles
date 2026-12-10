# CanteenRupee: script (Part 1)

- **Status:** DONE. out/canteen_rupee_final.mp4: 35.8 s, -14.1 LUFS, TP -1.8.
  - voice/canteen_rupee.mp3: eleven_v4, Rohit, 40.9 s, 285 credits. Cleaned: public/voice/canteen_rupee.wav, 33.8 s (17 pauses cut),
    -16.1 LUFS, so the video is 35.8 s with the 2 s tail.
  - words.json: 110/110 words (104 heard, 6 single words estimated). Snapshot in src/videos/CanteenRupee/words.json.
- **Reference:** refs/reel5.mp4 (from main: reel5.mp4; not committed). We take only the idea (the "missing money" bad-addition puzzle).
- **Voice language:** Hindi (Devanagari for ElevenLabs). On-screen text is Roman capitals only.
- **Handle:** @daily.riddles.12
- **Length:** 110 words, 8 lines. Expected about 36-38 s after clean_voice, plus a 2 s tail (check against the real voice).

## Reference study (5 lines)
1. **Idea:** the classic "missing rupee". Three friends at a highway dhaba pay a ₹30 bill (₹10 each). The owner remembers a discount
   (bill ₹25) and sends ₹5 back with the waiter boy, who keeps ₹2 and returns ₹1 to each.
2. **Rules:** each paid ₹9, so 9 × 3 = 27, + the boy's 2 = 29. "At the start there were 30, so where did ₹1 go?"
3. **Answer (not given in the reel; Part 2):** no rupee is missing. The sum is a trick: the ₹27 paid already includes the boy's ₹2
   (27 = 25 bill + 2 boy). Adding the 2 again is meaningless; the real check is 27 + 3 returned = 30. The reel's puzzle is correct as a
   trick question.
4. **Hook:** it opens with the punchline sum ("27 + 2 = 29, so where's ₹1?"), then "ruko, shuru se batata hoon" rewinds the story.
5. **Format:** 42 s. Open question, no A-D options, "answer in Part 2", Follow. Hindi on-screen text (Devanagari chips).

## Made our own
- **Setting:** a college canteen instead of a highway dhaba: steel plates, samosas, a chai urn, a notice board.
- **Characters:** three friends (Pappu, Golu, Bunty), canteen owner **Lallan Bhaiya**, and helper boy **Munna**.
- **Numbers:** bill ₹60 (₹20 each), a ₹10 discount, so the bill is ₹50. Munna returns ₹2 each (₹6) and keeps ₹4.
  Each paid ₹18, 3 × 18 = 54, + 4 = 58. "At the start there were 60. Where did ₹2 go?"
- **Our format:** A-D options, Roman-capital chips, our cartoon style. It keeps the reverse hook (open with the wrong sum).

## Script with part labels

| # | Part | Voice (Hindi) | Meaning | Picture |
|---|------|---------------|---------|---------|
| 1 | HOOK | [excited] अठावन रुपये मिले, पर दो रुपये कहाँ गए? | We found 58 rupees, but where did 2 rupees go? | Frame 0: notes and coins flying into a pile counting up "58"; a red "-2?" pops; the three friends lean in, shocked. |
| 2 | BODY | [curious] कॉलेज कैंटीन में, तीन दोस्तों का बिल, साठ रुपये, सबने बीस बीस दिए। | At the college canteen the three friends' bill was 60; each gave 20. | Rewind swirl; the canteen; a bill slip "RS 60"; three RS 20 notes slap down one by one. |
| 3 | BODY | फिर लल्लन भैया ने, दस की छूट दी, और मुन्ना के हाथ, दस रुपये लौटाए। | Then Lallan Bhaiya gave a 10-rupee discount and sent 10 rupees back with Munna. | Lallan Bhaiya at the counter, a lightbulb; bill crossed "60 → 50"; a RS 10 note handed to Munna. |
| 4 | BODY | मुन्ना ने हर दोस्त को, दो दो लौटाए, और चार अपनी जेब में रख लिए। | Munna gave each friend 2 back and kept 4 in his pocket. | Munna flicks RS 2 coins to each friend (clink ×3), then slips 4 into his pocket with a wink. |
| 5 | RE-HOOK | [dramatically] हर दोस्त ने दिए अठारह, तीन का चौवन, मुन्ना के चार, कुल अठावन, पर शुरू में तो साठ थे! | Each paid 18; three make 54; plus Munna's 4 is 58. But it was 60 at the start! | Math chips stack: 18 × 3 = 54, + 4 = 58; then "60?!" slams with a shake. |
| 6 | FINAL BODY | ए, मुन्ना की जेब में। बी, लल्लन भैया ने रखे। सी, कोई रुपया गायब नहीं, जोड़ ही गलत है। डी, रास्ते में गिर गए। | A: in Munna's pocket. B: Lallan Bhaiya kept them. C: no rupee is missing, the sum itself is wrong. D: they fell on the way. | A-D tiles pop on each letter. |
| 7 | CLIFFHANGER | [curious] सोच कर, जवाब कमेंट में लिखो। | Think, and write your answer in the comments. | Tiles wobble; comment bubble. |
| 8 | CLIFFHANGER | [excited] सही जवाब, अगली रील में, फ़ॉलो करो, डेली रिडल्स ट्वेल्व। | Right answer next reel; follow daily riddles twelve. | Locked "?" box, "ANSWER NEXT REEL", hand taps FOLLOW. |

## Clean text for ElevenLabs

```
[excited] अठावन रुपये मिले, पर दो रुपये कहाँ गए?
[curious] कॉलेज कैंटीन में, तीन दोस्तों का बिल, साठ रुपये, सबने बीस बीस दिए।
फिर लल्लन भैया ने, दस की छूट दी, और मुन्ना के हाथ, दस रुपये लौटाए।
मुन्ना ने हर दोस्त को, दो दो लौटाए, और चार अपनी जेब में रख लिए।
[dramatically] हर दोस्त ने दिए अठारह, तीन का चौवन, मुन्ना के चार, कुल अठावन, पर शुरू में तो साठ थे!
ए, मुन्ना की जेब में। बी, लल्लन भैया ने रखे। सी, कोई रुपया गायब नहीं, जोड़ ही गलत है। डी, रास्ते में गिर गए।
[curious] सोच कर, जवाब कमेंट में लिखो।
[excited] सही जवाब, अगली रील में, फ़ॉलो करो, डेली रिडल्स ट्वेल्व।
```

## On-screen chips (Roman capitals, 2-4 words)
58 MILE! · 2 KAHAN? · COLLEGE CANTEEN · BILL: RS 60 · 20 + 20 + 20 · CHHOOT: RS 10 · BILL AB 50 · 2 + 2 + 2 WAPAS · MUNNA KE 4 ·
18 × 3 = 54 · + 4 = 58 · SHURU MEIN 60?! (slam) · A) MUNNA KI JEB · B) LALLAN NE RAKHE · C) JODD HI GALAT · D) RASTE MEIN GIRE ·
COMMENT KARO · ANSWER NEXT REEL · FOLLOW @DAILY.RIDDLES.12

## Frame 0
Already moving: notes and coins are mid-flight into a pile on a canteen table, with a counter chip racing up to "58". A red "-2?" is
popping out, and the three friends (Pappu, Golu, Bunty) lean in with shocked faces. "58 MILE!" and "2 KAHAN?" are on screen from frame 0.

## Right answer (do NOT show or say it in Part 1)
**C: no rupee is missing; the sum itself is wrong.**
- What the friends paid in the end: 3 × 18 = **54**. That 54 went: **50** to Lallan Bhaiya (the bill) + **4** to Munna. So 54 = 50 + 4.
- Adding Munna's 4 to 54 counts the same 4 rupees twice. It's meaningless, and so is the 58.
- The real check: 54 (kept by the canteen and Munna) + 6 (returned to the friends) = **60**. Everything is there.

Why the wrong options are tempting:
- **A (Munna's pocket):** Munna did pocket money, but his 4 is already inside the 54.
- **B (Lallan kept them):** he kept exactly the bill (50); nothing extra.
- **D (fell on the way):** careless, nothing in the story says so.

## Note
Option C's wording names the trick ("जोड़ ही गलत है"). That's fine for this puzzle: the fun is proving it, and Part 2 explains it. If you want
it harder, change C to "सी, कोई रुपया गायब नहीं" ("no rupee is missing") only.
