// TijoriAnswer (Part 2 of TijoriWeight). Times come from words.json (snapshot of public/words.json for this voice).
// The boat's sink depth comes from its load (tijori = 8 bags = SINK px), so the chalk line truly meets the water again.
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadPoppins } from "../../lib/fonts";
import { Character, FlyingNotes, INK } from "../../lib/cartoon";
import { bounceHeight, keys, rand, smooth, squash } from "../../lib/physics";
import { Cam, Chip, Finish, FollowButton, shake, Tile } from "../../lib/ui";
import { makeMusicVol, makeW } from "../../lib/scene";
import { Boat, GhatWorld, GY, Scale, Tijori, WY } from "../TijoriWeight/GhatWorld";
import wordsData from "./words.json";

loadPoppins();

const WORDS = wordsData.words as { word: string; start: number; end: number }[];
const W = makeW(WORDS);
const FPS = 30;
export const TIJORI_ANSWER_DURATION = Math.ceil((wordsData.duration + 2) * FPS);

const T = {
  sahi1: W("सही"), D: W("डी"), pappu: W("पप्पू"), rakhi: W("रखी"), doobi1: W("डूबी"), laal: W("लाल"), nishan1: W("निशान"),
  phir: W("फिर"), utari: W("उतारी"), chadhai: W("चढ़ाईं"), nishan2: W("निशान", 2), par2: W("पर", 2), ruko: W("रुको"),
  kaise: W("कैसे"), naav5: W("नाव", 5), nishan3: W("निशान", 3), ek2: W("एक", 2), aath: W("आठ"), assi: W("अस्सी"), chalis: W("चालीस"),
  daam: W("दाम"), unnees: W("उन्नीस"), agli: W("अगली"), sahi2: W("सही", 2), comment: W("कमेंट"), aur4: W("और", 4),
  follow: W("फ़ॉलो"), karo2: W("करो", 2),
};
const CUTS = [0, T.pappu, T.laal, T.phir, T.par2, T.naav5, T.aath, T.agli, T.aur4];
const camAt = (cx: number, cy: number, s: number): Cam => ({ x: cx - 540, y: cy - 960, s });
const SINK = 60; // px the boat sinks with the tijori (or with 8 bags)
const MARK = 10; // waterline in hull coordinates when loaded (hull origin = WY - 70 + sink)
const BOAT_X = 1600;
const STEP = (i: number): [number, number] => [960 + i * 70 + 60, GY + i * 55];

// bags loaded into the boat over time (0..8)
const bagsIn = (t: number) => Math.max(0, Math.min(8, Math.floor((t - T.chadhai) / ((T.nishan2 - 0.1 - T.chadhai) / 8)) + 1));
const deckY = (sink: number) => WY - 70 + sink - 40;

const BoatBags: React.FC<{ n: number; sink: number; x: number }> = ({ n, sink, x }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const row = i < 5 ? 0 : 1;
      const col = row ? i - 5 : i;
      return (
        <g key={i} transform={`translate(${x - 200 + col * 95 + row * 45},${deckY(sink) - 28 - row * 52})`}>
          <path d="M -46 -26 Q -50 0 -42 28 Q 0 38 42 28 Q 50 0 46 -26 Q 0 -38 -46 -26 Z" fill="#E3CFA2" stroke={INK} strokeWidth={6} />
        </g>
      );
    })}
  </g>
);

// ================================================================ scenes
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const jump = t < 0.6 ? Math.max(0, 220 * (1 - ((t + 0.3) / 0.9) ** 2)) : bounceHeight(t - 0.6, 0, 0.3);
  const again = t > T.D ? bounceHeight(t - T.D, 140, 0.3) : 0;
  const [sx, sy] = STEP(0);
  return (
    <GhatWorld cam={camAt(keys(t, [[0, 1150], [T.pappu, 1200]]), 430, keys(t, [[0, 0.75], [T.pappu, 0.78]]))} t={t} fg={false}
      boat={<><Boat x={BOAT_X} t={t} sink={SINK} mark={MARK} /><Tijori x={BOAT_X - 20} y={deckY(SINK)} s={0.6} /></>}
      front={<Character kind="pappu" x={sx - 60} y={sy + 8} s={0.85} t={t} pose={{ armF: 160, armB: 160, mouth: "grin", brows: 14 }} hop={jump + again} sq={t < 0.6 ? [0.95, 1.06] : squash(t - 0.6, 0.15)} />}
    />
  );
};

const Load: React.FC<{ t: number }> = ({ t }) => {
  const p = smooth((t - (T.rakhi - 0.5)) / 0.6); // tijori travels into the boat
  const landed = t >= T.rakhi + 0.1;
  const sink = landed ? SINK * smooth((t - T.rakhi - 0.1) / (T.doobi1 - T.rakhi)) + Math.sin((t - T.rakhi) * 8) * 6 * Math.exp(-(t - T.rakhi) * 2) : 0;
  const [px, py] = STEP(4);
  const tx = px + 80 + (BOAT_X - 20 - px - 80) * p;
  const ty = py - 60 + (deckY(sink) - py + 60) * p - Math.sin(p * Math.PI) * 220;
  return (
    <GhatWorld cam={camAt(keys(t - T.pappu, [[0, 1420], [4, 1460]]), 1060, 1.0)} t={t} fg={false}
      boat={<><Boat x={BOAT_X} t={t} sink={sink} />{landed && <Tijori x={BOAT_X - 20} y={deckY(sink)} s={0.6} sq={squash(t - T.rakhi - 0.1, 0.15)} />}</>}
      front={
        <>
          {!landed && <Tijori x={tx} y={ty} s={0.6} rot={p * 10} />}
          <Character kind="pappu" x={px - 80} y={py + 8} s={0.8} t={t} pose={t < T.rakhi ? { armF: 90 + p * 40, armB: 60, mouth: "flat", brows: 6, look: [1, 0] } : { armF: 40, mouth: t > T.doobi1 ? "o" : "smile", brows: 14, look: [1, 0.4] }} />
          {t > T.rakhi && (
            <g opacity={Math.min(1, (t - T.rakhi) / 0.3)}>
              <line x1={BOAT_X + 360} y1={WY - 160} x2={BOAT_X + 360} y2={WY - 40} stroke="#E63946" strokeWidth={16} />
              <path d={`M ${BOAT_X + 330} ${WY - 60} L ${BOAT_X + 390} ${WY - 60} L ${BOAT_X + 360} ${WY - 10} Z`} fill="#E63946" stroke={INK} strokeWidth={5} />
            </g>
          )}
          {landed && t - T.rakhi < 0.8 && Array.from({ length: 10 }).map((_, i) => {
            const dt = t - T.rakhi - 0.1;
            const a = -Math.PI * (0.15 + 0.7 * rand(i));
            return <circle key={i} cx={BOAT_X + (rand(i + 3) - 0.5) * 500 + Math.cos(a) * 400 * dt} cy={WY - 10 + Math.sin(a) * 600 * dt + 1500 * dt * dt} r={12} fill="#BEE6FA" stroke={INK} strokeWidth={3} />;
          })}
        </>
      }
    />
  );
};

const Chalk: React.FC<{ t: number }> = ({ t }) => {
  const prog = smooth((t - (T.laal + 0.2)) / 1.4);
  const hullY = WY - 70 + SINK;
  const x0 = BOAT_X - 240, x1 = BOAT_X + 240;
  const cx = x0 + (x1 - x0) * prog;
  return (
    <GhatWorld cam={camAt(BOAT_X, 1350, 1.35)} t={t} fg={false}
      boat={<><Boat x={BOAT_X} t={0} sink={SINK} /><Tijori x={BOAT_X - 20} y={deckY(SINK)} s={0.6} /></>}
      front={
        <>
          <line x1={x0} y1={hullY + MARK} x2={cx} y2={hullY + MARK} stroke="#FF3B3B" strokeWidth={10} strokeDasharray="30 14" />
          {prog < 1 && (
            <g transform={`translate(${cx},${hullY + MARK - 8}) rotate(-35)`}>
              <rect x={-8} y={-70} width={16} height={70} rx={6} fill="#FF3B3B" stroke={INK} strokeWidth={5} />
              <circle cx={0} cy={-90} r={34} fill="#C98B5B" stroke={INK} strokeWidth={7} />
            </g>
          )}
        </>
      }
    />
  );
};

const Swap: React.FC<{ t: number }> = ({ t }) => {
  const lift = smooth((t - T.utari) / 0.6); // tijori out
  const out = Math.max(0, 1 - smooth((t - T.utari) / 0.8)); // boat rises
  const n = t >= T.chadhai ? bagsIn(t) : 0;
  const sink = SINK * out + (SINK / 8) * n * (t >= T.chadhai ? 1 : 0) + Math.sin(t * 9) * 2;
  const [px, py] = STEP(4);
  const tx = BOAT_X - 20 + (px + 60 - BOAT_X + 20) * lift;
  const ty = deckY(SINK * out) + (py - deckY(SINK * out)) * lift - Math.sin(lift * Math.PI) * 220;
  const done = t >= T.nishan2;
  return (
    <GhatWorld cam={camAt(1440, 1060, 1.0)} t={t} fg={false}
      boat={<><Boat x={BOAT_X} t={t} sink={sink} mark={MARK} /><BoatBags n={n} sink={sink} x={BOAT_X} />{lift < 1 && t < T.utari + 0.6 && <Tijori x={tx} y={ty} s={0.6} />}</>}
      front={
        <>
          {lift >= 1 || t >= T.utari + 0.6 ? <Tijori x={px + 60} y={py} s={0.6} /> : null}
          <Character kind="pappu" x={px - 120} y={py + 8} s={0.8} t={t} pose={t < T.chadhai ? { armF: 120, mouth: "flat", look: [1, 0] } : done ? { armF: 160, armB: 160, mouth: "grin", brows: 14 } : { armF: 60 + Math.abs(Math.sin(t * 8)) * 70, mouth: "smile", look: [1, 0.3] }} hop={done ? bounceHeight(t - T.nishan2, 120, 0.3) : 0} />
          {done && <circle cx={BOAT_X} cy={WY} r={40 + (t - T.nishan2) * 300} fill="none" stroke="#2ECC71" strokeWidth={10} opacity={Math.max(0, 1 - (t - T.nishan2) * 1.5)} />}
        </>
      }
    />
  );
};

const ReHook: React.FC<{ t: number }> = ({ t }) => {
  const sh = shake(t - T.ruko, 26);
  const sh2 = shake(t - T.kaise, 18);
  return (
    <GhatWorld cam={camAt(450 + sh[0] + sh2[0], 620 + sh[1] + sh2[1], keys(t - T.par2, [[0, 0.95], [3, 1.02]]))} t={t} dim={0.35}
      front={
        <>
          <Tijori x={520} y={GY} />
          <Character kind="pappu" x={210} y={GY + 8} s={0.9} t={t} pose={{ armF: 70, mouth: "smile", brows: 8, look: [1, -0.2] }} />
          <Character kind="shambhu" x={820} y={GY + 8} s={0.9} t={t} phase={3} pose={{ armB: 160, mouth: "flat", brows: t > T.ruko ? 22 : 0, look: [-1, 0], tilt: -6 }} />
        </>
      }
    />
  );
};

const Proof: React.FC<{ t: number }> = ({ t }) => (
  <GhatWorld cam={camAt(1825, 1250, 0.75)} t={t} fg={false}
    boat={
      <>
        <Boat x={1450} t={t} sink={SINK} mark={MARK} />
        <Tijori x={1430} y={deckY(SINK)} s={0.6} />
        <Boat x={2200} t={t + 1.3} sink={SINK} mark={MARK} />
        <BoatBags n={8} sink={SINK} x={2200} />
      </>
    }
  />
);

const Weigh: React.FC<{ t: number }> = ({ t }) => {
  const per = (T.chalis - T.aath) / 8;
  const k = Math.min(8, Math.max(0, Math.floor((t - T.aath) / per) + 1));
  const onScale = t >= T.aath && t < T.chalis;
  const hop = onScale ? (1 - ((t - T.aath) % per) / per) : 0;
  const paid = t >= T.daam;
  return (
    <GhatWorld cam={camAt(470, 620, 0.95)} t={t}
      front={
        <>
          <Scale x={380} y={GY} needle={onScale ? 160 + Math.sin(t * 30) * 4 * hop : t >= T.chalis ? 0 : 0} />
          {onScale && (
            <g transform={`translate(380,${GY - 80 - 40 - bounceHeight(((t - T.aath) % per), 80, 0.2)})`}>
              <path d="M -70 -40 Q -76 0 -64 42 Q 0 56 64 42 Q 76 0 70 -40 Q 0 -56 -70 -40 Z" fill="#E3CFA2" stroke={INK} strokeWidth={7} />
            </g>
          )}
          {Array.from({ length: 8 - k }).map((_, i) => (
            <path key={i} transform={`translate(${-30 + (i % 4) * 90},${GY - 40 - Math.floor(i / 4) * 70})`} d="M -46 -26 Q -50 0 -42 28 Q 0 38 42 28 Q 50 0 46 -26 Q 0 -38 -46 -26 Z" fill="#E3CFA2" stroke={INK} strokeWidth={6} />
          ))}
          <Character kind="pappu" x={180} y={GY + 8} s={0.9} t={t} pose={paid ? { armF: 160, armB: 160, holdF: "notes", mouth: "grin", brows: 14 } : { armF: 60, mouth: "smile", look: [1, 0.2] }} hop={paid ? bounceHeight(t - T.unnees, 120, 0.3) : 0} />
          <Character kind="shambhu" x={860} y={GY + 8} s={0.9} t={t} phase={3} pose={paid ? { armB: 90, holdB: t < T.daam + 0.2 ? "notes" : null, mouth: "grin", look: [-1, 0] } : { armB: 30, mouth: "smile", look: [-1, 0.3] }} />
          {paid && <FlyingNotes t={t} t0={T.daam} from={[650, 1000]} to={[300, 1000]} />}
          {t >= T.unnees && <Confetti t={t} t0={T.unnees} x={520} y={360} />}
        </>
      }
    />
  );
};

const Mela: React.FC<{ t: number; outro?: boolean }> = ({ t, outro }) => {
  const wave = outro && t > T.karo2 + 0.4;
  return (
    <GhatWorld cam={camAt(outro ? 400 : 430, outro ? 520 : 440, outro ? 1.0 : 0.85)} t={t}
      front={
        <>
          <Tijori x={620} y={GY} />
          <Character kind="pappu" x={outro ? 180 : 300} y={GY + 8} s={0.95} t={t} pose={wave ? { armF: 150 + Math.sin(t * 12) * 18, mouth: "grin", brows: 10 } : outro ? { armF: 40, armB: 150, mouth: "grin", look: [0.4, -0.6], brows: 12 } : t < T.sahi2 ? { armF: 150, mouth: "o", brows: 18, look: [0, -0.9] } : { armF: 60, armB: 150, mouth: "grin", brows: 10, look: [0.5, -0.4] }} />
        </>
      }
    />
  );
};

const Confetti: React.FC<{ t: number; t0: number; x: number; y: number }> = ({ t, t0, x, y }) => {
  const dt = t - t0;
  if (dt < 0 || dt > 1.6) return null;
  return (
    <g>
      {Array.from({ length: 26 }).map((_, i) => {
        const a = rand(i) * Math.PI * 2;
        const v = 500 + rand(i + 1) * 700;
        const cx = x + Math.cos(a) * v * dt;
        const cy = Math.min(y + 120, y + Math.sin(a) * v * dt * 0.35 - 200 * dt + 500 * dt * dt);
        return <rect key={i} x={cx} y={cy} width={22} height={34} fill={["#E63946", "#FFB703", "#2A9D8F", "#8E44AD", "#1D8BD1"][i % 5]} transform={`rotate(${dt * 700 + i * 40} ${cx} ${cy})`} opacity={1 - smooth((dt - 0.8) / 0.5)} />;
      })}
    </g>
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
const bagTimes = Array.from({ length: 8 }).map((_, i) => T.chadhai + i * ((T.nishan2 - 0.1 - T.chadhai) / 8));
const weighTimes = Array.from({ length: 8 }).map((_, i) => T.aath + i * ((T.chalis - T.aath) / 8));
const SFX: Sfx[] = [
  [0, "slam", 0.22], [0, "ding", 0.18], [0.1, "sparkle", 0.15], [0.6, "thud", 0.18],
  [T.D, "sparkle", 0.2], [T.D, "ding", 0.15],
  ...CUTS.slice(1).map((c): Sfx => [c - 0.08, "whoosh", 0.2]),
  [T.rakhi - 0.5, "whoosh", 0.12], [T.rakhi + 0.1, "splash", 0.2], [T.rakhi + 0.1, "thud", 0.15], [T.doobi1, "pop", 0.22],
  [T.laal + 0.3, "tick", 0.2], [T.laal + 0.6, "tick", 0.2], [T.laal + 0.9, "tick", 0.2], [T.laal + 1.2, "tick", 0.2], [T.nishan1, "pop", 0.22],
  [T.utari, "pop", 0.2], [T.utari + 0.1, "whoosh", 0.12], [T.utari + 0.5, "splash", 0.1],
  [T.chadhai, "pop", 0.2],
  ...bagTimes.map((b): Sfx => [b, "thud", 0.14]),
  [T.nishan2, "ding", 0.22], [T.nishan2, "pop", 0.22],
  [T.ruko, "slam", 0.22], [T.kaise, "slam", 0.28],
  [T.naav5 + 0.1, "pop", 0.2], [T.nishan3, "pop", 0.22], [T.ek2, "ding", 0.18],
  ...weighTimes.map((b): Sfx => [b + 0.08, "tick", 0.2]),
  [T.assi, "pop", 0.22], [T.chalis, "pop", 0.22], [T.daam, "ding", 0.2], [T.unnees, "sparkle", 0.22], [T.unnees, "pop", 0.22],
  [T.agli, "pop", 0.22], [T.agli, "thud", 0.12],
  [T.sahi2, "pop", 0.2], [T.comment, "pop", 0.22],
  [T.follow, "pop", 0.22], [T.karo2, "click", 0.3], [T.karo2 + 0.05, "ding", 0.15],
];
const musicVol = makeMusicVol(WORDS, FPS);

// ================================================================ composition
export const TijoriAnswer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const scene = CUTS.filter((c) => t >= c).length - 1;
  const c = { t, fps };
  const view = [<Hook t={t} key="0" />, <Load t={t} key="1" />, <Chalk t={t} key="2" />, <Swap t={t} key="3" />, <ReHook t={t} key="4" />, <Proof t={t} key="5" />, <Weigh t={t} key="6" />, <Mela t={t} key="7" />, <Mela t={t} outro key="8" />][scene];
  const tiles = [
    { l: "A", tx: "SIZE SE ANDAZA", col: "#E63946" },
    { l: "B", tx: "1 KONA × 4", col: "#1D8BD1" },
    { l: "C", tx: "TOD KE TOLO", col: "#2A9D8F" },
    { l: "D", tx: "NAAV + PAANI KA NISHAN", col: "#8E44AD" },
  ];
  const per = (T.chalis - T.aath) / 8;
  const counted = Math.min(8, Math.max(0, Math.floor((t - T.aath) / per) + 1));
  return (
    <AbsoluteFill style={{ background: "#FFD9A0" }}>
      {view}
      {scene === 0 && (
        <>
          <Chip {...c} at={-1} pulseAt={T.D} y={120} size={112} text="JAWAB: D!" bg="#2ECC71" color="#FFFFFF" rot={-3} />
          <Chip {...c} at={-1} y={290} size={62} text="NAAV WALA TARIKA" bg="#FFE14D" rot={2} />
          {tiles.map((tl, i) => (
            <Tile key={tl.l} {...c} at={tl.l === "D" ? -0.12 : -1} letter={tl.l} text={tl.tx} color={tl.col} x={60} y={420 + i * 112} w={840} h={100}
              glow={tl.l === "D"} cross={tl.l === "D" ? 0 : Math.min(1, Math.max(0, (t + 0.1 - i * 0.15) / 0.5))} />
          ))}
        </>
      )}
      {scene === 1 && <Chip {...c} at={T.doobi1} y={180} size={92} text="NAAV DOOBI" bg="#FFFFFF" />}
      {scene === 2 && <Chip {...c} at={T.nishan1} y={180} size={92} text="LAL NISHAN" bg="#FF5A5F" color="#FFFFFF" />}
      {scene === 3 && (
        <>
          <Chip {...c} at={T.utari} until={T.chadhai} y={170} size={84} text="TIJORI UTAARI" bg="#FFFFFF" />
          <Chip {...c} at={T.chadhai} until={T.nishan2} y={170} size={78} text={"BORIYAN\nCHADHAAO"} bg="#FFE14D" />
          <Chip {...c} at={T.nishan2} y={170} size={92} text="WAHI NISHAN!" bg="#2ECC71" color="#FFFFFF" />
        </>
      )}
      {scene === 4 && <Chip {...c} at={T.kaise} y={230} size={104} text={"BARABAR\nKAISE?"} bg="#FF5A5F" color="#FFFFFF" slam />}
      {scene === 5 && (
        <>
          <Chip {...c} at={T.naav5 + 0.1} y={790} x={170} size={56} text="TIJORI" bg="#FFFFFF" />
          <Chip {...c} at={T.naav5 + 0.1} y={790} x={690} size={56} text="8 BORI" bg="#FFFFFF" />
          <Chip {...c} at={T.nishan3} y={980} x={480} size={110} text="=" bg="#FFE14D" rot={0} />
          <Chip {...c} at={T.ek2} y={180} size={84} text={"NISHAN 1\n= VAZAN 1"} bg="#2ECC71" color="#FFFFFF" />
        </>
      )}
      {scene === 6 && (
        <>
          <Chip {...c} at={T.aath} y={150} x={60} size={76} text={`TOTAL: ${counted * 80} KG`} bg="#FFFFFF" rot={0} />
          <Chip {...c} at={T.assi} until={T.chalis} y={300} x={60} size={72} text="8 × 80 KG" bg="#FFE14D" />
          <Chip {...c} at={T.chalis} until={T.unnees} y={300} x={60} size={80} text="= 640 KG" bg="#2ECC71" color="#FFFFFF" />
          <Chip {...c} at={T.unnees} y={300} size={110} text="RS 19,200!" bg="#2ECC71" color="#FFFFFF" slam />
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
          <Chip {...c} at={T.aur4} y={200} size={80} text={"AISI AUR\nPAHELIYAN"} bg="#FFE14D" />
          <Chip {...c} at={T.follow} y={990} x={450} size={50} text="@DAILY.RIDDLES.12" bg="#FFFFFF" rot={0} />
          <FollowButton {...c} at={T.follow} tap={T.karo2} x={470} y={1120} />
        </>
      )}
      <Finish frame={frame} vignette={0.45} />
      <Html5Audio src={staticFile("voice/tijori_answer.wav")} volume={1} />
      <Html5Audio src={staticFile("music/loop.wav")} loop volume={musicVol} />
      {SFX.map(([s, f, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(s * fps))} durationInFrames={Math.round(2 * fps)} layout="none">
          <Html5Audio src={staticFile(`sfx/${f}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
