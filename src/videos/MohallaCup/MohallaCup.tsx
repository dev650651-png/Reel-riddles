// MohallaCup (Part 1). Every time comes from words.json (snapshot of public/words.json for this voice).
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadPoppins } from "../../lib/fonts";
import { Character, Dust, INK } from "../../lib/cartoon";
import { bounceHeight, clamp, keys, smooth } from "../../lib/physics";
import { Cam, Chip, Finish, FollowButton, shake, Tile } from "../../lib/ui";
import { makeMusicVol, makeW } from "../../lib/scene";
import { Ball, BAT_END, BOWL_END, CricketWorld, GY, Helmet, HELMET_X, TinBoard, Trophy } from "./CricketWorld";
import wordsData from "./words.json";

loadPoppins();

const WORDS = wordsData.words as { word: string; start: number; end: number }[];
const W = makeW(WORDS);
const FPS = 30;
export const MOHALLA_CUP_DURATION = Math.ceil((wordsData.duration + 2) * FPS);

const T = {
  aath1: W("आठ"), mohalla: W("मोहल्ला"), umpire: W("अंपायर"), sharma1: W("शर्मा"), pappu: W("पप्पू"), shot: W("शॉट"), mara: W("मारा"),
  teen: W("तीन"), chauthe: W("चौथे"), mude: W("मुड़े"), throw: W("थ्रो"), laga: W("लगा"), par1: W("पर"), kandha: W("कंधा"),
  thap: W("थपथपाया"), aath2: W("आठ", 2), na1: W("ना"), na2: W("ना", 2), na3: W("ना", 3), kaise: W("कैसे"),
  A: W("ए"), B: W("बी"), C: W("सी"), D: W("डी"), soch: W("सोच"), comment: W("कमेंट"), sahi: W("सही"), agli: W("अगली"),
  follow: W("फ़ॉलो"), karo: W("करो"),
};
const CUTS = [0, T.mohalla, T.pappu, T.chauthe, T.par1, T.na1, T.A, T.soch, T.sahi];
const camAt = (cx: number, cy: number, s: number): Cam => ({ x: cx - 540, y: cy - 960, s });
const RED = { top: "#E63946", bottom: "#F4F1E8" };
const SIR = { top: "#1D4E89", bottom: "#1D4E89", cap: "#FFFFFF" };
const PAPPU_X = BAT_END + 90; // striker stands beside the batting-end stumps
const GOLU_X = BOWL_END + 50;
const runStep = (t: number, s: number) => Math.abs(Math.sin(t * s)) * 16;

// three runs: start just after the shot, each 0.68 s; afterwards Golu (at the batting end) turns for a 4th
const runT = () => T.mara + 0.05;
const RUN_LEN = 0.68;
const runsDone = (t: number) => clamp(Math.floor((t - runT()) / RUN_LEN), 0, 3);
const runPos = (t: number, from: number, to: number) => {
  const u = (t - runT()) / RUN_LEN;
  if (u <= 0) return from;
  if (u >= 3) return to; // after 3 runs each batter is at the other end
  const leg = Math.floor(u);
  const f = u - leg;
  const a = leg % 2 === 0 ? from : to;
  const b = leg % 2 === 0 ? to : from;
  return a + (b - a) * smooth(f);
};

// ================================================================ scenes
const Hook: React.FC<{ t: number }> = ({ t }) => {
  // ball released just before frame 0: in flight at frame 0, pitches mid-way, reaches the bat at ~1.1 s
  const u = clamp((t + 0.45) / 1.35);
  const bx = 1380 - (1380 - (PAPPU_X + 60)) * u;
  const by = u < 0.55 ? (GY - 560) + (GY - 20 - (GY - 560)) * (u / 0.55) ** 2 : GY - 20 - Math.sin(((u - 0.55) / 0.45) * Math.PI * 0.5) * 260;
  return (
    <CricketWorld cam={camAt(keys(t, [[0, 760], [T.mohalla, 740]]), 700, keys(t, [[0, 0.64], [T.mohalla, 0.67]]))} t={t}>
      <Helmet x={HELMET_X} />
      <Character kind="shambhu" colors={RED} x={170} y={GY + 8} s={0.62} t={t} phase={3} pose={{ armF: 60, armB: 60, mouth: "flat", look: [1, 0] }} />
      <Character kind="pappu" x={PAPPU_X} y={GY + 8} s={0.75} t={t} pose={{ armF: 150, holdF: "bat", mouth: "flat", brows: -6, look: [1, 0.1] }} />
      <Character kind="golu" x={GOLU_X} y={GY + 8} s={0.7} t={t} phase={2} pose={{ armF: 20, holdF: "bat", mouth: "o", brows: 12, look: [-1, 0] }} />
      <Character kind="kid" x={1230} y={GY + 8} s={0.72} t={t} phase={4} pose={{ armF: keys(t, [[0, 175], [0.5, 60]]), armB: 40, mouth: "grin", look: [-1, 0] }} hop={t < 0.3 ? 30 * (1 - t / 0.3) : 0} />
      {u < 1 && <Ball x={bx} y={by} trail={[90, u < 0.55 ? -40 : 30]} />}
      {u > 0.55 && u < 0.75 && <Dust x={830} y={GY} dt={(u - 0.55) * 1.35} size={0.4} />}
    </CricketWorld>
  );
};

const Intro: React.FC<{ t: number }> = ({ t }) => {
  const walkIn = smooth((t - T.umpire + 0.3) / 0.6);
  return (
    <CricketWorld cam={camAt(keys(t - T.mohalla, [[0, 1080], [3.4, 1130]]), 760, 0.9)} t={t}>
      <TinBoard x={800} label="NEED" from="8" sub="1 BALL" />
      <Trophy x={1080} t={t} />
      <Character kind="kaka" colors={SIR} x={1700 - 360 * walkIn} y={GY + 8} s={0.9} t={t} pose={t > T.umpire ? { armF: 140, armB: 20, whistle: t < T.sharma1, mouth: t < T.sharma1 ? "o" : "smile", brows: 10, look: [-1, 0] } : { armF: 20, mouth: "smile", look: [-1, 0] }} hop={walkIn > 0 && walkIn < 1 ? runStep(t, 11) : 0} />
    </CricketWorld>
  );
};

const Shot: React.FC<{ t: number }> = ({ t }) => {
  const swing = smooth((t - T.shot + 0.05) / 0.15);
  const hit = t >= T.shot + 0.1;
  const bt = t - T.shot - 0.1;
  const px = runPos(t, PAPPU_X, GOLU_X - 60);
  const gx = runPos(t, GOLU_X - 60, PAPPU_X);
  const running = t > runT() && t < runT() + 3 * RUN_LEN;
  return (
    <CricketWorld cam={camAt(880, 700, 0.66)} t={t}>
      <Helmet x={HELMET_X} />
      <Character kind="shambhu" colors={RED} x={170} y={GY + 8} s={0.62} t={t} phase={3} pose={{ armF: 30, armB: 30, mouth: hit ? "o" : "flat", brows: hit ? 16 : 0, look: [1, -0.4] }} />
      <Character kind="pappu" x={px} y={GY + 8} s={0.75} t={t} pose={running ? { armF: 50 + Math.sin(t * 16) * 30, holdF: "bat", armB: 50 - Math.sin(t * 16) * 30, mouth: "grin", look: [1, 0] } : { armF: 150 - swing * 120, holdF: "bat", mouth: hit ? "grin" : "flat", look: [1, -0.2] }} hop={running ? runStep(t, 16) : 0} />
      <Character kind="golu" x={gx} y={GY + 8} s={0.7} t={t} phase={2} pose={running ? { armF: 50 + Math.sin(t * 16) * 30, holdF: "bat", mouth: "grin", look: [-1, 0] } : { armF: 30, holdF: "bat", mouth: "o", look: [-1, 0] }} hop={running ? runStep(t, 16) : 0} />
      {!hit && <Ball x={PAPPU_X + 120} y={GY - 200} />}
      {hit && bt < 1.2 && <Ball x={PAPPU_X + 120 + bt * 1500} y={GY - 200 - bt * 600 + 0.5 * 1400 * bt * bt} trail={[-120, 40]} />}
      {hit && bt < 0.4 && <text x={PAPPU_X + 200} y={GY - 330} fontFamily="Poppins" fontWeight={800} fontSize={90} fill="#FFE14D" stroke={INK} strokeWidth={9} paintOrder="stroke" transform={`rotate(-10 ${PAPPU_X + 200} ${GY - 330}) scale(${1 + bt})`}>THWACK!</text>}
    </CricketWorld>
  );
};

const Throw: React.FC<{ t: number }> = ({ t }) => {
  // Golu is at the batting end after 3 runs; turns for the 4th at मुड़े, the throw comes in from the right and hits the spare helmet
  const turn = t >= T.mude;
  const freezeAt = T.laga - 0.1;
  const gx = turn ? PAPPU_X + 140 * smooth((Math.min(t, freezeAt) - T.mude) / 1.6) : PAPPU_X;
  const throwT0 = T.laga - 0.75;
  const u = clamp((t - throwT0) / 0.65);
  const bx = 1500 - (1500 - HELMET_X) * u;
  const by = GY - 250 - Math.sin(u * Math.PI) * 120 + u * u * 200;
  const hitDt = t - (throwT0 + 0.65);
  const sh = shake(hitDt, 16);
  return (
    <CricketWorld cam={camAt(keys(t, [[T.chauthe, 560], [T.laga - 0.45, 520], [T.laga - 0.05, 220]]) + sh[0], keys(t, [[T.chauthe, 720], [T.laga - 0.05, 900]]) + sh[1], keys(t, [[T.chauthe, 0.78], [T.laga - 0.45, 0.78], [T.laga - 0.05, 1.15]]))} t={t} fg={false}>
      <Dust x={HELMET_X} y={GY - 10} dt={hitDt} size={0.6} />
      <Helmet x={HELMET_X} rot={hitDt > 0 ? Math.min(25, hitDt * 120) : 0} glow={hitDt > 0 ? Math.max(0, 1 - hitDt) : 0} />
      <Character kind="shambhu" colors={RED} x={190} y={GY + 8} s={0.62} t={t} phase={3} pose={hitDt > 0 ? { armF: 150, armB: 150, mouth: "grin", brows: 14, look: [-1, 0] } : { armF: 90, armB: 90, mouth: "o", brows: 10, look: [1, -0.3] }} hop={hitDt > 0.2 ? bounceHeight(hitDt - 0.2, 120, 0.3) : 0} />
      <Character kind="golu" x={gx} y={GY + 8} s={0.7} t={t} phase={2} pose={hitDt > 0 ? { armF: 20, holdF: "bat", mouth: "o", brows: 20, look: [-1, 0] } : { armF: 60, holdF: "bat", mouth: "grin", look: [1, 0] }} hop={turn && hitDt < 0 ? runStep(t, 14) : 0} />
      {u > 0 && u < 1 && <Ball x={bx} y={by} trail={[140, -20]} />}
      {hitDt >= 0 && hitDt < 1 && <Ball x={HELMET_X + 60 + hitDt * 90} y={GY - 20} />}
    </CricketWorld>
  );
};

const Signal: React.FC<{ t: number }> = ({ t }) => {
  const tapping = t >= T.kandha;
  const tap = tapping ? Math.abs(Math.sin((t - T.kandha) * 14)) * 12 : 0;
  const flip = clamp((t - T.aath2 + 0.15) / 0.3);
  return (
    <CricketWorld cam={camAt(1150, 680, 1.0)} t={t}>
      <TinBoard x={1420} label="SCORE" from="3" to="8" flip={flip} />
      <Character kind="kaka" colors={SIR} x={1020} y={GY + 8} s={0.95} t={t} pose={tapping ? { armF: -95 + tap, armB: 15, mouth: "flat", brows: -4, look: [0.3, 0] } : { armF: 20, armB: 20, mouth: "flat", look: [0, 0] }} />
    </CricketWorld>
  );
};

const ReHook: React.FC<{ t: number }> = ({ t }) => {
  const sh = shake(t - T.kaise, 24);
  return (
    <CricketWorld cam={camAt(760 + sh[0], 800 + sh[1], keys(t - T.na1, [[0, 0.85], [3.8, 0.9]]))} t={t} dim={0.35}>
      <Character kind="pappu" x={480} y={GY + 8} s={0.85} t={t} pose={{ armF: 165, holdB: "bat", armB: 20, mouth: "worried", brows: 18, sweat: true, look: [0.6, -0.6], tilt: Math.sin(t * 5) * 5 }} />
      <Character kind="golu" x={1040} y={GY + 8} s={0.8} t={t} phase={2} pose={{ armF: 70, armB: 70, holdF: "bat", mouth: "o", brows: 20, look: [-0.6, -0.6] }} />
    </CricketWorld>
  );
};

const Think: React.FC<{ t: number }> = ({ t }) => {
  const look: [number, number] = t < T.B ? [-0.6, -0.9] : t < T.C ? [0.6, -0.9] : t < T.D ? [-0.6, -0.7] : t < T.soch ? [0.6, -0.7] : [0, -0.3];
  const comment = t >= T.soch;
  const punch = comment ? smooth((t - T.soch) / 0.25) : 0;
  return (
    <CricketWorld cam={camAt(640, 700 + punch * 40, 0.95 + punch * 0.08)} t={t}>
      <Character kind="pappu" x={560} y={GY + 8} s={0.9} t={t} pose={comment ? { armF: 150, holdB: "bat", mouth: "smile", brows: 8, look: [0.5, -0.6] } : { armF: 150, holdB: "bat", mouth: "flat", look, brows: 6, tilt: look[0] * 6 }} />
    </CricketWorld>
  );
};

const Outro: React.FC<{ t: number }> = ({ t }) => {
  const wave = t > T.karo + 0.4;
  return (
    <CricketWorld cam={camAt(keys(t - T.sahi, [[0, 380], [6, 400]]), 640, 1.0)} t={t}>
      <Character kind="pappu" x={180} y={GY + 8} s={0.95} t={t} pose={wave ? { armF: 150 + Math.sin(t * 12) * 18, holdB: "bat", mouth: "grin", brows: 10 } : t < T.agli ? { armF: 120, holdB: "bat", mouth: "smile", look: [0.6, -0.8] } : { armF: 40, armB: 150, mouth: "grin", look: [0.4, -0.6], brows: 12 }} />
    </CricketWorld>
  );
};

// ================================================================ sound
type Sfx = [number, string, number];
const runEnds = [1, 2, 3].map((k) => runT() + k * RUN_LEN);
const SFX: Sfx[] = [
  [0, "whoosh", 0.22], [0.05, "sparkle", 0.12], [0.45, "thud", 0.12],
  [T.aath1, "pop", 0.2],
  ...CUTS.slice(1).map((c): Sfx => [c - 0.08, "whoosh", 0.2]),
  [T.mohalla, "pop", 0.2], [T.umpire, "whistle", 0.18], [T.sharma1, "pop", 0.2],
  [T.shot + 0.1, "slam", 0.18], [T.shot + 0.1, "click", 0.3],
  ...runEnds.map((r): Sfx => [r, "pop", 0.2]),
  [T.mude, "whoosh", 0.1],
  [T.laga - 0.75, "whoosh", 0.15], [T.laga - 0.1, "thud", 0.28], [T.laga, "pop", 0.22],
  [T.kandha, "tick", 0.25], [T.kandha + 0.22, "tick", 0.25], [T.kandha + 0.44, "tick", 0.25], [T.kandha, "pop", 0.2],
  [T.aath2 - 0.15, "click", 0.3], [T.aath2, "slam", 0.2], [T.aath2 + 0.1, "sparkle", 0.15],
  [T.na1, "buzzer", 0.1], [T.na2, "buzzer", 0.1], [T.na3, "buzzer", 0.1], [T.kaise, "slam", 0.28],
  [T.A, "pop", 0.22], [T.B, "pop", 0.22], [T.C, "pop", 0.22], [T.D, "pop", 0.22],
  [T.soch, "pop", 0.2], [T.comment, "pop", 0.22],
  [T.sahi, "pop", 0.2], [T.agli, "sparkle", 0.2],
  [T.follow, "pop", 0.22], [T.karo, "click", 0.3], [T.karo + 0.05, "ding", 0.15],
];
const musicVol = makeMusicVol(WORDS, FPS);

// ================================================================ composition
export const MohallaCup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const scene = CUTS.filter((c) => t >= c).length - 1;
  const c = { t, fps };
  const view = [<Hook t={t} key="0" />, <Intro t={t} key="1" />, <Shot t={t} key="2" />, <Throw t={t} key="3" />, <Signal t={t} key="4" />, <ReHook t={t} key="5" />, <Think t={t} key="6" />, <Think t={t} key="7" />, <Outro t={t} key="8" />][scene];
  const tiles = [
    { l: "A", tx: "ZAMEEN WALA HELMET", col: "#E63946", at: T.A },
    { l: "B", tx: "FIELDER KI TOPI", col: "#1D8BD1", at: T.B },
    { l: "C", tx: "OVERTHROW KE 4", col: "#2A9D8F", at: T.C },
    { l: "D", tx: "GALTI SE CHHAKKA", col: "#8E44AD", at: T.D },
  ];
  return (
    <AbsoluteFill style={{ background: "#BDE6FF" }}>
      {view}
      {scene === 0 && (
        <>
          <Chip {...c} at={-1} pulseAt={T.aath1} y={140} size={108} text="1 BALL, 8 RUN" bg="#FFE14D" rot={-3} />
          <Chip {...c} at={-1} y={320} size={70} text="MOHALLA CUP FINAL" bg="#FF5A5F" color="#FFFFFF" rot={2} />
        </>
      )}
      {scene === 1 && (
        <>
          <Chip {...c} at={T.mohalla} until={T.sharma1} y={170} size={84} text="MOHALLA CUP FINAL" bg="#FF5A5F" color="#FFFFFF" />
          <Chip {...c} at={T.sharma1} y={170} size={80} text={"UMPIRE:\nSHARMA SIR"} bg="#FFFFFF" />
        </>
      )}
      {scene === 2 && t >= runEnds[0] && <Chip {...c} at={runEnds[0]} y={170} size={96} text={["1 RUN", "1 · 2 RUN", "1 · 2 · 3 RUN!"][runsDone(t) - 1] ?? "1 RUN"} bg="#7BD389" />}
      {scene === 3 && <Chip {...c} at={T.laga - 0.1} y={170} size={96} text="THROW... THUD!" bg="#FFE14D" slam />}
      {scene === 4 && (
        <>
          <Chip {...c} at={T.kandha} until={T.aath2} y={170} size={92} text="KANDHA TAP?" bg="#FFFFFF" />
          <Chip {...c} at={T.aath2} y={170} size={104} text="SCORE: 8!" bg="#2ECC71" color="#FFFFFF" slam />
        </>
      )}
      {scene === 5 && (
        <>
          <Chip {...c} at={T.na1} y={140} x={60} size={64} text="NA NO-BALL" bg="#FFFFFF" />
          <Chip {...c} at={T.na2} y={250} x={60} size={64} text="NA WIDE" bg="#FFFFFF" />
          <Chip {...c} at={T.na3} y={360} x={60} size={64} text="NA CHAUKA" bg="#FFFFFF" />
          <Chip {...c} at={T.kaise} y={490} size={100} text="8 RUN KAISE?" bg="#FF5A5F" color="#FFFFFF" slam />
        </>
      )}
      {scene === 6 && tiles.map((tl, i) => <Tile key={tl.l} {...c} at={tl.at} letter={tl.l} text={tl.tx} color={tl.col} x={60} y={130 + i * 155} w={840} h={140} />)}
      {scene === 7 && (
        <>
          <Chip {...c} at={T.soch} y={170} size={84} text="SOCH KE BATAO" bg="#FFE14D" />
          <Chip {...c} at={T.comment} y={360} x={270} size={70} text="COMMENT KARO" bg="#FFFFFF" />
          {t >= T.comment && <Bubble t={t} at={T.comment} />}
        </>
      )}
      {scene === 8 && (
        <>
          <AnswerBox t={t} />
          <Chip {...c} at={T.agli} y={560} size={84} text={"ANSWER\nNEXT REEL"} bg="#FFE14D" />
          <Chip {...c} at={T.follow} y={990} x={450} size={50} text="@DAILY.RIDDLES.12" bg="#FFFFFF" rot={0} />
          <FollowButton {...c} at={T.follow} tap={T.karo} x={470} y={1120} />
        </>
      )}
      <Finish frame={frame} vignette={0.45} />
      <Html5Audio src={staticFile("voice/mohalla_cup.wav")} volume={1} />
      <Html5Audio src={staticFile("music/loop.wav")} loop volume={musicVol} />
      {SFX.map(([s, f, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(s * fps))} durationInFrames={Math.round(2 * fps)} layout="none">
          <Html5Audio src={staticFile(`sfx/${f}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const Bubble: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const p = Math.min(1, (t - at) / 0.2);
  const b = Math.abs(Math.sin((t - at) * 6)) * 14;
  return (
    <svg width={190} height={170} style={{ position: "absolute", left: 60, top: 340 - b, transform: `scale(${p})` }} viewBox="0 0 190 170">
      <path d="M 20 20 L 170 20 Q 180 20 180 30 L 180 110 Q 180 120 170 120 L 80 120 L 40 160 L 50 120 L 20 120 Q 10 120 10 110 L 10 30 Q 10 20 20 20 Z" fill="#fff" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      {[55, 95, 135].map((x, i) => <circle key={x} cx={x} cy={70 - Math.max(0, Math.sin(t * 8 - i)) * 8} r={12} fill={INK} />)}
    </svg>
  );
};

const AnswerBox: React.FC<{ t: number }> = ({ t }) => {
  const p = Math.min(1, (t - T.sahi) / 0.2);
  return (
    <svg width={380} height={340} style={{ position: "absolute", left: 300, top: 180, transform: `scale(${p}) rotate(${Math.sin(t * 14) * 3}deg)` }} viewBox="0 0 380 340">
      <rect x={20} y={40} width={340} height={280} rx={36} fill="#2A9D8F" stroke={INK} strokeWidth={12} />
      <text x={190} y={250} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={220} fill="#FFE14D" stroke={INK} strokeWidth={10} paintOrder="stroke">?</text>
      <path d="M 280 70 Q 280 20 320 20 Q 360 20 360 70" fill="none" stroke={INK} strokeWidth={14} />
      <rect x={262} y={64} width={116} height={86} rx={16} fill="#FFB703" stroke={INK} strokeWidth={10} />
    </svg>
  );
};
