// CanteenAnswer (Part 2 of CanteenRupee). Times come from words.json (snapshot of public/words.json for this voice).
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadPoppins } from "../../lib/fonts";
import { Character, INK } from "../../lib/cartoon";
import { clamp, smooth } from "../../lib/physics";
import { Cam, Chip, Finish, FollowButton, shake, Tile } from "../../lib/ui";
import { makeMusicVol, makeW } from "../../lib/scene";
import { CanteenWorld, Coin, FEET, Note, TABLE_Y } from "../CanteenRupee/CanteenWorld";
import wordsData from "./words.json";

loadPoppins();

const WORDS = wordsData.words as { word: string; start: number; end: number }[];
const W = makeW(WORDS);
const FPS = 30;
export const CANTEEN_ANSWER_DURATION = Math.ceil((wordsData.duration + 2) * FPS);

const T = {
  C: W("सी"), dosto1: W("दोस्तों"), chauvan1: W("चौवन"), in: W("इन"), pachas: W("पचास"), galle: W("गल्ले"), jeb: W("जेब"),
  yaani: W("यानी"), andar: W("अंदर"), par: W("पर"), kaise: W("कैसे"), chauvan4: W("चौवन", 4), chhah: W("छह"), saath2: W("साठ", 2),
  chauvan5: W("चौवन", 5), chaal: W("चाल"), agli: W("अगली"), sahi2: W("सही", 2), comment: W("कमेंट"), aur3: W("और", 3),
  follow: W("फ़ॉलो"), karo2: W("करो", 2),
};
const CUTS = [0, T.dosto1, T.in, T.yaani, T.par, T.chauvan4, T.chauvan5, T.agli, T.aur3];
const camAt = (cx: number, cy: number, s: number): Cam => ({ x: cx - 540, y: cy - 960, s });
const BUNTY = { top: "#FB8500", bottom: "#F4F1E8" };
const MUNNA = { top: "#2A9D8F", bottom: "#3B4A6B" };
const FRIEND_X = [230, 540, 850];

const Friends: React.FC<{ t: number; mouth?: "smile" | "o" | "worried" | "grin" | "flat"; look?: [number, number]; arms?: number }> = ({ t, mouth = "smile", look = [0, 0], arms = 20 }) => (
  <g>
    <Character kind="pappu" x={FRIEND_X[0]} y={FEET} s={0.8} t={t} pose={{ armF: arms, armB: arms, mouth, look, brows: mouth === "o" ? 18 : 4 }} />
    <Character kind="golu" x={FRIEND_X[1]} y={FEET} s={0.8} t={t} phase={2} pose={{ armF: arms, armB: arms, mouth, look, brows: mouth === "o" ? 18 : 4 }} />
    <Character kind="kid" colors={BUNTY} x={FRIEND_X[2]} y={FEET} s={0.8} t={t} phase={4} pose={{ armF: arms, armB: arms, mouth, look, brows: mouth === "o" ? 18 : 4 }} />
  </g>
);

const Pile: React.FC<{ x: number; y: number; label: string; s?: number }> = ({ x, y, label, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[0, 1, 2, 3].map((i) => <Note key={i} x={(i % 2) * 14 - 7} y={-i * 14} v={i % 2 ? 10 : 20} rot={(i - 1.5) * 6} s={0.8} />)}
    <rect x={-60} y={-130} width={120} height={60} rx={16} fill="#FFE14D" stroke={INK} strokeWidth={6} />
    <text x={0} y={-86} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={42} fill={INK}>{label}</text>
  </g>
);

// ================================================================ scenes
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const crack = clamp((t + 0.15) / 0.8);
  return (
    <CanteenWorld cam={camAt(540, 1000, 1.0)} t={t}
      back={<Friends t={t} mouth="o" look={[0, -0.5]} arms={60} />}
      front={
        <g transform={`translate(540,${TABLE_Y + 140})`}>
          {[-1, 1].map((side) => (
            <g key={side} transform={`translate(${side * crack * 120},${crack * crack * 300}) rotate(${side * crack * 40})`} opacity={1 - smooth((crack - 0.6) / 0.4)}>
              <path d={side < 0 ? "M -150 -60 L 8 -60 L -12 -10 L 10 20 L -8 60 L -150 60 Z" : "M 8 -60 L 150 -60 L 150 60 L -8 60 L 10 20 L -12 -10 Z"} fill="#7BD389" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
              <text x={side * 70} y={30} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={86} fill={INK}>{side < 0 ? "5" : "8"}</text>
            </g>
          ))}
        </g>
      }
    />
  );
};

const Merge: React.FC<{ t: number }> = ({ t }) => {
  const u = smooth((t - (T.chauvan1 - 0.5)) / 0.5);
  return (
    <CanteenWorld cam={camAt(540, 1060, 1.15)} t={t}
      back={<Friends t={t} mouth="smile" look={[0, 0.7]} />}
      front={
        <>
          {u < 1 && FRIEND_X.map((fx) => <Pile key={fx} x={fx + (540 - fx) * u} y={TABLE_Y + 130} label="18" s={0.85} />)}
          {u >= 1 && <Pile x={540} y={TABLE_Y + 130} label="54" s={1.05} />}
        </>
      }
    />
  );
};

const Split: React.FC<{ t: number }> = ({ t }) => {
  const u50 = smooth((t - (T.galle - 0.3)) / 0.5);
  const u4 = smooth((t - (T.jeb - 0.3)) / 0.4);
  const cash: [number, number] = [740, 1010];
  const pocket: [number, number] = [230, 1150];
  return (
    <CanteenWorld cam={camAt(520, 1000, 1.0)} t={t} counterX={820}
      back={
        <>
          <Character kind="shambhu" x={860} y={FEET - 170} s={0.85} t={t} phase={3} pose={{ armF: u50 >= 1 ? 150 : 30, mouth: u50 >= 1 ? "grin" : "smile", look: [-1, 0.3] }} />
          <g transform={`translate(${cash[0]},${cash[1]})`}>
            <rect x={-70} y={-60} width={140} height={60} rx={8} fill="#5A5266" stroke={INK} strokeWidth={6} />
            <rect x={-40} y={-66} width={80} height={10} fill={INK} />
            <text x={0} y={-18} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={26} fill="#FFE14D">GALLA</text>
          </g>
        </>
      }
      front={
        <>
          <Character kind="kid" colors={MUNNA} x={200} y={FEET + 60} s={0.8} t={t} phase={5} pose={{ armF: 30, armB: 30, mouth: u4 >= 1 ? "grin" : "smile", look: [1, 0], brows: u4 >= 1 ? 14 : 0 }} />
          {t < T.galle - 0.3 && <Pile x={540} y={TABLE_Y + 130} label="54" s={1.05} />}
          {t >= T.galle - 0.3 && u50 < 1 && <Pile x={540 + (cash[0] - 540) * u50} y={TABLE_Y + 130 + (cash[1] - 60 - TABLE_Y + 16) * u50 - Math.sin(u50 * Math.PI) * 200} label="50" s={1 - u50 * 0.5} />}
          {t >= T.galle - 0.3 && t < T.jeb - 0.3 && <Pile x={540} y={TABLE_Y + 130} label="4" s={0.7} />}
          {t >= T.jeb - 0.3 && u4 < 1 && <Pile x={540 + (pocket[0] - 540) * u4} y={TABLE_Y + 130 + (pocket[1] - TABLE_Y + 16) * u4 - Math.sin(u4 * Math.PI) * 160} label="4" s={0.7 * (1 - u4 * 0.5)} />}
        </>
      }
    />
  );
};

const Bracket: React.FC<{ t: number }> = ({ t }) => (
  <CanteenWorld cam={camAt(540, 1060, 1.15)} t={t}
    back={<Friends t={t} mouth={t >= T.andar ? "grin" : "o"} look={[0, -0.8]} arms={t >= T.andar ? 90 : 30} />}
  />
);

const ReHook: React.FC<{ t: number }> = ({ t }) => {
  const sh = shake(t - T.kaise, 24);
  return (
    <CanteenWorld cam={camAt(540 + sh[0], 980 + sh[1], 1.12)} t={t} dim={0.25}
      back={<Friends t={t} mouth="worried" look={[0, -0.7]} arms={150} />}
      front={<Pile x={540} y={TABLE_Y + 130} label="54" s={1.05} />}
    />
  );
};

const AddBack: React.FC<{ t: number }> = ({ t }) => {
  const done = t >= T.saath2;
  return (
    <CanteenWorld cam={camAt(540, 1060, 1.15)} t={t}
      back={<Friends t={t} mouth={done ? "grin" : "smile"} look={[0, 0.7]} arms={done ? 160 : 20} />}
      front={
        <>
          <Pile x={540} y={TABLE_Y + 130} label={done ? "60" : "54"} s={1.05} />
          {[0, 1, 2].map((i) => {
            const at = T.chhah + i * 0.15;
            const u = clamp((t - at) / 0.4);
            if (u >= 1) return null;
            const fx = FRIEND_X[i] + 70;
            return <Coin key={i} x={fx + (540 - fx) * u} y={TABLE_Y - 20 + u * 150 - Math.sin(u * Math.PI) * 50} spin={Math.cos(u * 18)} s={0.8} />;
          })}
          {done && (
            <g transform={`translate(720,${TABLE_Y + 90}) scale(${Math.min(1, (t - T.saath2) / 0.15)})`}>
              <circle r={56} fill="#2ECC71" stroke={INK} strokeWidth={7} />
              <path d="M -26 0 L -6 22 L 28 -20" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </>
      }
    />
  );
};

const Trick: React.FC<{ t: number }> = ({ t }) => (
  <CanteenWorld cam={camAt(540, 1060, 1.15)} t={t}
    back={<Friends t={t} mouth="grin" look={[0, -0.6]} arms={t >= T.chaal ? 160 : 40} />}
  />
);

const Outro: React.FC<{ t: number; tease?: boolean }> = ({ t, tease }) => {
  const wave = !tease && t > T.karo2 + 0.4;
  return (
    <CanteenWorld cam={camAt(tease ? 540 : 380, tease ? 820 : 760, 1.0)} t={t} table={!tease}
      back={tease ? null : <Character kind="pappu" x={200} y={FEET} s={0.95} t={t} pose={wave ? { armF: 150 + Math.sin(t * 12) * 18, mouth: "grin", brows: 10 } : { armF: 40, armB: 150, mouth: "grin", look: [0.4, -0.6], brows: 12 }} />}
      front={tease ? <Character kind="pappu" x={540} y={1560} s={0.95} t={t} pose={t < T.sahi2 ? { armF: 150, mouth: "o", brows: 18, look: [0, -0.9] } : { armF: 60, armB: 150, mouth: "grin", brows: 10, look: [0.5, -0.4] }} /> : null}
    />
  );
};

// ================================================================ screen-space props
const Equation: React.FC<{ t: number; at: number; glowAt: number }> = ({ t, at, glowAt }) => {
  if (t < at) return null;
  const p = Math.min(1, (t - at) / 0.25);
  const glow = t >= glowAt ? 0.6 + Math.sin(t * 8) * 0.3 : 0;
  return (
    <div style={{ position: "absolute", left: 90, top: 420, width: 900, transform: `scale(${p})`, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, fontFamily: "Poppins", fontWeight: 800, fontSize: 120, color: "#fff", WebkitTextStroke: `12px ${INK}`, paintOrder: "stroke fill" }}>
      <span>54</span><span>=</span><span>50</span><span>+</span>
      <span style={{ color: "#FFE14D", padding: "0 18px", borderRadius: 30, boxShadow: glow ? `0 0 ${50 * glow}px ${20 * glow}px rgba(255,225,77,0.9)` : "none", border: `10px solid ${INK}`, background: "#FF5A5F", WebkitTextStroke: `10px ${INK}` }}>4</span>
    </div>
  );
};

const Compare: React.FC<{ t: number }> = ({ t }) => {
  const p = Math.min(1, (t - T.chauvan5) / 0.25);
  const rows = [
    { txt: "54 + 4 = 58", ok: false, at: T.chauvan5 },
    { txt: "54 + 6 = 60", ok: true, at: T.chauvan5 + 0.5 },
  ];
  return (
    <div style={{ position: "absolute", left: 110, top: 300, width: 860, transform: `scale(${p})`, display: "flex", flexDirection: "column", gap: 26 }}>
      {rows.map((r) => t >= r.at && (
        <div key={r.txt} style={{ display: "flex", alignItems: "center", gap: 24, background: "#fff", border: `9px solid ${INK}`, borderRadius: 28, padding: "10px 28px", boxShadow: "0 12px 0 rgba(26,16,48,0.45)" }}>
          <div style={{ fontFamily: "Poppins", fontWeight: 800, fontSize: 96, color: INK, textDecoration: r.ok ? "none" : "line-through", textDecorationColor: "#E63946", textDecorationThickness: 12, flex: 1 }}>{r.txt}</div>
          <svg width={110} height={110} viewBox="-55 -55 110 110">
            <circle r={50} fill={r.ok ? "#2ECC71" : "#E63946"} stroke={INK} strokeWidth={7} />
            {r.ok ? <path d="M -24 0 L -6 20 L 26 -18" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M -20 -20 L 20 20 M 20 -20 L -20 20" stroke="#fff" strokeWidth={12} strokeLinecap="round" />}
          </svg>
        </div>
      ))}
    </div>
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

// ================================================================ sound
type Sfx = [number, string, number];
const SFX: Sfx[] = [
  [0, "slam", 0.22], [0.1, "buzzer", 0.08], [0.2, "thud", 0.18], [0.05, "sparkle", 0.12],
  [T.C, "ding", 0.18], [T.C, "sparkle", 0.18],
  ...CUTS.slice(1).map((c): Sfx => [c - 0.08, "whoosh", 0.2]),
  [T.chauvan1 - 0.5, "whoosh", 0.12], [T.chauvan1, "pop", 0.22],
  [T.galle - 0.3, "whoosh", 0.12], [T.galle + 0.2, "ding", 0.18], [T.galle, "pop", 0.2],
  [T.jeb - 0.3, "whoosh", 0.1], [T.jeb + 0.1, "click", 0.22], [T.jeb, "pop", 0.2],
  [T.yaani, "pop", 0.22], [T.andar, "sparkle", 0.18],
  [T.kaise, "slam", 0.28],
  ...[0, 1, 2].map((i): Sfx => [T.chhah + i * 0.15 + 0.35, "click", 0.24]), [T.saath2, "ding", 0.2], [T.saath2, "pop", 0.22],
  [T.chauvan5, "buzzer", 0.08], [T.chauvan5 + 0.5, "ding", 0.18], [T.chaal, "pop", 0.22],
  [T.agli, "pop", 0.22], [T.agli, "thud", 0.12],
  [T.sahi2, "pop", 0.2], [T.comment, "pop", 0.22],
  [T.follow, "pop", 0.22], [T.karo2, "click", 0.3], [T.karo2 + 0.05, "ding", 0.15],
];
const musicVol = makeMusicVol(WORDS, FPS);

// ================================================================ composition
export const CanteenAnswer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const scene = CUTS.filter((c) => t >= c).length - 1;
  const c = { t, fps };
  const view = [<Hook t={t} key="0" />, <Merge t={t} key="1" />, <Split t={t} key="2" />, <Bracket t={t} key="3" />, <ReHook t={t} key="4" />, <AddBack t={t} key="5" />, <Trick t={t} key="6" />, <Outro t={t} tease key="7" />, <Outro t={t} key="8" />][scene];
  const tiles = [
    { l: "A", tx: "MUNNA KI JEB", col: "#E63946" },
    { l: "B", tx: "LALLAN NE RAKHE", col: "#1D8BD1" },
    { l: "C", tx: "JODD HI GALAT", col: "#2A9D8F" },
    { l: "D", tx: "RASTE MEIN GIRE", col: "#8E44AD" },
  ];
  return (
    <AbsoluteFill style={{ background: "#CFE8D5" }}>
      {view}
      {scene === 0 && (
        <>
          <Chip {...c} at={-1} pulseAt={T.C} y={100} size={110} text="JAWAB: C!" bg="#2ECC71" color="#FFFFFF" rot={-3} />
          <Chip {...c} at={-1} y={255} size={62} text="KUCH GAAYAB NAHI" bg="#FFE14D" rot={2} />
          {tiles.map((tl, i) => (
            <Tile key={tl.l} {...c} at={tl.l === "C" ? -0.12 : -1} letter={tl.l} text={tl.tx} color={tl.col} x={60} y={370 + i * 92} w={840} h={82}
              glow={tl.l === "C"} cross={tl.l === "C" ? 0 : Math.min(1, Math.max(0, (t + 0.1 - i * 0.15) / 0.5))} />
          ))}
        </>
      )}
      {scene === 1 && <Chip {...c} at={T.chauvan1} y={150} size={96} text="KUL DIYE: 54" bg="#FFFFFF" />}
      {scene === 2 && (
        <>
          <Chip {...c} at={T.pachas} until={T.jeb} y={150} size={92} text="50 GALLE MEIN" bg="#FFE14D" />
          <Chip {...c} at={T.jeb} y={150} size={92} text="4 MUNNA KI JEB" bg="#FF5A5F" color="#FFFFFF" />
        </>
      )}
      {scene === 3 && (
        <>
          <Chip {...c} at={T.yaani} y={150} size={80} text={"4 TOH 54 KE\nANDAR HI HAI!"} bg="#FFFFFF" />
          <Equation t={t} at={T.yaani + 0.1} glowAt={T.andar} />
        </>
      )}
      {scene === 4 && <Chip {...c} at={T.kaise} y={200} size={104} text="60 KAHAN SE?" bg="#FF5A5F" color="#FFFFFF" slam />}
      {scene === 5 && (
        <>
          <Chip {...c} at={T.chhah} until={T.saath2} y={150} size={92} text="+ 6 WAPAS" bg="#7BD389" />
          <Chip {...c} at={T.saath2} y={150} size={96} text="54 + 6 = 60" bg="#2ECC71" color="#FFFFFF" slam />
        </>
      )}
      {scene === 6 && (
        <>
          <Compare t={t} />
          <Chip {...c} at={T.chaal} y={110} size={84} text="YAHI THI CHAAL!" bg="#FFE14D" />
        </>
      )}
      {scene === 7 && (
        <>
          <Chip {...c} at={T.agli} y={140} size={80} text={"NEXT REEL:\nNAYI PAHELI"} bg="#FFE14D" />
          <MysteryBox t={t} at={T.agli} />
          <Chip {...c} at={T.sahi2} until={T.comment} y={740} x={70} size={60} text="SAHI THA?" bg="#FFFFFF" />
          <Chip {...c} at={T.comment} y={740} x={270} size={60} text="COMMENT KARO" bg="#FFFFFF" />
          <Bubble t={t} at={T.comment} y={730} />
        </>
      )}
      {scene === 8 && (
        <>
          <Chip {...c} at={T.aur3} y={200} size={80} text={"AISI AUR\nPAHELIYAN"} bg="#FFE14D" />
          <Chip {...c} at={T.follow} y={990} x={450} size={50} text="@DAILY.RIDDLES.12" bg="#FFFFFF" rot={0} />
          <FollowButton {...c} at={T.follow} tap={T.karo2} x={470} y={1120} />
        </>
      )}
      <Finish frame={frame} vignette={0.45} />
      <Html5Audio src={staticFile("voice/canteen_answer.wav")} volume={1} />
      <Html5Audio src={staticFile("music/loop.wav")} loop volume={musicVol} />
      {SFX.map(([s, f, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(s * fps))} durationInFrames={Math.round(2 * fps)} layout="none">
          <Html5Audio src={staticFile(`sfx/${f}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
