// MohallaAnswer (Part 2 of MohallaCup). Times come from words.json (snapshot of public/words.json for this voice).
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadPoppins } from "../../lib/fonts";
import { Character, Dust, INK } from "../../lib/cartoon";
import { bounceHeight, clamp, keys, rand, smooth } from "../../lib/physics";
import { Cam, Chip, Finish, FollowButton, shake, Tile } from "../../lib/ui";
import { makeMusicVol, makeW } from "../../lib/scene";
import { Ball, BAT_END, BOWL_END, CricketWorld, GY, Helmet, HELMET_X, TinBoard } from "../MohallaCup/CricketWorld";
import wordsData from "./words.json";

loadPoppins();

const WORDS = wordsData.words as { word: string; start: number; end: number }[];
const W = makeW(WORDS);
const FPS = 30;
export const MOHALLA_ANSWER_DURATION = Math.ceil((wordsData.duration + 2) * FPS);

const T = {
  A: W("ए"), keeper: W("कीपर"), helmet2: W("हेलमेट", 2), ghaas: W("घास"), aur1: W("और"), throw: W("थ्रो"), takraya: W("टकराया"),
  cricket: W("क्रिकेट"), niyam: W("नियम"), paanch1: W("पाँच"), muft: W("मुफ़्त"), par4: W("पर", 4), kaise: W("कैसे"), teen: W("तीन"),
  paanch2: W("पाँच", 2), aath3: W("आठ", 3), chautha: W("चौथा"), paar: W("पार"), aur3: W("और", 3), kandha: W("कंधा"), ishara: W("इशारा"),
  agli: W("अगली"), sahi2: W("सही", 2), comment: W("कमेंट"), aur4: W("और", 4), follow: W("फ़ॉलो"), karo2: W("करो", 2),
};
const CUTS = [0, T.keeper, T.aur1, T.cricket, T.par4, T.teen, T.chautha, T.aur3, T.agli, T.aur4];
const camAt = (cx: number, cy: number, s: number): Cam => ({ x: cx - 540, y: cy - 960, s });
const RED = { top: "#E63946", bottom: "#F4F1E8" };
const SIR = { top: "#1D4E89", bottom: "#1D4E89", cap: "#FFFFFF" };
const PAPPU_X = BAT_END + 90;

const Spot: React.FC<{ x: number; t: number }> = ({ x, t }) => (
  <g>
    <path d={`M ${x - 40} ${GY - 900} L ${x - 200} ${GY + 30} L ${x + 200} ${GY + 30} L ${x + 40} ${GY - 900} Z`} fill="#FFF3C4" opacity={0.28 + Math.sin(t * 6) * 0.05} />
    <ellipse cx={x} cy={GY + 10} rx={200} ry={40} fill="#FFF3C4" opacity={0.6} />
  </g>
);

const PlusFive: React.FC<{ x: number; y: number; t: number; at: number; s?: number }> = ({ x, y, t, at, s = 1 }) => {
  if (t < at) return null;
  const p = Math.min(1, (t - at) / 0.2);
  const bob = Math.sin(t * 5) * 10;
  return (
    <g transform={`translate(${x},${y + bob}) scale(${p * s})`}>
      <circle r={70} fill="#F2C94C" stroke={INK} strokeWidth={9} />
      <text y={26} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={72} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">+5</text>
    </g>
  );
};

// ================================================================ scenes
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const jump = t < 0.6 ? Math.max(0, 200 * (1 - ((t + 0.3) / 0.9) ** 2)) : bounceHeight(t - 0.6, 0, 0.3);
  const again = t > T.A ? bounceHeight(t - T.A, 140, 0.3) : 0;
  return (
    <CricketWorld cam={camAt(keys(t, [[0, 280], [T.keeper, 300]]), 560, keys(t, [[0, 0.85], [T.keeper, 0.88]]))} t={t}>
      <Spot x={HELMET_X + 20} t={t} />
      <Helmet x={HELMET_X + 20} rot={Math.sin(t * 4) * 12} glow={0.6 + Math.sin(t * 6) * 0.3} />
      <PlusFive x={HELMET_X + 20} y={GY - 240} t={t} at={-1} />
      <Character kind="pappu" x={PAPPU_X + 40} y={GY + 8} s={0.85} t={t} pose={{ armF: 160, armB: 160, holdF: "bat", mouth: "grin", brows: 14 }} hop={jump + again} />
    </CricketWorld>
  );
};

const Drop: React.FC<{ t: number }> = ({ t }) => {
  const dropT = T.ghaas - 0.45;
  const falling = t >= dropT;
  const fy = falling ? GY - bounceHeight(t - dropT, 260, 0.25) : GY - 260;
  return (
    <CricketWorld cam={camAt(220, 760, 1.0)} t={t}>
      <Helmet x={HELMET_X + 40} y={fy} rot={falling ? Math.min(0, -20 + (t - dropT) * 80) : -20} glow={t >= T.ghaas ? 0.7 : 0} />
      {t >= T.ghaas && <ellipse cx={HELMET_X + 40} cy={GY - 50} rx={130 + Math.sin(t * 8) * 6} ry={90} fill="none" stroke="#FF3B3B" strokeWidth={10} strokeDasharray="26 14" />}
      <Character kind="shambhu" colors={RED} x={300} y={GY + 8} s={0.8} t={t} phase={3} pose={falling ? { armB: 60, armF: 30, mouth: "smile", look: [-1, 0.5] } : { armB: 110, armF: 30, mouth: "smile", look: [-1, 0.3] }} />
    </CricketWorld>
  );
};

const SlowMo: React.FC<{ t: number }> = ({ t }) => {
  const t0 = T.throw;
  const t1 = T.takraya - 0.05;
  const u = clamp((t - t0) / (t1 - t0));
  const bx = 1000 - (1000 - (HELMET_X + 60)) * u;
  const by = GY - 260 + u * u * 200;
  const hit = t >= t1;
  const sh = shake(t - t1, 18);
  return (
    <>
      <CricketWorld cam={camAt(360 + sh[0], 860 + sh[1], keys(t, [[T.aur1, 1.0], [t1, 1.15]]))} t={t} fg={false}>
        <Dust x={HELMET_X + 40} y={GY - 10} dt={t - t1} size={0.6} />
        <Helmet x={HELMET_X + 40} rot={hit ? Math.min(30, (t - t1) * 140) : 0} glow={hit ? Math.max(0, 1 - (t - t1)) : 0} />
        <Character kind="shambhu" colors={RED} x={300} y={GY + 8} s={0.8} t={t} phase={3} pose={hit ? { armF: 150, armB: 150, mouth: "grin", brows: 14, look: [-1, 0] } : { armF: 60, armB: 60, mouth: "o", brows: 10, look: [1, -0.2] }} />
        {!hit && t >= t0 && <Ball x={bx} y={by} r={26} trail={[200, -30]} />}
        {hit && <Ball x={HELMET_X + 120 + (t - t1) * 80} y={GY - 22} r={26} />}
      </CricketWorld>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 90, background: "#000" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 90, background: "#000" }} />
    </>
  );
};

const Rule: React.FC<{ t: number }> = ({ t }) => {
  const nod = t > T.paanch1 ? Math.sin((t - T.paanch1) * 10) * 6 * Math.exp(-(t - T.paanch1) * 1.5) : 0;
  return (
    <CricketWorld cam={camAt(1000, 660, 1.0)} t={t}>
      <Character kind="kaka" colors={SIR} x={1000} y={GY + 8} s={0.95} t={t} pose={t >= T.paanch1 ? { armF: 160, armB: 20, mouth: "smile", brows: 10, tilt: nod, look: [0, -0.2] } : { armF: 20, mouth: "flat", brows: 4, look: [-0.3, 0] }} />
    </CricketWorld>
  );
};

const ReHook: React.FC<{ t: number }> = ({ t }) => {
  const sh = shake(t - T.kaise, 24);
  return (
    <CricketWorld cam={camAt(760 + sh[0], 800 + sh[1], keys(t - T.par4, [[0, 0.85], [2.2, 0.9]]))} t={t} dim={0.35}>
      <Character kind="pappu" x={480} y={GY + 8} s={0.85} t={t} pose={{ armF: 165, holdB: "bat", armB: 20, mouth: "worried", brows: 18, sweat: true, look: [0.6, -0.6], tilt: Math.sin(t * 5) * 5 }} />
      <Character kind="golu" x={1040} y={GY + 8} s={0.8} t={t} phase={2} pose={{ armF: 70, armB: 70, holdF: "bat", mouth: "o", brows: 20, look: [-0.6, -0.6] }} />
    </CricketWorld>
  );
};

const Sum: React.FC<{ t: number }> = ({ t }) => {
  const flip = clamp((t - T.aath3 + 0.15) / 0.3);
  const party = t >= T.aath3;
  return (
    <CricketWorld cam={camAt(700, 680, 1.0)} t={t}>
      <TinBoard x={930} label="SCORE" from="3" to="8" flip={flip} />
      <Character kind="pappu" x={430} y={GY + 8} s={0.9} t={t} pose={party ? { armF: 160, armB: 160, holdF: "bat", mouth: "grin", brows: 14 } : { armF: 60, holdF: "bat", mouth: "smile", look: [1, -0.4] }} hop={party ? bounceHeight(t - T.aath3, 140, 0.3) : 0} />
      {party && <Confetti t={t} t0={T.aath3} x={700} y={420} />}
    </CricketWorld>
  );
};

const Freeze: React.FC<{ t: number }> = ({ t }) => {
  const tf = 0; // frozen moment: draw with a fixed time so nobody moves
  const golX = PAPPU_X + 140;
  const papX = BOWL_END - 120;
  const show = t >= T.paar;
  return (
    <>
      <CricketWorld cam={camAt(940, 760, 0.88)} t={tf}>
        <Helmet x={HELMET_X} />
        <Character kind="golu" x={golX} y={GY + 8} s={0.75} t={tf} phase={2} pose={{ armF: 60, holdF: "bat", mouth: "grin", look: [1, 0] }} />
        <Character kind="pappu" x={papX} y={GY + 8} s={0.75} t={tf} pose={{ armF: 60, holdF: "bat", mouth: "grin", look: [-1, 0] }} />
        <line x1={golX + 90} y1={GY - 200} x2={papX - 90} y2={GY - 200} stroke="#FF3B3B" strokeWidth={12} strokeDasharray="34 18" opacity={show ? 1 : 0.4} />
        {[golX + 90, papX - 90].map((x) => <line key={x} x1={x} y1={GY - 260} x2={x} y2={GY - 140} stroke="#FF3B3B" strokeWidth={12} />)}
      </CricketWorld>
      <AbsoluteFill style={{ background: "rgba(40,60,90,0.18)", boxShadow: "inset 0 0 0 18px #fff", pointerEvents: "none" }} />
    </>
  );
};

const Signal: React.FC<{ t: number }> = ({ t }) => {
  const tapping = t >= T.kandha;
  const tap = tapping ? Math.abs(Math.sin((t - T.kandha) * 14)) * 12 : 0;
  return (
    <CricketWorld cam={camAt(1000, 660, 1.0)} t={t}>
      <Character kind="kaka" colors={SIR} x={1000} y={GY + 8} s={0.95} t={t} pose={tapping ? { armF: -95 + tap, armB: 15, mouth: "smile", brows: 6, look: [0.3, 0] } : { armF: 20, mouth: "smile", look: [0, 0] }} />
      {t >= T.ishara && (
        <g opacity={Math.min(1, (t - T.ishara) / 0.2)}>
          <path d="M 1280 940 Q 1150 950 1020 912" fill="none" stroke="#FF3B3B" strokeWidth={14} strokeLinecap="round" />
          <path d="M 990 905 L 1035 885 L 1030 935 Z" fill="#FF3B3B" stroke={INK} strokeWidth={5} />
        </g>
      )}
    </CricketWorld>
  );
};

const Mela: React.FC<{ t: number; outro?: boolean }> = ({ t, outro }) => {
  const wave = outro && t > T.karo2 + 0.4;
  return (
    <CricketWorld cam={camAt(outro ? 400 : 560, outro ? 640 : 560, outro ? 1.0 : 0.9)} t={t}>
      <Character kind="pappu" x={outro ? 180 : 560} y={GY + 8} s={0.95} t={t} pose={wave ? { armF: 150 + Math.sin(t * 12) * 18, holdB: "bat", mouth: "grin", brows: 10 } : outro ? { armF: 40, armB: 150, mouth: "grin", look: [0.4, -0.6], brows: 12 } : t < T.sahi2 ? { armF: 150, holdB: "bat", mouth: "o", brows: 18, look: [0, -0.9] } : { armF: 60, armB: 150, mouth: "grin", brows: 10, look: [0.5, -0.4] }} />
    </CricketWorld>
  );
};

const Confetti: React.FC<{ t: number; t0: number; x: number; y: number }> = ({ t, t0, x, y }) => {
  const dt = t - t0;
  if (dt < 0 || dt > 1.4) return null;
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

const RuleCard: React.FC<{ t: number; at: number; plusAt: number }> = ({ t, at, plusAt }) => {
  if (t < at) return null;
  const p = Math.min(1, (t - at) / 0.25);
  return (
    <div style={{ position: "absolute", left: 70, top: 160, width: 600, transform: `scale(${p}) rotate(-2deg)`, transformOrigin: "left top" }}>
      <div style={{ background: "#FFF8E1", border: `10px solid ${INK}`, borderRadius: 26, boxShadow: "0 12px 0 rgba(26,16,48,0.45)", padding: "18px 26px", fontFamily: "Poppins", fontWeight: 800, color: INK }}>
        <div style={{ fontSize: 40, color: "#C0392B" }}>CRICKET KA NIYAM</div>
        <div style={{ fontSize: 56, lineHeight: 1.1, marginTop: 8 }}>ZAMEEN WALA<br />HELMET PAR LAGI</div>
        {t >= plusAt && <div style={{ fontSize: 84, color: "#2ECC71", WebkitTextStroke: `8px ${INK}`, paintOrder: "stroke fill", marginTop: 6, transform: `scale(${Math.min(1, (t - plusAt) / 0.15)})`, transformOrigin: "left center" }}>= +5 RUN</div>}
      </div>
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
  [0, "slam", 0.22], [0, "ding", 0.18], [0.1, "sparkle", 0.15], [0.6, "thud", 0.18],
  [T.A, "sparkle", 0.2], [T.A, "ding", 0.15],
  ...CUTS.slice(1).map((c): Sfx => [c - 0.08, "whoosh", 0.2]),
  [T.helmet2, "pop", 0.2], [T.ghaas - 0.45 + 0.3, "thud", 0.2], [T.ghaas, "pop", 0.18],
  [T.throw, "whoosh", 0.12], [T.takraya - 0.05, "slam", 0.25], [T.takraya - 0.05, "thud", 0.2], [T.takraya, "pop", 0.22],
  [T.niyam, "pop", 0.2], [T.paanch1, "sparkle", 0.2], [T.paanch1, "ding", 0.18], [T.muft, "pop", 0.18],
  [T.kaise, "slam", 0.28],
  [T.teen, "pop", 0.22], [T.paanch2, "pop", 0.22], [T.aath3 - 0.15, "click", 0.3], [T.aath3, "sparkle", 0.22], [T.aath3, "ding", 0.15],
  [T.chautha, "tick", 0.25], [T.chautha, "pop", 0.2], [T.paar, "buzzer", 0.1], [T.paar, "pop", 0.2],
  [T.kandha, "tick", 0.25], [T.kandha + 0.22, "tick", 0.25], [T.kandha + 0.44, "tick", 0.25], [T.kandha, "pop", 0.2], [T.ishara, "pop", 0.22],
  [T.agli, "pop", 0.22], [T.agli, "thud", 0.12],
  [T.sahi2, "pop", 0.2], [T.comment, "pop", 0.22],
  [T.follow, "pop", 0.22], [T.karo2, "click", 0.3], [T.karo2 + 0.05, "ding", 0.15],
];
const musicVol = makeMusicVol(WORDS, FPS);

// ================================================================ composition
export const MohallaAnswer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const scene = CUTS.filter((c) => t >= c).length - 1;
  const c = { t, fps };
  const view = [<Hook t={t} key="0" />, <Drop t={t} key="1" />, <SlowMo t={t} key="2" />, <Rule t={t} key="3" />, <ReHook t={t} key="4" />, <Sum t={t} key="5" />, <Freeze t={t} key="6" />, <Signal t={t} key="7" />, <Mela t={t} key="8" />, <Mela t={t} outro key="9" />][scene];
  const tiles = [
    { l: "A", tx: "ZAMEEN WALA HELMET", col: "#E63946" },
    { l: "B", tx: "FIELDER KI TOPI", col: "#1D8BD1" },
    { l: "C", tx: "OVERTHROW KE 4", col: "#2A9D8F" },
    { l: "D", tx: "GALTI SE CHHAKKA", col: "#8E44AD" },
  ];
  const sumText = t < T.paanch2 ? "3 RUN" : t < T.aath3 ? "3 + 5" : "3 + 5 = 8!";
  return (
    <AbsoluteFill style={{ background: "#BDE6FF" }}>
      {view}
      {scene === 0 && (
        <>
          <Chip {...c} at={-1} pulseAt={T.A} y={110} size={112} text="JAWAB: A!" bg="#2ECC71" color="#FFFFFF" rot={-3} />
          <Chip {...c} at={-1} y={270} size={62} text="ZAMEEN PAR HELMET" bg="#FFE14D" rot={2} />
          {tiles.map((tl, i) => (
            <Tile key={tl.l} {...c} at={tl.l === "A" ? -0.12 : -1} letter={tl.l} text={tl.tx} color={tl.col} x={60} y={390 + i * 92} w={840} h={82}
              glow={tl.l === "A"} cross={tl.l === "A" ? 0 : Math.min(1, Math.max(0, (t + 0.1 - i * 0.15) / 0.5))} />
          ))}
        </>
      )}
      {scene === 1 && <Chip {...c} at={T.helmet2} y={170} size={92} text="SPARE HELMET" bg="#FFFFFF" />}
      {scene === 2 && (
        <>
          <div style={{ position: "absolute", left: 60, top: 110, fontFamily: "Poppins", fontWeight: 800, fontSize: 44, color: "#fff", letterSpacing: 6, opacity: 0.85 }}>SLOW-MO</div>
          <Chip {...c} at={T.takraya - 0.05} y={220} size={120} text="CLANG!" bg="#FFE14D" slam />
        </>
      )}
      {scene === 3 && <RuleCard t={t} at={T.niyam} plusAt={T.paanch1} />}
      {scene === 4 && <Chip {...c} at={T.kaise} y={260} size={104} text={"KUL 8\nKAISE?"} bg="#FF5A5F" color="#FFFFFF" slam />}
      {scene === 5 && <Chip {...c} at={T.teen} y={170} size={110} text={sumText} bg={t >= T.aath3 ? "#2ECC71" : "#FFFFFF"} color={t >= T.aath3 ? "#FFFFFF" : INK} />}
      {scene === 6 && (
        <>
          <Chip {...c} at={T.chautha} y={170} size={88} text="4TH RUN NAHI" bg="#FF5A5F" color="#FFFFFF" />
          <Chip {...c} at={T.paar} y={330} size={72} text="CROSS NAHI KIYA" bg="#FFFFFF" />
        </>
      )}
      {scene === 7 && (
        <>
          <Chip {...c} at={T.kandha} until={T.ishara} y={170} size={92} text="KANDHA TAP" bg="#FFFFFF" />
          <Chip {...c} at={T.ishara} y={170} size={80} text={"PENALTY KA\nISHARA!"} bg="#2ECC71" color="#FFFFFF" />
        </>
      )}
      {scene === 8 && (
        <>
          <Chip {...c} at={T.agli} y={140} size={80} text={"NEXT REEL:\nNAYI PAHELI"} bg="#FFE14D" />
          <MysteryBox t={t} at={T.agli} />
          <Chip {...c} at={T.sahi2} until={T.comment} y={740} x={70} size={60} text="SAHI THA?" bg="#FFFFFF" />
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
      <Finish frame={frame} vignette={0.45} />
      <Html5Audio src={staticFile("voice/mohalla_answer.wav")} volume={1} />
      <Html5Audio src={staticFile("music/loop.wav")} loop volume={musicVol} />
      {SFX.map(([s, f, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(s * fps))} durationInFrames={Math.round(2 * fps)} layout="none">
          <Html5Audio src={staticFile(`sfx/${f}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
