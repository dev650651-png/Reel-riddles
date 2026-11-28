// TijoriWeight (Part 1). Every time comes from words.json (snapshot of public/words.json for this voice).
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadPoppins } from "../../lib/fonts";
import { Character, Dust, INK } from "../../lib/cartoon";
import { bounceHeight, fallTime, keys, smooth, squash } from "../../lib/physics";
import { Cam, Chip, Finish, FollowButton, shake, Tile } from "../../lib/ui";
import { makeMusicVol, makeW } from "../../lib/scene";
import { Boat, Cart, GhatWorld, GY, SandBags, Scale, Tijori } from "./GhatWorld";
import wordsData from "./words.json";

loadPoppins();

const WORDS = wordsData.words as { word: string; start: number; end: number }[];
const W = makeW(WORDS);
const FPS = 30;
export const TIJORI_WEIGHT_DURATION = Math.ceil((wordsData.duration + 2) * FPS);

const T = {
  sau: W("सौ"), shambhu: W("शंभू"), tees: W("तीस"), par1: W("पर"), jawab1: W("जवाब"), tijori4: W("तिजोरी", 4), tod1: W("तोड़"),
  nahi: W("नहीं"), paas: W("पास"), ghat: W("घाट"), naav1: W("नाव"), boriyan: W("बोरियाँ"), to: W("तो"), bina: W("बिना"),
  kaise: W("कैसे"), A: W("ए"), B: W("बी"), C: W("सी"), D: W("डी"), soch: W("सोच"), comment: W("कमेंट"), sahi2: W("सही", 2),
  agli: W("अगली"), follow: W("फ़ॉलो"), karo2: W("करो", 2),
};
const CUTS = [0, T.shambhu, T.par1, T.tijori4, T.paas, T.to, T.A, T.soch, T.sahi2];
const camAt = (cx: number, cy: number, s: number): Cam => ({ x: cx - 540, y: cy - 960, s });
const toScreen = (c: Cam, x: number, y: number): [number, number] => [540 + (x - 540 - c.x) * c.s, 960 + (y - 960 - c.y) * c.s];
const walk = (t: number, speed = 11) => Math.abs(Math.sin(t * speed)) * 14;

const SCALE_X = 450;
const PLAT = GY - 80; // scale platform top
const DROP_H = 520;
const DROP_T0 = -0.2;
const HIT = DROP_T0 + fallTime(DROP_H);
const needleWild = (t: number) => (t < HIT ? 0 : 215 + Math.sin(t * 40) * 12 + (t - HIT < 0.6 ? (0.6 - (t - HIT)) * 600 : 0));

// ================================================================ scenes
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const dt = t - DROP_T0;
  const sh = shake(t - HIT, 22);
  const cam = camAt(keys(t, [[0, 420], [T.shambhu, 440]]) + sh[0], 580 + sh[1], keys(t, [[0, 0.82], [T.shambhu, 0.86]]));
  const jump = t < 0.6 ? Math.max(0, 200 * (1 - ((t + 0.25) / 0.85) ** 2)) : bounceHeight(t - 0.6, 0, 0.3);
  return (
    <GhatWorld cam={cam} t={t}
      front={
        <>
          <Scale x={SCALE_X} y={GY} needle={needleWild(t)} sq={squash(t - HIT, 0.18)} />
          <Tijori x={SCALE_X} y={PLAT - bounceHeight(dt, DROP_H, 0.12)} sq={squash(t - HIT, 0.22)} />
          <Dust x={SCALE_X} y={GY} dt={t - HIT} size={1.4} />
          <Character kind="pappu" x={120 - Math.min(t, 0.6) * 60} y={GY + 8} s={0.9} t={t} pose={t < 1.2 ? { armF: 150, armB: 150, mouth: "o", brows: 22, look: [1, 0] } : { armF: 70, armB: 20, mouth: "o", brows: 18, look: [1, 0.3] }} hop={jump} sq={t < 0.6 ? [0.95, 1.06] : squash(t - 0.6, 0.14)} />
        </>
      }
    />
  );
};

const Arrive: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - T.shambhu;
  const cartX = keys(lt, [[0, 1500], [0.9, 980]]);
  const sx = keys(lt, [[0, 1250], [0.9, 730]]);
  return (
    <GhatWorld cam={camAt(keys(lt, [[0, 620], [3, 580]]), 580, 0.8)} t={t}
      front={
        <>
          <Scale x={SCALE_X} y={GY} needle={needleWild(t)} />
          <Tijori x={SCALE_X} y={PLAT} />
          <Cart x={cartX} y={GY} wheel={-lt * 300 * (lt < 0.9 ? 1 : 0)} />
          <Character kind="pappu" x={130} y={GY + 8} s={0.9} t={t} pose={{ armF: 40, mouth: "smile", look: [1, 0] }} />
          <Character kind="shambhu" x={sx} y={GY + 8} s={0.9} t={t} phase={3} hop={lt < 0.9 ? walk(t) : 0}
            pose={t < T.tees ? { armB: 30, armF: 30, mouth: "smile", look: [-1, 0] } : { armB: 150, armF: 20, mouth: "grin", brows: 10, look: [-1, -0.2] }} />
        </>
      }
    />
  );
};

const Heave: React.FC<{ t: number }> = ({ t }) => {
  const broken = t >= T.jawab1 ? t - T.jawab1 : -1;
  const needle = broken >= 0 ? Math.max(0, 215 - broken * 600) : 215 + Math.sin(t * 60) * (8 + (t - T.par1) * 6);
  return (
    <GhatWorld cam={camAt(470, 620, 0.95)} t={t}
      front={
        <>
          <Scale x={SCALE_X} y={GY} needle={needle} broken={broken} />
          <Tijori x={SCALE_X} y={PLAT + (broken > 0 ? Math.min(30, broken * 120) : 0)} rot={broken > 0 ? Math.min(5, broken * 20) : Math.sin(t * 30) * 0.6} />
          <Character kind="pappu" x={130} y={GY + 8} s={0.9} t={t} pose={broken < 0 ? { armF: 80, mouth: "worried", brows: 10, look: [1, -0.6] } : { armF: 160, armB: 160, mouth: "o", brows: 24, look: [1, -0.3] }} />
          <Character kind="shambhu" x={790} y={GY + 8} s={0.9} t={t} phase={3} pose={broken < 0 ? { armB: 70, mouth: "flat", brows: 6, look: [-1, -0.6] } : { armB: 165, armF: 165, mouth: "o", brows: 24, look: [-1, -0.4] }} />
        </>
      }
    />
  );
};

const NoBreak: React.FC<{ t: number }> = ({ t }) => {
  const raise = smooth((t - T.tijori4) / 0.3) * (1 - smooth((t - T.nahi) / 0.3));
  const wave = t >= T.tod1 ? Math.sin((t - T.tod1) * 16) * 30 : 0;
  return (
    <GhatWorld cam={camAt(420, 620, 0.95)} t={t}
      front={
        <>
          <Scale x={SCALE_X + 280} y={GY} needle={0} broken={5} />
          <Tijori x={SCALE_X} y={GY} />
          <Character kind="pappu" x={160} y={GY + 8} s={0.9} t={t} pose={{ armF: 30 + raise * 140, holdF: "hammer", mouth: t < T.nahi ? "grin" : "flat", brows: t < T.nahi ? 12 : -4, look: [1, -0.2] }} />
          <Character kind="shambhu" x={820} y={GY + 8} s={0.9} t={t} phase={3} pose={t < T.tod1 ? { armB: 30, mouth: "flat", look: [-1, 0] } : { armB: 120 + wave, mouth: "worried", brows: 20, look: [-1, 0] }} />
        </>
      }
    />
  );
};

const GhatTour: React.FC<{ t: number; cam: Cam }> = ({ t, cam }) => (
  <GhatWorld cam={cam} t={t} fg={false}
    boat={<Boat x={1580} t={t} />}
    front={
      <>
        <SandBags x={1080} y={GY} />
        <Tijori x={420} y={GY} s={0.9} />
        <Character kind="pappu" x={760} y={GY + 8} s={0.9} t={t} pose={{ armF: t > T.ghat ? 110 : 40, mouth: "o", brows: 14, look: [1, 0.2] }} />
      </>
    }
  />
);

const ReHook: React.FC<{ t: number }> = ({ t }) => {
  const sh = shake(t - T.kaise, 26);
  const qs = [T.to, T.bina, T.kaise];
  return (
    <GhatWorld cam={camAt(450 + sh[0], keys(t - T.to, [[0, 620], [3, 640]]) + sh[1], keys(t - T.to, [[0, 0.95], [3.6, 1.02]]))} t={t} dim={0.35}
      front={
        <>
          <Tijori x={520} y={GY} />
          <Character kind="pappu" x={210} y={GY + 8} s={0.9} t={t} pose={{ armF: 165, mouth: "worried", brows: 18, sweat: true, look: [0.6, -0.8], tilt: Math.sin(t * 5) * 5 }} />
          <Character kind="shambhu" x={850} y={GY + 8} s={0.9} t={t} phase={3} pose={{ armB: 95, armF: 40 + Math.abs(Math.sin(t * 6)) * 20, mouth: "flat", brows: -6, look: [-1, 0] }} />
          {qs.map((q, i) => {
            if (t < q) return null;
            const p = Math.min(1, (t - q) / 0.25);
            const x = [390, 520, 620][i];
            return (
              <text key={i} x={x} y={[800, 740, 800][i] - p * 40} fontFamily="Poppins" fontWeight={800} fontSize={150 * p} fill="#FFE14D" stroke={INK} strokeWidth={10} paintOrder="stroke" textAnchor="middle" transform={`rotate(${(i - 1) * 12} ${x} 780)`}>?</text>
            );
          })}
        </>
      }
    />
  );
};

const Think: React.FC<{ t: number }> = ({ t }) => {
  const look: [number, number] = t < T.B ? [-0.6, -0.9] : t < T.C ? [0.6, -0.9] : t < T.D ? [-0.6, -0.7] : t < T.soch ? [0.6, -0.7] : [0, -0.3];
  const comment = t >= T.soch;
  const punch = comment ? smooth((t - T.soch) / 0.25) : 0;
  return (
    <GhatWorld cam={camAt(430, 620 + punch * 40, 0.95 + punch * 0.08)} t={t}
      front={
        <>
          <Tijori x={520} y={GY} />
          <Character kind="pappu" x={230} y={GY + 8} s={0.9} t={t} pose={comment ? { armF: 150, mouth: "smile", brows: 8, look: [0.5, -0.6] } : { armF: 150, mouth: "flat", look, brows: 6, tilt: look[0] * 6 }} />
          <Character kind="shambhu" x={780} y={GY + 8} s={0.9} t={t} phase={3} pose={{ armB: 30, mouth: "smile", look: [-0.6, -0.6] }} />
        </>
      }
    />
  );
};

const Outro: React.FC<{ t: number }> = ({ t }) => {
  const wave = t > T.karo2 + 0.4;
  return (
    <GhatWorld cam={camAt(keys(t - T.sahi2, [[0, 380], [6, 400]]), 520, 1.0)} t={t}
      front={
        <>
          <Tijori x={620} y={GY} />
          <Character kind="pappu" x={180} y={GY + 8} s={0.95} t={t} pose={wave ? { armF: 150 + Math.sin(t * 12) * 18, mouth: "grin", brows: 10 } : t < T.agli ? { armF: 120, mouth: "smile", look: [0.6, -0.8] } : { armF: 40, armB: 150, mouth: "grin", look: [0.4, -0.6], brows: 12 }} />
        </>
      }
    />
  );
};

// ================================================================ sound
type Sfx = [number, string, number];
const SFX: Sfx[] = [
  [0, "whoosh", 0.22], [HIT, "slam", 0.25], [HIT, "thud", 0.25], [HIT + 0.1, "tick", 0.2], [HIT + 0.2, "tick", 0.2], [HIT + 0.3, "tick", 0.2],
  [T.sau, "buzzer", 0.08],
  ...CUTS.slice(1).map((c): Sfx => [c - 0.08, "whoosh", 0.2]),
  [T.shambhu + 0.1, "creak", 0.12],
  [T.tees, "ding", 0.18], [T.tees, "pop", 0.2],
  [T.par1 + 0.3, "creak", 0.15],
  [T.jawab1, "pop", 0.3], [T.jawab1 + 0.05, "buzzer", 0.12], [T.jawab1 + 0.1, "thud", 0.18],
  [T.tijori4 + 0.1, "whoosh", 0.12],
  [T.tod1, "buzzer", 0.12], [T.tod1, "pop", 0.22],
  [T.ghat, "pop", 0.22], [T.naav1, "pop", 0.22], [T.naav1 + 0.1, "splash", 0.12], [T.boriyan, "pop", 0.22], [T.boriyan + 0.05, "thud", 0.12],
  [T.to, "tick", 0.22], [T.bina, "tick", 0.22], [T.kaise, "slam", 0.28],
  [T.A, "pop", 0.22], [T.B, "pop", 0.22], [T.C, "pop", 0.22], [T.D, "pop", 0.22],
  [T.soch, "pop", 0.2], [T.comment, "pop", 0.22],
  [T.sahi2, "pop", 0.2], [T.agli, "sparkle", 0.2],
  [T.follow, "pop", 0.22], [T.karo2, "click", 0.3], [T.karo2 + 0.05, "ding", 0.15],
];
const musicVol = makeMusicVol(WORDS, FPS);

// ================================================================ composition
export const TijoriWeight: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const scene = CUTS.filter((c) => t >= c).length - 1;
  const c = { t, fps };
  const tourCam = camAt(keys(t, [[T.paas, 760], [T.paas + 0.7, 1250]]), keys(t, [[T.paas, 900], [T.paas + 0.7, 1150]]), keys(t, [[T.paas, 0.8], [T.paas + 0.7, 0.75]]));
  const view = [<Hook t={t} key="0" />, <Arrive t={t} key="1" />, <Heave t={t} key="2" />, <NoBreak t={t} key="3" />, <GhatTour t={t} cam={tourCam} key="4" />, <ReHook t={t} key="5" />, <Think t={t} key="6" />, <Think t={t} key="7" />, <Outro t={t} key="8" />][scene];
  const tiles = [
    { l: "A", tx: "SIZE SE ANDAZA", col: "#E63946", at: T.A },
    { l: "B", tx: "1 KONA × 4", col: "#1D8BD1", at: T.B },
    { l: "C", tx: "TOD KE TOLO", col: "#2A9D8F", at: T.C },
    { l: "D", tx: "NAAV + PAANI KA NISHAN", col: "#8E44AD", at: T.D },
  ];
  const label = (at: number, wx: number, wy: number, text: string, dx = 0) => {
    const [sx, sy] = toScreen(tourCam, wx, wy);
    return <Chip {...c} at={at} y={sy} x={Math.max(60, Math.min(700, sx + dx))} size={50} text={text} bg="#FFFFFF" rot={-2} />;
  };
  return (
    <AbsoluteFill style={{ background: "#FFD9A0" }}>
      {view}
      {scene === 0 && (
        <>
          <Chip {...c} at={-1} y={140} size={96} text="DADAJI KI TIJORI" bg="#FFE14D" rot={-3} />
          <Chip {...c} at={-1} pulseAt={T.sau} y={320} size={70} text={"TARAAZU:\nSIRF 100 KG"} bg="#FF5A5F" color="#FFFFFF" rot={2} />
        </>
      )}
      {scene === 1 && <Chip {...c} at={T.tees} y={180} size={96} text="RS 30 / KG" bg="#7BD389" />}
      {scene === 2 && <Chip {...c} at={T.jawab1} y={180} size={96} text="TARAAZU FAIL!" bg="#FF5A5F" color="#FFFFFF" slam />}
      {scene === 3 && <Chip {...c} at={T.tod1} y={180} size={96} text="TODNA MANA!" bg="#FF5A5F" color="#FFFFFF" />}
      {scene === 4 && (
        <>
          {label(T.ghat, 1040, 1400, "GHAT", -80)}
          {label(T.naav1, 1560, 1250, "NAAV", -60)}
          {label(T.boriyan, 980, 1010, "RET KI BORI", -60)}
        </>
      )}
      {scene === 5 && <Chip {...c} at={T.kaise} y={220} size={104} text={"VAZAN\nKAISE?"} bg="#FF5A5F" color="#FFFFFF" slam />}
      {scene === 6 &&
        tiles.map((tl, i) => <Tile key={tl.l} {...c} at={tl.at} letter={tl.l} text={tl.tx} color={tl.col} x={60} y={130 + i * 155} w={840} h={140} />)}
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
          <FollowButton {...c} at={T.follow} tap={T.karo2} x={470} y={1120} />
        </>
      )}
      <Finish frame={frame} vignette={0.45} />
      <Html5Audio src={staticFile("voice/tijori_weight.wav")} volume={1} />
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
  const p = Math.min(1, (t - T.sahi2) / 0.2);
  return (
    <svg width={380} height={340} style={{ position: "absolute", left: 300, top: 180, transform: `scale(${p}) rotate(${Math.sin(t * 14) * 3}deg)` }} viewBox="0 0 380 340">
      <rect x={20} y={40} width={340} height={280} rx={36} fill="#2A9D8F" stroke={INK} strokeWidth={12} />
      <text x={190} y={250} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={220} fill="#FFE14D" stroke={INK} strokeWidth={10} paintOrder="stroke">?</text>
      <path d="M 280 70 Q 280 20 320 20 Q 360 20 360 70" fill="none" stroke={INK} strokeWidth={14} />
      <rect x={262} y={64} width={116} height={86} rx={16} fill="#FFB703" stroke={INK} strokeWidth={10} />
    </svg>
  );
};
