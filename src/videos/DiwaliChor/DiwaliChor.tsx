// DiwaliChor (Part 1). Every time comes from words.json (snapshot of public/words.json for this voice).
// Clue rule: every sky in this video is moonless (Diwali = amavasya). Only Mama's thought bubble shows a full moon.
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadPoppins } from "../../lib/fonts";
import { Character, INK } from "../../lib/cartoon";
import { bounceHeight, clamp, keys, rand, smooth, squash } from "../../lib/physics";
import { Cam, Chip, Finish, FollowButton, shake, Tile } from "../../lib/ui";
import { makeMusicVol, makeW } from "../../lib/scene";
import { DiwaliWorld, Door, FLOOR, Thali } from "./DiwaliWorld";
import wordsData from "./words.json";

loadPoppins();

const WORDS = wordsData.words as { word: string; start: number; end: number }[];
const W = makeW(WORDS);
const FPS = 30;
export const DIWALI_CHOR_DURATION = Math.ceil((wordsData.duration + 2) * FPS);

const T = {
  gaayab: W("गायब"), ghar: W("घर"), band: W("बंद"), teen: W("तीन"), bunty: W("बंटी"), patakhe: W("पटाखे"), kamla: W("कमला"),
  chai: W("चाय"), pramod: W("प्रमोद"), balcony: W("बालकनी"), chaand: W("चाँद"), teeno: W("तीनों"), jhooth: W("झूठ"), kaun: W("कौन"),
  A: W("ए"), B: W("बी"), C: W("सी"), D: W("डी"), har: W("हर"), comment: W("कमेंट"), sahi: W("सही"), agli: W("अगली"),
  follow: W("फ़ॉलो"), karo: W("करो"),
};
const CUTS = [0, T.ghar, T.bunty, T.kamla, T.pramod, T.teeno, T.A, T.har, T.sahi];
const camAt = (cx: number, cy: number, s: number): Cam => ({ x: cx - 540, y: cy - 960, s });
const BUNTY = { top: "#FB8500", bottom: "#F4F1E8" };
const CHACHI = { top: "#2A9D8F" };
const MAMA = { top: "#F4E3C1", bottom: "#F4F1E8" };

const Suspects: React.FC<{ t: number; at?: number[]; look?: [number, number]; s?: number; y?: number }> = ({ t, at = [-1, -1, -1], look = [0, 0], s = 0.75, y = FLOOR + 8 }) => (
  <g>
    {t >= at[0] && <Character kind="kid" colors={BUNTY} x={200} y={y} s={s} t={t} phase={4} pose={{ armF: 20, mouth: "smile", look }} sq={squash(t - at[0], 0.12)} />}
    {t >= at[1] && <Character kind="auntie" colors={CHACHI} x={540} y={y} s={s} t={t} phase={2} pose={{ armF: 20, mouth: "smile", look }} sq={squash(t - at[1], 0.12)} />}
    {t >= at[2] && <Character kind="golu" colors={MAMA} x={880} y={y} s={s} t={t} phase={1} pose={{ armF: 20, mouth: "smile", look }} sq={squash(t - at[2], 0.12)} />}
  </g>
);

// ================================================================ scenes
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const gone = clamp(0.35 + (t / (T.gaayab + 0.2)) * 4.65, 0, 5);
  return (
    <DiwaliWorld cam={camAt(520, keys(t, [[0, 1000], [T.ghar, 1020]]), keys(t, [[0, 1.22], [T.ghar, 1.3]]))} t={t} room="puja">
      <Thali x={500} y={1070} t={t} gone={gone} />
    </DiwaliWorld>
  );
};

const DoorScene: React.FC<{ t: number }> = ({ t }) => {
  const bolt = smooth((t - T.band + 0.15) / 0.2);
  const sh = shake(t - T.band, 12);
  return (
    <DiwaliWorld cam={camAt(540 + sh[0], 900 + sh[1], 1.0)} t={t} room="puja">
      <Door x={540} y={FLOOR} bolt={bolt} />
      <Suspects t={t} at={[T.teen, T.teen + 0.18, T.teen + 0.36]} s={0.72} />
    </DiwaliWorld>
  );
};

const Roof: React.FC<{ t: number }> = ({ t }) => {
  const lit = t >= T.patakhe - 0.2;
  const dt = t - (T.patakhe - 0.2);
  return (
    <DiwaliWorld cam={camAt(keys(t - T.bunty, [[0, 500], [2.7, 560]]), 860, 1.0)} t={t} room="roof">
      <Character kind="kid" colors={BUNTY} x={330} y={1318} s={0.95} t={t} phase={4} pose={lit ? { armF: 60, armB: 150, mouth: "grin", brows: 10, look: [1, 0.3] } : { armF: 80, mouth: "smile", look: [1, 0.5] }} hop={lit ? bounceHeight(dt, 60, 0.3) : 0} />
      <g transform="translate(720,1300)">
        <path d="M -40 0 L 0 -90 L 40 0 Z" fill="#E63946" stroke={INK} strokeWidth={6} />
        {lit && Array.from({ length: 34 }).map((_, i) => {
          const p = ((t * 1.4 + rand(i)) % 1);
          const a = -Math.PI / 2 + (rand(i + 3) - 0.5) * 1.0;
          const v = 520 + rand(i + 5) * 300;
          return <circle key={i} cx={Math.cos(a) * v * p} cy={-90 + Math.sin(a) * v * p + 600 * p * p} r={6 * (1 - p) + 2} fill={i % 2 ? "#FFD166" : "#FFF3C4"} opacity={1 - p} />;
        })}
      </g>
    </DiwaliWorld>
  );
};

const Kitchen: React.FC<{ t: number }> = ({ t }) => (
  <DiwaliWorld cam={camAt(keys(t - T.kamla, [[0, 520], [3.4, 560]]), 860, 1.0)} t={t} room="kitchen">
    <Character kind="auntie" colors={CHACHI} x={360} y={FLOOR + 8} s={0.95} t={t} phase={2} pose={t >= T.chai ? { armF: 90 + Math.sin(t * 8) * 10, armB: 20, mouth: "smile", look: [1, 0], brows: 6 } : { armF: 40, mouth: "smile", look: [1, 0] }} />
  </DiwaliWorld>
);

const Balcony: React.FC<{ t: number }> = ({ t }) => {
  const bubble = clamp((t - T.chaand + 0.4) / 0.3);
  return (
    <DiwaliWorld cam={camAt(keys(t - T.pramod, [[0, 560], [4.5, 520]]), 840, 1.0)} t={t} room="balcony">
      <Character kind="golu" colors={MAMA} x={330} y={1398} s={0.95} t={t} phase={1} pose={t >= T.balcony ? { armF: 130, armB: 20, mouth: "smile", brows: 10, look: [0.8, -0.6], tilt: 6 } : { armF: 20, mouth: "smile", look: [0.4, 0] }} />
      {bubble > 0 && (
        <g transform={`translate(770,560) scale(${bubble})`}>
          <circle cx={-190} cy={250} r={18} fill="#fff" stroke={INK} strokeWidth={6} />
          <circle cx={-150} cy={190} r={28} fill="#fff" stroke={INK} strokeWidth={6} />
          <ellipse cx={0} cy={0} rx={210} ry={170} fill="#fff" stroke={INK} strokeWidth={9} />
          <circle cx={0} cy={0} r={120} fill="#FFF7C2" />
          <circle cx={0} cy={0} r={95} fill="#FFF0A0" stroke="#E8C547" strokeWidth={6} />
          <circle cx={-30} cy={-20} r={14} fill="#EAD67A" />
          <circle cx={25} cy={30} r={10} fill="#EAD67A" />
        </g>
      )}
    </DiwaliWorld>
  );
};

const Board: React.FC<{ t: number }> = ({ t }) => {
  const cards = [
    { x: 230, kind: "kid" as const, colors: BUNTY, name: "BUNTY" },
    { x: 540, kind: "auntie" as const, colors: CHACHI, name: "CHACHI" },
    { x: 850, kind: "golu" as const, colors: MAMA, name: "MAMA" },
  ];
  const sh = shake(t - T.kaun, 20);
  return (
    <DiwaliWorld cam={camAt(540 + sh[0], 960 + sh[1], 1.0)} t={t} room="board">
      {cards.map((c, i) => {
        const at = T.teeno + i * 0.15;
        if (t < at) return null;
        const p = Math.min(1, (t - at) / 0.2);
        return (
          <g key={c.name}>
            <line x1={540} y1={640} x2={c.x} y2={860} stroke="#C1121F" strokeWidth={6} />
            <g transform={`translate(${c.x},${1200}) rotate(${(i - 1) * 5}) scale(${p})`}>
              <rect x={-140} y={-360} width={280} height={400} fill="#fff" stroke={INK} strokeWidth={7} />
              <rect x={-120} y={-340} width={240} height={290} fill="#26305C" />
              <defs>
                <clipPath id={`card-${i}`}>
                  <rect x={-120} y={-340} width={240} height={290} />
                </clipPath>
              </defs>
              <g clipPath={`url(#card-${i})`}>
                <Character kind={c.kind} colors={c.colors} x={0} y={110} s={0.48} t={t} phase={i} pose={{ armF: 15, mouth: t >= T.jhooth ? "flat" : "smile", look: [0, 0] }} />
              </g>
              <text x={0} y={20} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={44} fill={INK}>{c.name}</text>
              <circle cx={0} cy={-350} r={14} fill="#C1121F" stroke={INK} strokeWidth={4} />
            </g>
          </g>
        );
      })}
      <g transform="translate(540,620) rotate(-3)">
        <rect x={-170} y={-60} width={340} height={110} fill="#FFF3C4" stroke={INK} strokeWidth={6} />
        <text x={0} y={16} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={46} fill="#C1121F">5 SIKKE?</text>
      </g>
    </DiwaliWorld>
  );
};

const Lineup: React.FC<{ t: number }> = ({ t }) => {
  const look: [number, number] = t < T.B ? [-0.6, -0.9] : t < T.C ? [0.6, -0.9] : t < T.D ? [-0.6, -0.7] : t < T.har ? [0.6, -0.7] : [0, -0.3];
  const comment = t >= T.har;
  return (
    <DiwaliWorld cam={camAt(540, keys(t, [[T.har, 900], [T.har + 0.25, 930]]), keys(t, [[T.har, 1.0], [T.har + 0.25, 1.06]]))} t={t} room="puja">
      <Thali x={500} y={1070} t={t} gone={5} />
      <Suspects t={t} look={comment ? [0, 0] : look} s={0.72} />
    </DiwaliWorld>
  );
};

const Outro: React.FC<{ t: number }> = ({ t }) => {
  const wave = t > T.karo + 0.4;
  return (
    <DiwaliWorld cam={camAt(keys(t - T.sahi, [[0, 380], [6, 400]]), 700, 1.0)} t={t} room="puja">
      <Character kind="kid" colors={BUNTY} x={180} y={FLOOR + 8} s={0.95} t={t} phase={4} pose={wave ? { armF: 150 + Math.sin(t * 12) * 18, mouth: "grin", brows: 10 } : t < T.agli ? { armF: 120, mouth: "smile", look: [0.6, -0.8] } : { armF: 40, armB: 150, mouth: "grin", look: [0.4, -0.6], brows: 12 }} />
    </DiwaliWorld>
  );
};

// ================================================================ sound
type Sfx = [number, string, number];
const coinPoofs = [0, 1, 2, 3, 4].map((i) => ((i + 1 - 0.35) / 4.65) * (T.gaayab + 0.2)).filter((s) => s > 0);
const SFX: Sfx[] = [
  [0, "slam", 0.16], [0, "sparkle", 0.18],
  ...coinPoofs.map((s): Sfx => [s, "pop", 0.18]),
  [T.gaayab, "buzzer", 0.08],
  ...CUTS.slice(1).map((c): Sfx => [c - 0.08, "whoosh", 0.2]),
  [T.band - 0.15, "click", 0.3], [T.band, "thud", 0.2], [T.band, "pop", 0.2],
  [T.teen, "pop", 0.18], [T.teen + 0.18, "pop", 0.18], [T.teen + 0.36, "pop", 0.18],
  [T.patakhe - 0.2, "sparkle", 0.22], [T.patakhe, "pop", 0.2], [T.patakhe + 0.8, "thud", 0.12],
  [T.chai, "whistle", 0.1], [T.chai, "pop", 0.2],
  [T.chaand - 0.4, "sparkle", 0.2], [T.chaand, "pop", 0.2],
  [T.teeno, "pop", 0.18], [T.teeno + 0.15, "pop", 0.18], [T.teeno + 0.3, "pop", 0.18],
  [T.jhooth, "tick", 0.22], [T.kaun, "slam", 0.28],
  [T.A, "pop", 0.22], [T.B, "pop", 0.22], [T.C, "pop", 0.22], [T.D, "pop", 0.22],
  [T.har, "pop", 0.2], [T.comment, "pop", 0.22],
  [T.sahi, "pop", 0.2], [T.agli, "sparkle", 0.2],
  [T.follow, "pop", 0.22], [T.karo, "click", 0.3], [T.karo + 0.05, "ding", 0.15],
  // distant crackers through the night scenes
  ...[1.1, 2.4, 8.6, 9.9, 15.0, 17.6].map((s): Sfx => [s, "thud", 0.07]),
];
const musicVol = makeMusicVol(WORDS, FPS);

// ================================================================ composition
export const DiwaliChor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const scene = CUTS.filter((c) => t >= c).length - 1;
  const c = { t, fps };
  const view = [<Hook t={t} key="0" />, <DoorScene t={t} key="1" />, <Roof t={t} key="2" />, <Kitchen t={t} key="3" />, <Balcony t={t} key="4" />, <Board t={t} key="5" />, <Lineup t={t} key="6" />, <Lineup t={t} key="7" />, <Outro t={t} key="8" />][scene];
  const tiles = [
    { l: "A", tx: "KAMLA CHACHI", col: "#E63946", at: T.A },
    { l: "B", tx: "PRAMOD MAMA", col: "#1D8BD1", at: T.B },
    { l: "C", tx: "BUNTY", col: "#2A9D8F", at: T.C },
    { l: "D", tx: "BAHAR KA CHOR", col: "#8E44AD", at: T.D },
  ];
  return (
    <AbsoluteFill style={{ background: "#0E1433" }}>
      {view}
      {scene === 0 && (
        <>
          <Chip {...c} at={-1} y={130} size={100} text="DIWALI KI RAAT" bg="#FFE14D" rot={-3} />
          <Chip {...c} at={-1} pulseAt={T.gaayab} y={300} size={80} text="5 SIKKE GAAYAB!" bg="#FF5A5F" color="#FFFFFF" rot={2} />
        </>
      )}
      {scene === 1 && (
        <>
          <Chip {...c} at={T.band} until={T.teen} y={150} size={76} text={"DARWAZA\nANDAR SE BAND"} bg="#FFFFFF" />
          <Chip {...c} at={T.teen} y={150} size={92} text="SIRF 3 JAAGE" bg="#FFE14D" />
        </>
      )}
      {scene === 2 && <Chip {...c} at={T.patakhe} y={150} size={76} text={"BUNTY:\nCHHAT PE PATAKHE"} bg="#FB8500" color="#FFFFFF" />}
      {scene === 3 && <Chip {...c} at={T.chai} y={150} size={76} text={"CHACHI:\nRASOI MEIN CHAI"} bg="#2A9D8F" color="#FFFFFF" />}
      {scene === 4 && <Chip {...c} at={T.chaand} y={150} size={80} text={"MAMA:\nPOORA CHAAND"} bg="#FFFFFF" />}
      {scene === 5 && <Chip {...c} at={T.kaun} y={150} size={110} text="CHOR KAUN?" bg="#FF5A5F" color="#FFFFFF" slam />}
      {scene === 6 && tiles.map((tl, i) => <Tile key={tl.l} {...c} at={tl.at} letter={tl.l} text={tl.tx} color={tl.col} x={60} y={130 + i * 155} w={840} h={140} />)}
      {scene === 7 && (
        <>
          <Chip {...c} at={T.har} y={170} size={84} text="DHYAN SE SUNO" bg="#FFE14D" />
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
      <Finish frame={frame} vignette={0.5} />
      <Html5Audio src={staticFile("voice/diwali_chor.wav")} volume={1} />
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
