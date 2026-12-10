// CanteenRupee (Part 1). Every time comes from words.json (snapshot of public/words.json for this voice).
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadPoppins } from "../../lib/fonts";
import { Character, INK } from "../../lib/cartoon";
import { bounceHeight, clamp, keys, rand, smooth } from "../../lib/physics";
import { Cam, Chip, Finish, FollowButton, shake, Tile } from "../../lib/ui";
import { makeMusicVol, makeW } from "../../lib/scene";
import { BillSlip, CanteenWorld, Coin, FEET, Note, TABLE_Y } from "./CanteenWorld";
import wordsData from "./words.json";

loadPoppins();

const WORDS = wordsData.words as { word: string; start: number; end: number }[];
const W = makeW(WORDS);
const FPS = 30;
export const CANTEEN_RUPEE_DURATION = Math.ceil((wordsData.duration + 2) * FPS);

const T = {
  kahan: W("कहाँ"), college: W("कॉलेज"), saath1: W("साठ"), bees: W("बीस"), diye1: W("दिए"), phir: W("फिर"), chhoot: W("छूट"),
  munna1: W("मुन्ना"), das2: W("दस", 2), munna2: W("मुन्ना", 2), do1: W("दो", 2), chaar1: W("चार"), jeb1: W("जेब"),
  har2: W("हर", 2), atharah: W("अठारह"), chauvan: W("चौवन"), athavan2: W("अठावन", 2), saath2: W("साठ", 2),
  A: W("ए"), B: W("बी"), C: W("सी"), D: W("डी"), soch: W("सोच"), comment: W("कमेंट"), sahi: W("सही"), agli: W("अगली"),
  follow: W("फ़ॉलो"), karo: W("करो"),
};
const CUTS = [0, T.college, T.phir, T.munna2, T.har2, T.A, T.soch, T.sahi];
const camAt = (cx: number, cy: number, s: number): Cam => ({ x: cx - 540, y: cy - 960, s });
const BUNTY = { top: "#FB8500", bottom: "#F4F1E8" };
const MUNNA = { top: "#2A9D8F", bottom: "#3B4A6B" };
const FRIEND_X = [230, 540, 850];

/** The three friends standing behind the table (legs hidden by it). */
const Friends: React.FC<{ t: number; mouth?: "smile" | "o" | "worried" | "grin" | "flat"; look?: [number, number]; arms?: number; xs?: number[]; s?: number; hop?: number[] }> = ({
  t, mouth = "smile", look = [0, 0], arms = 20, xs = FRIEND_X, s = 0.8, hop = [0, 0, 0],
}) => (
  <g>
    <Character kind="pappu" x={xs[0]} y={FEET} s={s} t={t} pose={{ armF: arms, armB: arms, mouth, look, brows: mouth === "o" ? 18 : 4 }} hop={hop[0]} />
    <Character kind="golu" x={xs[1]} y={FEET} s={s} t={t} phase={2} pose={{ armF: arms, armB: arms, mouth, look, brows: mouth === "o" ? 18 : 4 }} hop={hop[1]} />
    <Character kind="kid" colors={BUNTY} x={xs[2]} y={FEET} s={s} t={t} phase={4} pose={{ armF: arms, armB: arms, mouth, look, brows: mouth === "o" ? 18 : 4 }} hop={hop[2]} />
  </g>
);

// ================================================================ scenes
const Hook: React.FC<{ t: number }> = ({ t }) => {
  // notes + coins flying into a pile on the table; already mid-flight at frame 0
  const items = Array.from({ length: 9 }).map((_, i) => {
    const t0 = -0.3 + i * 0.1;
    const u = clamp((t - t0) / 0.5);
    const fromX = -150 + rand(i) * 1380;
    const toX = 440 + (i % 3) * 70 + rand(i + 4) * 40;
    const toY = TABLE_Y - 30 - Math.floor(i / 3) * 18;
    const x = fromX + (toX - fromX) * smooth(u);
    const y = 300 + (toY - 300) * u - Math.sin(u * Math.PI) * 200;
    return { i, x, y, u, rot: (1 - u) * 360 * (rand(i + 8) - 0.5) };
  });
  return (
    <CanteenWorld cam={camAt(540, keys(t, [[0, 1060], [T.college, 1080]]), keys(t, [[0, 1.15], [T.college, 1.2]]))} t={t}
      back={<Friends t={t} mouth={t > T.kahan ? "o" : "grin"} look={[0, 0.6]} arms={t > T.kahan ? 70 : 30} />}
      front={items.map((it) => (it.i % 3 === 2 ? <Coin key={it.i} x={it.x} y={it.y} spin={Math.cos(it.u * 20)} /> : <Note key={it.i} x={it.x} y={it.y} v={it.i % 2 ? 10 : 20} rot={it.rot} s={0.8} />))}
    />
  );
};

const Intro: React.FC<{ t: number }> = ({ t }) => {
  const billIn = smooth((t - T.saath1 + 0.3) / 0.3);
  return (
    <CanteenWorld cam={camAt(keys(t - T.college, [[0, 560], [4, 520]]), 1060, 1.15)} t={t}
      back={<Friends t={t} mouth="smile" look={[0, 0.5]} arms={t >= T.bees ? 90 : 25} />}
      front={
        <>
          {billIn > 0 && <BillSlip x={540} y={TABLE_Y + 170 + (1 - billIn) * -900} amount="60" rot={-4 + (1 - billIn) * 30} />}
          {[0, 1, 2].map((i) => {
            const at = T.bees + i * 0.18;
            if (t < at) return null;
            const dt = t - at;
            const y = TABLE_Y - 20 - bounceHeight(dt, 160, 0.2);
            return <Note key={i} x={FRIEND_X[i]} y={y} v={20} rot={(i - 1) * 8} s={0.9} />;
          })}
        </>
      }
    />
  );
};

const Discount: React.FC<{ t: number }> = ({ t }) => {
  const bulb = t >= T.chhoot - 0.2;
  const cross = clamp((t - T.chhoot) / 0.4);
  const munnaIn = smooth((t - T.munna1 + 0.3) / 0.5);
  const handT = T.das2 - 0.1;
  const hu = clamp((t - handT) / 0.45);
  return (
    <CanteenWorld cam={camAt(540, 960, 1.0)} t={t} counterX={380} table={false}
      back={
        <>
          <Character kind="shambhu" x={330} y={FEET - 170} s={0.95} t={t} phase={3} pose={bulb ? { armF: hu > 0 ? 80 : 150, armB: 20, mouth: "grin", brows: 14, look: [1, -0.2] } : { armF: 20, mouth: "flat", look: [0.4, 0.4] }} />
          {bulb && (
            <g transform={`translate(130,${FEET - 1120}) scale(${Math.min(1, (t - T.chhoot + 0.2) / 0.2)})`}>
              <circle r={70} fill="#FFE14D" opacity={0.35} />
              <path d="M -30 10 Q -40 -50 0 -52 Q 40 -50 30 10 L 18 30 L -18 30 Z" fill="#FFE14D" stroke={INK} strokeWidth={6} />
              <rect x={-16} y={30} width={32} height={22} rx={4} fill="#9AA3AD" stroke={INK} strokeWidth={5} />
            </g>
          )}
        </>
      }
      front={
        <>
          <BillSlip x={240} y={1350} amount="60" cross={cross} newAmount="50" rot={-6} />
          {munnaIn > 0 && <Character kind="kid" colors={MUNNA} x={1250 - 420 * munnaIn} y={FEET + 30} s={0.78} t={t} phase={5} pose={{ armB: hu > 0.9 ? 60 : 20, mouth: "smile", look: [-1, 0] }} hop={munnaIn < 1 ? Math.abs(Math.sin(t * 11)) * 14 : 0} />}
          {hu > 0 && hu < 1 && <Note x={520 + (780 - 520) * hu} y={1180 - Math.sin(hu * Math.PI) * 140} v={10} rot={hu * 40} s={0.9} />}
        </>
      }
    />
  );
};

const Returns: React.FC<{ t: number }> = ({ t }) => {
  const xs = [160, 420, 680];
  const pocket = t >= T.chaar1;
  return (
    <CanteenWorld cam={camAt(560, 1040, 1.1)} t={t}
      back={<Friends t={t} xs={xs} s={0.75} mouth={t >= T.do1 ? "grin" : "smile"} look={[0.8, 0.2]} />}
      front={
        <>
          <Character kind="kid" colors={MUNNA} x={950} y={FEET + 60} s={0.8} t={t} phase={5} pose={pocket ? { armF: 30, armB: 30, mouth: "grin", brows: 14, look: [-0.3, 0] } : { armB: 90 + Math.sin(t * 10) * 10, mouth: "smile", look: [-1, 0] }} />
          {xs.map((fx, i) => {
            const at = T.do1 + i * 0.15;
            const u = clamp((t - at) / 0.4);
            if (t < at) return null;
            return <Coin key={i} x={830 + (fx + 70 - 830) * u} y={1240 + (TABLE_Y - 30 - 1240) * u - Math.sin(u * Math.PI) * 50} spin={Math.cos(u * 18)} />;
          })}
          {pocket && t - T.chaar1 < 0.6 && [0, 1].map((k) => {
            const u = clamp((t - T.chaar1 - k * 0.12) / 0.4);
            return <Coin key={k} x={990 + k * 20} y={1050 + u * 160} spin={Math.cos(u * 18)} s={0.8 * (1 - u * 0.5)} />;
          })}
          {pocket && <text x={1010} y={1000} fontFamily="Poppins" fontWeight={800} fontSize={60} fill="#FFE14D" stroke={INK} strokeWidth={7} paintOrder="stroke" opacity={Math.min(1, (t - T.chaar1) / 0.2)}>+4</text>}
        </>
      }
    />
  );
};

const Maths: React.FC<{ t: number }> = ({ t }) => {
  const sh = shake(t - T.saath2, 24);
  return (
    <CanteenWorld cam={camAt(540 + sh[0], 980 + sh[1], 1.12)} t={t} dim={0.25}
      back={<Friends t={t} mouth={t >= T.saath2 ? "o" : "flat"} look={[0, -0.7]} arms={t >= T.saath2 ? 160 : 30} />}
    />
  );
};

const Think: React.FC<{ t: number }> = ({ t }) => {
  const look: [number, number] = t < T.B ? [-0.6, -0.9] : t < T.C ? [0.6, -0.9] : t < T.D ? [-0.6, -0.7] : t < T.soch ? [0.6, -0.7] : [0, -0.3];
  const comment = t >= T.soch;
  return (
    <CanteenWorld cam={camAt(540, keys(t, [[T.soch, 980], [T.soch + 0.25, 1000]]), keys(t, [[T.soch, 1.12], [T.soch + 0.25, 1.17]]))} t={t}
      back={<Friends t={t} mouth={comment ? "smile" : "flat"} look={comment ? [0, 0] : look} />}
    />
  );
};

const Outro: React.FC<{ t: number }> = ({ t }) => {
  const wave = t > T.karo + 0.4;
  return (
    <CanteenWorld cam={camAt(keys(t - T.sahi, [[0, 380], [6, 400]]), 760, 1.0)} t={t}
      back={<Character kind="pappu" x={200} y={FEET} s={0.95} t={t} pose={wave ? { armF: 150 + Math.sin(t * 12) * 18, mouth: "grin", brows: 10 } : t < T.agli ? { armF: 120, mouth: "smile", look: [0.6, -0.8] } : { armF: 40, armB: 150, mouth: "grin", look: [0.4, -0.6], brows: 12 }} />}
    />
  );
};

// ================================================================ sound
type Sfx = [number, string, number];
const SFX: Sfx[] = [
  [0, "whoosh", 0.2], ...[0.1, 0.25, 0.4, 0.55].map((s): Sfx => [s, "click", 0.18]), [0.7, "ding", 0.15],
  [T.kahan, "buzzer", 0.1], [T.kahan, "pop", 0.2],
  ...CUTS.slice(1).map((c): Sfx => [c - 0.08, "whoosh", 0.2]),
  [T.college, "pop", 0.2], [T.saath1 - 0.3, "whoosh", 0.12], [T.saath1, "pop", 0.22],
  ...[0, 1, 2].map((i): Sfx => [T.bees + i * 0.18, "thud", 0.14]), [T.diye1, "pop", 0.2],
  [T.chhoot - 0.2, "sparkle", 0.2], [T.chhoot, "pop", 0.22], [T.chhoot + 0.2, "tick", 0.2],
  [T.munna1 - 0.3, "whoosh", 0.1], [T.das2, "ding", 0.15], [T.das2, "pop", 0.2],
  ...[0, 1, 2].map((i): Sfx => [T.do1 + i * 0.15 + 0.35, "click", 0.25]), [T.do1, "pop", 0.2],
  [T.chaar1, "click", 0.22], [T.chaar1 + 0.12, "click", 0.22], [T.jeb1, "pop", 0.2],
  [T.atharah, "pop", 0.2], [T.chauvan, "pop", 0.22], [T.athavan2, "pop", 0.22], [T.saath2, "slam", 0.28],
  [T.A, "pop", 0.22], [T.B, "pop", 0.22], [T.C, "pop", 0.22], [T.D, "pop", 0.22],
  [T.soch, "pop", 0.2], [T.comment, "pop", 0.22],
  [T.sahi, "pop", 0.2], [T.agli, "sparkle", 0.2],
  [T.follow, "pop", 0.22], [T.karo, "click", 0.3], [T.karo + 0.05, "ding", 0.15],
];
const musicVol = makeMusicVol(WORDS, FPS);

// ================================================================ composition
export const CanteenRupee: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const scene = CUTS.filter((c) => t >= c).length - 1;
  const c = { t, fps };
  const view = [<Hook t={t} key="0" />, <Intro t={t} key="1" />, <Discount t={t} key="2" />, <Returns t={t} key="3" />, <Maths t={t} key="4" />, <Think t={t} key="5" />, <Think t={t} key="6" />, <Outro t={t} key="7" />][scene];
  const tiles = [
    { l: "A", tx: "MUNNA KI JEB", col: "#E63946", at: T.A },
    { l: "B", tx: "LALLAN NE RAKHE", col: "#1D8BD1", at: T.B },
    { l: "C", tx: "JODD HI GALAT", col: "#2A9D8F", at: T.C },
    { l: "D", tx: "RASTE MEIN GIRE", col: "#8E44AD", at: T.D },
  ];
  const count = Math.round(58 * smooth(clamp((t + 0.3) / 1.0)));
  return (
    <AbsoluteFill style={{ background: "#CFE8D5" }}>
      {view}
      {scene === 0 && (
        <>
          <Chip {...c} at={-1} y={130} size={104} text={`${count} MILE!`} bg="#7BD389" rot={-3} />
          <Chip {...c} at={-1} pulseAt={T.kahan} y={310} size={90} text="2 KAHAN?" bg="#FF5A5F" color="#FFFFFF" rot={2} />
        </>
      )}
      {scene === 1 && (
        <>
          <Chip {...c} at={T.college} until={T.saath1} y={150} size={84} text="COLLEGE CANTEEN" bg="#FFE14D" />
          <Chip {...c} at={T.saath1} until={T.diye1} y={150} size={96} text="BILL: RS 60" bg="#FFFFFF" />
          <Chip {...c} at={T.diye1} y={150} size={96} text="20 + 20 + 20" bg="#7BD389" />
        </>
      )}
      {scene === 2 && (
        <>
          <Chip {...c} at={T.chhoot} until={T.das2} y={150} size={92} text="CHHOOT: RS 10" bg="#FFE14D" />
          <Chip {...c} at={T.das2} y={150} size={84} text={"BILL AB 50,\n10 MUNNA KO"} bg="#FFFFFF" />
        </>
      )}
      {scene === 3 && (
        <>
          <Chip {...c} at={T.do1} until={T.chaar1} y={150} size={88} text="2 + 2 + 2 WAPAS" bg="#7BD389" />
          <Chip {...c} at={T.chaar1} y={150} size={96} text="MUNNA KE 4" bg="#FF5A5F" color="#FFFFFF" />
        </>
      )}
      {scene === 4 && (
        <>
          <Chip {...c} at={T.atharah} until={T.chauvan} y={130} size={88} text="HAR EK: 18" bg="#FFFFFF" />
          <Chip {...c} at={T.chauvan} y={130} size={88} text="18 × 3 = 54" bg="#FFFFFF" />
          <Chip {...c} at={T.athavan2} y={300} size={88} text="+ 4 = 58" bg="#FFE14D" />
          <Chip {...c} at={T.saath2} y={470} size={96} text="SHURU MEIN 60?!" bg="#FF5A5F" color="#FFFFFF" slam />
        </>
      )}
      {scene === 5 && tiles.map((tl, i) => <Tile key={tl.l} {...c} at={tl.at} letter={tl.l} text={tl.tx} color={tl.col} x={60} y={130 + i * 155} w={840} h={140} />)}
      {scene === 6 && (
        <>
          <Chip {...c} at={T.soch} y={170} size={84} text="SOCH KE BATAO" bg="#FFE14D" />
          <Chip {...c} at={T.comment} y={360} x={270} size={70} text="COMMENT KARO" bg="#FFFFFF" />
          {t >= T.comment && <Bubble t={t} at={T.comment} />}
        </>
      )}
      {scene === 7 && (
        <>
          <AnswerBox t={t} />
          <Chip {...c} at={T.agli} y={560} size={84} text={"ANSWER\nNEXT REEL"} bg="#FFE14D" />
          <Chip {...c} at={T.follow} y={990} x={450} size={50} text="@DAILY.RIDDLES.12" bg="#FFFFFF" rot={0} />
          <FollowButton {...c} at={T.follow} tap={T.karo} x={470} y={1120} />
        </>
      )}
      <Finish frame={frame} vignette={0.45} />
      <Html5Audio src={staticFile("voice/canteen_rupee.wav")} volume={1} />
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
