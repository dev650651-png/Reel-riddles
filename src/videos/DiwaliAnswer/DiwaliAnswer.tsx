// DiwaliAnswer (Part 2 of DiwaliChor). Times come from words.json (snapshot of public/words.json for this voice).
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadPoppins } from "../../lib/fonts";
import { Character, INK } from "../../lib/cartoon";
import { keys, smooth } from "../../lib/physics";
import { Cam, Chip, Finish, FollowButton, shake, Tile } from "../../lib/ui";
import { makeMusicVol, makeW } from "../../lib/scene";
import { Diya, DiwaliWorld, FLOOR } from "../DiwaliChor/DiwaliWorld";
import wordsData from "./words.json";

loadPoppins();

const WORDS = wordsData.words as { word: string; start: number; end: number }[];
const W = makeW(WORDS);
const FPS = 30;
export const DIWALI_ANSWER_DURATION = Math.ceil((wordsData.duration + 2) * FPS);

const T = {
  bee: W("बी"), mama2: W("मामा", 2), chaand1: W("चाँद"), par1: W("पर"), amavasya1: W("अमावस्या"), aur1: W("और"), nahi1: W("नहीं"),
  par2: W("पर", 2), kya: W("क्या"), bunty: W("बंटी"), patakhe: W("पटाखे"), chai: W("चाय"), sahi2: W("सही", 2), aur3: W("और", 3),
  sikke: W("सिक्के"), nikle2: W("निकले", 2), to: W("तो"), diye: W("दीये"), agli: W("अगली"), sahi3: W("सही", 3), comment: W("कमेंट"),
  aur4: W("और", 4), follow: W("फ़ॉलो"), karo2: W("करो", 2),
};
const CUTS = [0, T.mama2, T.par1, T.aur1, T.par2, T.bunty, T.aur3, T.to, T.agli, T.aur4];
const camAt = (cx: number, cy: number, s: number): Cam => ({ x: cx - 540, y: cy - 960, s });
const BUNTY = { top: "#FB8500", bottom: "#F4F1E8" };
const CHACHI = { top: "#2A9D8F" };
const MAMA = { top: "#F4E3C1", bottom: "#F4F1E8" };

type CardKind = { kind: "kid" | "auntie" | "golu"; colors: Record<string, string>; name: string };
const CARDS: CardKind[] = [
  { kind: "kid", colors: BUNTY, name: "BUNTY" },
  { kind: "auntie", colors: CHACHI, name: "CHACHI" },
  { kind: "golu", colors: MAMA, name: "MAMA" },
];

/** Detective board with the 3 suspect cards. stamp: seconds since the CHOR stamp hit Mama (or <0). ticks: [bunty, chachi] seconds since ticked. */
const Board: React.FC<{ t: number; y?: number; stamp?: number; ticks?: [number, number]; wobble?: boolean; mood?: "flat" | "worried" | "smile" }> = ({ t, y = 1200, stamp = -1, ticks = [-1, -1], wobble = false, mood = "smile" }) => (
  <g>
    <g transform={`translate(540,${y - 560}) rotate(-3)`}>
      <rect x={-170} y={-60} width={340} height={110} fill="#FFF3C4" stroke={INK} strokeWidth={6} />
      <text x={0} y={16} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={46} fill="#C1121F">5 SIKKE?</text>
    </g>
    {CARDS.map((c, i) => {
      const x = 230 + i * 310;
      const rot = (i - 1) * 5 + (wobble ? Math.sin(t * 12 + i) * 4 : 0);
      const tick = i < 2 ? ticks[i] : -1;
      return (
        <g key={c.name}>
          <line x1={540} y1={y - 560} x2={x} y2={y - 360} stroke="#C1121F" strokeWidth={6} />
          <g transform={`translate(${x},${y}) rotate(${rot})`}>
            <rect x={-140} y={-360} width={280} height={400} fill="#fff" stroke={INK} strokeWidth={7} />
            <rect x={-120} y={-340} width={240} height={290} fill="#26305C" />
            <defs>
              <clipPath id={`acard-${i}`}>
                <rect x={-120} y={-340} width={240} height={290} />
              </clipPath>
            </defs>
            <g clipPath={`url(#acard-${i})`}>
              <Character kind={c.kind} colors={c.colors} x={0} y={110} s={0.48} t={t} phase={i} pose={{ armF: 15, mouth: i === 2 && stamp >= 0 ? "worried" : mood, sweat: i === 2 && stamp >= 0, look: [0, 0] }} />
            </g>
            <text x={0} y={20} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={44} fill={INK}>{c.name}</text>
            <circle cx={0} cy={-350} r={14} fill="#C1121F" stroke={INK} strokeWidth={4} />
            {tick >= 0 && (
              <g transform={`translate(90,-300) scale(${Math.min(1, tick / 0.15)})`}>
                <circle r={50} fill="#2ECC71" stroke={INK} strokeWidth={7} />
                <path d="M -24 0 L -6 20 L 26 -18" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
            {i === 2 && stamp >= -0.2 && (
              <g transform={`translate(20,-10) rotate(-14) scale(${(stamp < 0 ? 2.2 - (stamp + 0.2) * 6 : 1) * 0.8})`} opacity={stamp < -0.15 ? 0.3 : 1}>
                <rect x={-130} y={-50} width={260} height={100} rx={10} fill="none" stroke="#E63946" strokeWidth={12} />
                <text x={0} y={26} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={76} fill="#E63946">CHOR</text>
              </g>
            )}
          </g>
        </g>
      );
    })}
  </g>
);

// ================================================================ scenes
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const stamp = t - 0.1; // mid-slam at frame 0
  const sh = shake(stamp, 18);
  return (
    <DiwaliWorld cam={camAt(540 + sh[0], 960 + sh[1], 1.0)} t={t} room="board">
      <Board t={t} y={1430} stamp={stamp} />
    </DiwaliWorld>
  );
};

const BalconyReplay: React.FC<{ t: number; popAt?: number; tiltFrom?: number }> = ({ t, popAt, tiltFrom }) => {
  const tilt = tiltFrom !== undefined ? smooth((t - tiltFrom) / 0.8) : 0;
  const popped = popAt !== undefined && t >= popAt;
  const pdt = popAt !== undefined ? t - popAt : -1;
  return (
    <DiwaliWorld cam={camAt(540, 840 - tilt * 420, 1.0)} t={t} room="balcony">
      <Character kind="golu" colors={MAMA} x={330} y={1398} s={0.95} t={t} phase={1} pose={popped ? { armF: 30, mouth: "worried", brows: 18, sweat: true, look: [0.6, -0.8] } : { armF: 130, armB: 20, mouth: "smile", brows: 10, look: [0.8, -0.6], tilt: 6 }} />
      {!popped && (
        <g transform="translate(770,560)">
          <circle cx={-190} cy={250} r={18} fill="#fff" stroke={INK} strokeWidth={6} />
          <circle cx={-150} cy={190} r={28} fill="#fff" stroke={INK} strokeWidth={6} />
          <ellipse cx={0} cy={0} rx={210} ry={170} fill="#fff" stroke={INK} strokeWidth={9} />
          <circle cx={0} cy={0} r={95} fill="#FFF0A0" stroke="#E8C547" strokeWidth={6} />
          <circle cx={-30} cy={-20} r={14} fill="#EAD67A" />
        </g>
      )}
      {popped && pdt < 0.6 && (
        <g transform="translate(770,560)" opacity={1 - pdt / 0.6}>
          {Array.from({ length: 14 }).map((_, i) => {
            const a = (i / 14) * Math.PI * 2;
            const r = 60 + pdt * 600;
            return <path key={i} d="M -16 -8 L 16 -8 L 6 12 Z" fill={i % 2 ? "#FFF0A0" : "#fff"} stroke={INK} strokeWidth={4} transform={`translate(${Math.cos(a) * r},${Math.sin(a) * r + pdt * pdt * 500}) rotate(${i * 40 + pdt * 500})`} />;
          })}
        </g>
      )}
    </DiwaliWorld>
  );
};

const Calendar: React.FC<{ t: number }> = ({ t }) => (
  <DiwaliWorld cam={camAt(540, 960, 1.0)} t={t} room="board">
    {/* moon phases strip: full -> new (dark) */}
    {[0, 1, 2, 3, 4].map((i) => {
      const at = T.par1 + 0.3 + i * 0.25;
      if (t < at) return null;
      const x = 180 + i * 180;
      const dark = i / 4;
      return (
        <g key={i} transform={`translate(${x},1300) scale(${Math.min(1, (t - at) / 0.15)})`}>
          <circle r={70} fill="#FFF0A0" stroke={INK} strokeWidth={7} />
          <circle cx={140 * (1 - dark) - 140 * 0 + 0} r={70} fill="#0E1433" opacity={dark} />
          {i === 4 && <circle r={70} fill="#0E1433" stroke="#9AA3AD" strokeWidth={7} />}
        </g>
      );
    })}
    {t >= T.amavasya1 && (
      <g transform={`translate(830,1440) scale(${Math.min(1, (t - T.amavasya1) / 0.2)})`}>
        <path d="M -60 -40 L 0 -100 L 60 -40" fill="none" stroke="#E63946" strokeWidth={14} strokeLinecap="round" />
      </g>
    )}
  </DiwaliWorld>
);

const ReHook: React.FC<{ t: number }> = ({ t }) => {
  const sh = shake(t - T.kya, 22);
  return (
    <DiwaliWorld cam={camAt(540 + sh[0], 960 + sh[1], 1.0)} t={t} room="board" dim={0.25}>
      <Board t={t} y={1430} stamp={5} wobble mood="flat" />
    </DiwaliWorld>
  );
};

const Clear: React.FC<{ t: number }> = ({ t }) => (
  <DiwaliWorld cam={camAt(540, 960, 1.0)} t={t} room="board">
    <Board t={t} y={1430} stamp={5} ticks={[t >= T.patakhe ? t - T.patakhe : -1, t >= T.chai ? t - T.chai : -1]} />
  </DiwaliWorld>
);

const Pocket: React.FC<{ t: number }> = ({ t }) => {
  const s = 1.0;
  const px = 540 + 70;
  const py = FLOOR + 8 - 360 * s;
  return (
    <DiwaliWorld cam={camAt(540, keys(t - T.aur3, [[0, 820], [3, 860]]), keys(t - T.aur3, [[0, 1.0], [3, 1.08]]))} t={t} room="puja">
      <Character kind="golu" colors={MAMA} x={540} y={FLOOR + 8} s={s} t={t} phase={1} pose={t >= T.sikke ? { armF: 20, armB: 150, mouth: "worried", brows: 22, sweat: true, look: [0.4, 0.6] } : { armF: 20, mouth: "flat", look: [0, 0] }} />
      <rect x={px - 50} y={py - 30} width={100} height={90} rx={12} fill="#E9D7B4" stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => {
        const at = T.sikke + i * 0.14;
        if (t < at) return null;
        const dt = t - at;
        const vx = (i - 2) * 160;
        const cx = px + vx * dt;
        const cy = Math.min(py - 40 - 700 * dt + 1500 * dt * dt, FLOOR - 10 - i * 4);
        const landed = cy >= FLOOR - 10 - i * 4;
        return (
          <g key={i} transform={`translate(${cx},${cy})`}>
            <ellipse rx={landed ? 34 : 34 * Math.abs(Math.cos(dt * 14))} ry={landed ? 12 : 34} fill="#E5E7EB" stroke={INK} strokeWidth={6} />
          </g>
        );
      })}
    </DiwaliWorld>
  );
};

const Diyas: React.FC<{ t: number }> = ({ t }) => (
  <DiwaliWorld cam={camAt(540, 1150, 1.0)} t={t} room="puja">
    {Array.from({ length: 5 }).map((_, i) => {
      const at = T.to + 0.3 + i * 0.25;
      return t >= at ? <Diya key={i} x={140 + i * 200} y={1380} t={t} s={1.4} i={i} /> : (
        <g key={i} transform={`translate(${140 + i * 200},1380) scale(1.4)`}>
          <path d="M -50 -24 Q 0 26 50 -24 Z" fill="#7A3B1A" stroke={INK} strokeWidth={6} />
        </g>
      );
    })}
  </DiwaliWorld>
);

const Mela: React.FC<{ t: number; outro?: boolean }> = ({ t, outro }) => {
  const wave = outro && t > T.karo2 + 0.4;
  return (
    <DiwaliWorld cam={camAt(outro ? 380 : 540, outro ? 700 : 560, outro ? 1.0 : 0.9)} t={t} room="puja">
      <Character kind="kid" colors={BUNTY} x={outro ? 180 : 540} y={FLOOR + 8} s={0.95} t={t} phase={4} pose={wave ? { armF: 150 + Math.sin(t * 12) * 18, mouth: "grin", brows: 10 } : outro ? { armF: 40, armB: 150, mouth: "grin", look: [0.4, -0.6], brows: 12 } : t < T.sahi3 ? { armF: 150, mouth: "o", brows: 18, look: [0, -0.9] } : { armF: 60, armB: 150, mouth: "grin", brows: 10, look: [0.5, -0.4] }} />
    </DiwaliWorld>
  );
};

const MysteryBox: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  if (t < at) return null;
  const p = Math.min(1, (t - at) / 0.2);
  return (
    <svg width={380} height={340} style={{ position: "absolute", left: 350, top: 380, transform: `scale(${p}) rotate(${Math.sin(t * 16) * 5}deg)` }} viewBox="0 0 380 340">
      <rect x={20} y={90} width={340} height={230} rx={20} fill="#8E44AD" stroke={INK} strokeWidth={12} />
      <rect x={0} y={50} width={380} height={70} rx={16} fill="#A569BD" stroke={INK} strokeWidth={12} transform={`rotate(${Math.sin(t * 10) * 4} 190 85)`} />
      <rect x={165} y={50} width={50} height={270} fill="#FFC233" stroke={INK} strokeWidth={8} />
      <text x={190} y={270} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={150} fill="#FFE14D" stroke={INK} strokeWidth={10} paintOrder="stroke">?</text>
    </svg>
  );
};

const Bubble: React.FC<{ t: number; at: number; y: number }> = ({ t, at, y }) => {
  if (t < at) return null;
  const p = Math.min(1, (t - at) / 0.2);
  const b = Math.abs(Math.sin((t - at) * 6)) * 14;
  return (
    <svg width={190} height={170} style={{ position: "absolute", left: 60, top: y - b, transform: `scale(${p})` }} viewBox="0 0 190 170">
      <path d="M 20 20 L 170 20 Q 180 20 180 30 L 180 110 Q 180 120 170 120 L 80 120 L 40 160 L 50 120 L 20 120 Q 10 120 10 110 L 10 30 Q 10 20 20 20 Z" fill="#fff" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      {[55, 95, 135].map((x, i) => <circle key={x} cx={x} cy={70 - Math.max(0, Math.sin(t * 8 - i)) * 8} r={12} fill={INK} />)}
    </svg>
  );
};

const CalendarCard: React.FC<{ t: number }> = ({ t }) => {
  const p = Math.min(1, (t - T.par1) / 0.25);
  return (
    <div style={{ position: "absolute", left: 140, top: 380, width: 800, transform: `scale(${p}) rotate(-2deg)` }}>
      <div style={{ background: "#fff", border: `10px solid ${INK}`, borderRadius: 26, overflow: "hidden", boxShadow: "0 12px 0 rgba(26,16,48,0.45)", fontFamily: "Poppins", fontWeight: 800, textAlign: "center" }}>
        <div style={{ background: "#E63946", color: "#fff", fontSize: 56, padding: "14px 0" }}>KARTIK MAAS</div>
        <div style={{ fontSize: 84, color: INK, padding: "18px 0 0" }}>AMAVASYA</div>
        {t >= T.amavasya1 && <div style={{ fontSize: 84, color: "#2A9D8F", padding: "0 0 18px", transform: `scale(${Math.min(1, (t - T.amavasya1) / 0.15)})` }}>= DIWALI</div>}
      </div>
    </div>
  );
};

// ================================================================ sound
type Sfx = [number, string, number];
const SFX: Sfx[] = [
  [0, "slam", 0.24], [0.1, "thud", 0.2], [0.05, "sparkle", 0.12],
  [T.bee, "ding", 0.18], [T.bee, "sparkle", 0.18],
  ...CUTS.slice(1).map((c): Sfx => [c - 0.08, "whoosh", 0.2]),
  [T.chaand1, "pop", 0.2],
  [T.par1, "pop", 0.2], ...[0, 1, 2, 3, 4].map((i): Sfx => [T.par1 + 0.3 + i * 0.25, "tick", 0.2]), [T.amavasya1, "ding", 0.18],
  [T.nahi1, "pop", 0.3], [T.nahi1, "buzzer", 0.08],
  [T.kya, "slam", 0.28],
  [T.patakhe, "ding", 0.18], [T.chai, "ding", 0.18], [T.sahi2, "pop", 0.2],
  ...[0, 1, 2, 3, 4].map((i): Sfx => [T.sikke + i * 0.14, "click", 0.22]), [T.nikle2, "pop", 0.22], [T.nikle2 + 0.2, "buzzer", 0.08],
  ...[0, 1, 2, 3, 4].map((i): Sfx => [T.to + 0.3 + i * 0.25, "sparkle", 0.12]), [T.diye, "pop", 0.22],
  [T.agli, "pop", 0.22], [T.agli, "thud", 0.12],
  [T.sahi3, "pop", 0.2], [T.comment, "pop", 0.22],
  [T.follow, "pop", 0.22], [T.karo2, "click", 0.3], [T.karo2 + 0.05, "ding", 0.15],
];
const musicVol = makeMusicVol(WORDS, FPS);

// ================================================================ composition
export const DiwaliAnswer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const scene = CUTS.filter((c) => t >= c).length - 1;
  const c = { t, fps };
  const view = [
    <Hook t={t} key="0" />, <BalconyReplay t={t} key="1" />, <Calendar t={t} key="2" />, <BalconyReplay t={t} popAt={T.nahi1 - 0.1} tiltFrom={T.nahi1 + 0.2} key="3" />,
    <ReHook t={t} key="4" />, <Clear t={t} key="5" />, <Pocket t={t} key="6" />, <Diyas t={t} key="7" />, <Mela t={t} key="8" />, <Mela t={t} outro key="9" />,
  ][scene];
  const tiles = [
    { l: "A", tx: "KAMLA CHACHI", col: "#E63946" },
    { l: "B", tx: "PRAMOD MAMA", col: "#1D8BD1" },
    { l: "C", tx: "BUNTY", col: "#2A9D8F" },
    { l: "D", tx: "BAHAR KA CHOR", col: "#8E44AD" },
  ];
  return (
    <AbsoluteFill style={{ background: "#0E1433" }}>
      {view}
      {scene === 0 && (
        <>
          <Chip {...c} at={-1} pulseAt={T.bee} y={100} size={110} text="JAWAB: B!" bg="#2ECC71" color="#FFFFFF" rot={-3} />
          <Chip {...c} at={-1} y={255} size={60} text="CHOR: PRAMOD MAMA" bg="#FF5A5F" color="#FFFFFF" rot={2} />
          {tiles.map((tl, i) => (
            <Tile key={tl.l} {...c} at={tl.l === "B" ? -0.12 : -1} letter={tl.l} text={tl.tx} color={tl.col} x={60} y={370 + i * 92} w={840} h={82}
              glow={tl.l === "B"} cross={tl.l === "B" ? 0 : Math.min(1, Math.max(0, (t + 0.1 - i * 0.15) / 0.5))} />
          ))}
        </>
      )}
      {scene === 1 && <Chip {...c} at={T.chaand1} y={150} size={88} text={'"POORA CHAAND?"'} bg="#FFFFFF" />}
      {scene === 2 && (
        <>
          <Chip {...c} at={T.amavasya1} y={150} size={84} text="DIWALI = AMAVASYA" bg="#FFE14D" />
          <CalendarCard t={t} />
        </>
      )}
      {scene === 3 && <Chip {...c} at={T.nahi1} y={150} size={96} text="CHAAND HI NAHI!" bg="#FF5A5F" color="#FFFFFF" slam />}
      {scene === 4 && <Chip {...c} at={T.kya} y={170} size={110} text="BAAKI DO?" bg="#FFE14D" slam />}
      {scene === 5 && <Chip {...c} at={T.sahi2} y={170} size={84} text={"DONO KI BAAT\nSAHI"} bg="#2ECC71" color="#FFFFFF" />}
      {scene === 6 && <Chip {...c} at={T.nikle2} y={170} size={96} text="5 SIKKE MILE!" bg="#FF5A5F" color="#FFFFFF" slam />}
      {scene === 7 && <Chip {...c} at={T.diye} y={300} size={90} text={"CHAAND NAHI,\nDIYE!"} bg="#FFE14D" />}
      {scene === 8 && (
        <>
          <Chip {...c} at={T.agli} y={140} size={80} text={"NEXT REEL:\nNAYI PAHELI"} bg="#FFE14D" />
          <MysteryBox t={t} at={T.agli} />
          <Chip {...c} at={T.sahi3} until={T.comment} y={740} x={70} size={60} text="SAHI THA?" bg="#FFFFFF" />
          <Chip {...c} at={T.comment} y={740} x={270} size={60} text="COMMENT KARO" bg="#FFFFFF" />
          <Bubble t={t} at={T.comment} y={730} />
        </>
      )}
      {scene === 9 && (
        <>
          <Chip {...c} at={T.aur4} y={200} size={80} text={"AISI AUR\nPAHELIYAN"} bg="#FFE14D" />
          <Chip {...c} at={T.follow} y={990} x={450} size={50} text="@DAILY.RIDDLES.12" bg="#FFFFFF" rot={0} />
          <FollowButton {...c} at={T.follow} tap={T.karo2} x={470} y={1120} />
        </>
      )}
      <Finish frame={frame} vignette={0.5} />
      <Html5Audio src={staticFile("voice/diwali_answer.wav")} volume={1} />
      <Html5Audio src={staticFile("music/loop.wav")} loop volume={musicVol} />
      {SFX.map(([s, f, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(s * fps))} durationInFrames={Math.round(2 * fps)} layout="none">
          <Html5Audio src={staticFile(`sfx/${f}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

