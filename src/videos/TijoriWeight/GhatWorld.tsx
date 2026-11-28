// TijoriWeight set: haveli courtyard on top of a stone ghat, steps down to the river, a boat, sand bags.
import React from "react";
import { CartoonDefs, INK, SW } from "../../lib/cartoon";
import { rand } from "../../lib/physics";
import { Cam, layer } from "../../lib/ui";

export const GY = 1250; // ghat top
export const WY = 1520; // water surface
export const STEP_X0 = 960; // first step

// ---------------------------------------------------------------- props
export const Tijori: React.FC<{ x: number; y: number; s?: number; sq?: [number, number]; rot?: number }> = ({ x, y, s = 1, sq = [1, 1], rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s * sq[0]},${s * sq[1]})`}>
    <rect x={-150} y={-380} width={300} height={380} rx={22} fill="#5C6B73" stroke={INK} strokeWidth={SW + 2} />
    <rect x={-120} y={-350} width={240} height={320} rx={14} fill="#6E7F88" stroke={INK} strokeWidth={7} />
    {[[-130, -360], [130, -360], [-130, -20], [130, -20]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={8} fill="#B8C2C8" stroke={INK} strokeWidth={4} />)}
    <circle cx={-20} cy={-200} r={62} fill="#C9A227" stroke={INK} strokeWidth={SW} />
    <circle cx={-20} cy={-200} r={44} fill="#E8C547" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-20} y1={-238} x2={-20} y2={-228} stroke={INK} strokeWidth={4} transform={`rotate(${i * 30} -20 -200)`} />)}
    <line x1={-20} y1={-200} x2={-20} y2={-232} stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <rect x={70} y={-240} width={26} height={90} rx={10} fill="#C9A227" stroke={INK} strokeWidth={6} />
    <rect x={-95} y={-60} width={190} height={22} rx={8} fill="#4A575E" />
  </g>
);

/** Platform scale. needle: degrees (0 = empty, 200 = MAX 100 KG). broken: seconds since the spring popped (or -1). */
export const Scale: React.FC<{ x: number; y: number; needle: number; broken?: number; sq?: [number, number] }> = ({ x, y, needle, broken = -1, sq = [1, 1] }) => {
  const b = broken;
  return (
    <g transform={`translate(${x},${y})`}>
      <g transform={`scale(${sq[0]},${sq[1]})`}>
        <rect x={-230} y={-60} width={460} height={60} rx={14} fill="#2E6F95" stroke={INK} strokeWidth={SW} />
        <rect x={-210} y={-80} width={420} height={26} rx={8} fill="#B8C2C8" stroke={INK} strokeWidth={7} transform={b > 0 ? `rotate(${Math.min(8, b * 30)} 200 -67)` : undefined} />
        <rect x={170} y={-380} width={28} height={320} fill="#2E6F95" stroke={INK} strokeWidth={7} />
        <g transform="translate(184,-420)">
          <circle r={90} fill="#fff" stroke={INK} strokeWidth={SW} />
          <path d="M 0 0 L 74 -26 A 78 78 0 0 1 60 50 Z" fill="#FF6B6B" opacity={0.7} />
          <text x={0} y={58} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={22} fill={INK}>MAX 100 KG</text>
          <line x1={0} y1={0} x2={0} y2={-72} stroke="#E63946" strokeWidth={8} strokeLinecap="round" transform={`rotate(${-100 + needle})`} />
          <circle r={10} fill={INK} />
          {b > 0 && <path d="M -60 -40 L -10 -5 L -40 30 M -10 -5 L 40 -50" fill="none" stroke={INK} strokeWidth={5} opacity={0.8} />}
        </g>
      </g>
      {b > 0 && b < 1.6 && (
        <g transform={`translate(${184 + b * 420},${-420 - b * 700 + 0.5 * 2400 * b * b}) rotate(${b * 900})`}>
          <path d="M -30 -40 q 60 10 0 20 q -60 10 0 20 q 60 10 0 20 q -60 10 0 20" fill="none" stroke="#7D8690" strokeWidth={10} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

export const Cart: React.FC<{ x: number; y: number; wheel?: number }> = ({ x, y, wheel = 0 }) => (
  <g transform={`translate(${x},${y})`}>
    {[-120, 120].map((wx) => (
      <g key={wx} transform={`translate(${wx},-60) rotate(${wheel})`}>
        <circle r={60} fill="#5B3A29" stroke={INK} strokeWidth={SW} />
        {[0, 45, 90, 135].map((a) => <line key={a} x1={-55} y1={0} x2={55} y2={0} stroke="#C9A227" strokeWidth={6} transform={`rotate(${a})`} />)}
        <circle r={12} fill={INK} />
      </g>
    ))}
    <rect x={-220} y={-200} width={440} height={90} rx={10} fill="#A66B33" stroke={INK} strokeWidth={SW} />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={-160 + i * 100} cy={-220} r={34} fill={["#9AA3AD", "#C9A227", "#7D8690", "#B07A3E"][i]} stroke={INK} strokeWidth={6} />)}
    <rect x={-100} y={-330} width={200} height={90} rx={10} fill="#FFE14D" stroke={INK} strokeWidth={7} />
    <text x={0} y={-292} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={34} fill={INK}>KABADI</text>
    <text x={0} y={-256} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={30} fill="#C0392B">RS 30/KG</text>
    <line x1={-80} y1={-240} x2={-80} y2={-200} stroke={INK} strokeWidth={6} />
    <line x1={80} y1={-240} x2={80} y2={-200} stroke={INK} strokeWidth={6} />
    <line x1={220} y1={-160} x2={330} y2={-230} stroke={INK} strokeWidth={14} strokeLinecap="round" />
  </g>
);

export const Boat: React.FC<{ x: number; t: number; sink?: number; mark?: number }> = ({ x, t, sink = 0, mark }) => {
  // sink: px the hull sits lower in the water; mark: y (relative to hull) of the chalk waterline
  const bob = Math.sin(t * 2.1) * 6;
  const roll = Math.sin(t * 1.6) * 1.5;
  return (
    <g transform={`translate(${x},${WY - 70 + sink + bob}) rotate(${roll})`}>
      <path d="M -300 -40 L 300 -40 Q 280 70 170 100 L -170 100 Q -280 70 -300 -40 Z" fill="#8B5A2B" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M -290 -10 L 290 -10" stroke="#6B4226" strokeWidth={8} />
      <path d="M -280 25 Q 0 40 280 25" fill="none" stroke="#6B4226" strokeWidth={6} />
      <rect x={-310} y={-56} width={620} height={22} rx={8} fill="#A66B33" stroke={INK} strokeWidth={7} />
      {mark !== undefined && <line x1={-240} y1={mark} x2={240} y2={mark} stroke="#FF3B3B" strokeWidth={10} strokeDasharray="30 14" />}
    </g>
  );
};

export const SandBags: React.FC<{ x: number; y: number; n?: number }> = ({ x, y, n = 9 }) => (
  <g transform={`translate(${x},${y})`}>
    {Array.from({ length: n }).map((_, i) => {
      const row = i < 4 ? 0 : i < 7 ? 1 : 2;
      const col = i < 4 ? i : i < 7 ? i - 4 : i - 7;
      const bx = -150 + col * 100 + row * 50;
      const by = -40 - row * 70;
      return (
        <g key={i} transform={`translate(${bx},${by})`}>
          <path d="M -50 -30 Q -55 0 -45 32 Q 0 44 45 32 Q 55 0 50 -30 Q 0 -44 -50 -30 Z" fill="#E3CFA2" stroke={INK} strokeWidth={6} />
          <path d="M -30 -6 L 30 -6" stroke="#B99A72" strokeWidth={5} />
        </g>
      );
    })}
  </g>
);

// ---------------------------------------------------------------- world
const Sky: React.FC<{ t: number; dim: number }> = ({ t, dim }) => (
  <g>
    <rect x={-2000} y={-1200} width={6000} height={3600} fill="#FFD9A0" />
    <rect x={-2000} y={300} width={6000} height={900} fill="#FFE8C4" />
    <circle cx={1500} cy={260} r={120} fill="#FFF3C4" />
    {[0, 1].map((i) => {
      const x = ((i * 900 + t * 20) % 2600) - 700;
      return <g key={i} transform={`translate(${x},${200 + i * 170})`}>{[[-70, 0, 55], [0, -25, 70], [70, 0, 55]].map(([cx, cy, r], j) => <circle key={j} cx={cx} cy={cy} r={r} fill="#fff" opacity={0.9} />)}</g>;
    })}
    {/* far bank temples */}
    {Array.from({ length: 6 }).map((_, i) => (
      <g key={i} transform={`translate(${-600 + i * 520},1180)`}>
        <rect x={-90} y={-220} width={180} height={220} fill={["#F2B880", "#E9A36F", "#F6C99A"][i % 3]} stroke="#C98552" strokeWidth={6} />
        <path d="M -70 -220 L 0 -360 L 70 -220 Z" fill="#E9A36F" stroke="#C98552" strokeWidth={6} />
        <path d="M 0 -360 L 0 -400 L 30 -390 L 0 -380" fill="#E63946" stroke="#C98552" strokeWidth={4} />
      </g>
    ))}
    {dim > 0 && <rect x={-2000} y={-1200} width={6000} height={3600} fill="#1a1030" opacity={dim} />}
  </g>
);

const Haveli: React.FC = () => (
  <g>
    <rect x={-900} y={600} width={1000} height={650} fill="#F4D6A0" stroke={INK} strokeWidth={SW} />
    <rect x={-900} y={560} width={1000} height={60} fill="#E8B96A" stroke={INK} strokeWidth={SW} />
    {[-780, -560, -340, -120].map((wx) => (
      <g key={wx}>
        <path d={`M ${wx} 900 L ${wx} 760 Q ${wx + 70} 680 ${wx + 140} 760 L ${wx + 140} 900 Z`} fill="#7FC8F8" stroke={INK} strokeWidth={7} />
        <rect x={wx - 10} y={900} width={160} height={20} fill="#E8B96A" stroke={INK} strokeWidth={5} />
      </g>
    ))}
    <path d="M -400 1250 L -400 1030 Q -300 950 -200 1030 L -200 1250 Z" fill="#8B5A2B" stroke={INK} strokeWidth={SW} />
  </g>
);

const Ghat: React.FC = () => (
  <g>
    <rect x={-1500} y={GY} width={STEP_X0 + 1500} height={800} fill="#D8C3A0" stroke={INK} strokeWidth={SW} />
    <rect x={-1500} y={GY} width={STEP_X0 + 1500} height={24} fill="#C2A980" />
    {Array.from({ length: 9 }).map((_, r) =>
      Array.from({ length: 14 }).map((__, c) => (
        <rect key={`${r}-${c}`} x={-1500 + c * 180 + (r % 2) * 90} y={GY + 40 + r * 80} width={172} height={72} rx={6} fill={(r + c) % 3 ? "#CDB48D" : "#D2BC97"} stroke="#B99E74" strokeWidth={4} />
      )),
    )}
    {Array.from({ length: 6 }).map((_, i) => (
      <rect key={i} x={STEP_X0 + i * 70} y={GY + i * 55} width={600} height={60} fill={i % 2 ? "#CDB48D" : "#D8C3A0"} stroke={INK} strokeWidth={6} />
    ))}
  </g>
);

const Water: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={STEP_X0 - 300} y={WY} width={4000} height={1800} fill="#3FA7E0" opacity={0.92} />
    <rect x={STEP_X0 - 300} y={WY} width={4000} height={40} fill="#69C0EE" opacity={0.92} />
    {Array.from({ length: 7 }).map((_, r) => {
      const y = WY + 70 + r * 60;
      const off = ((t * (30 + r * 8)) % 220) - 220;
      let d = "";
      for (let x = STEP_X0 - 300 + off; x < 3500; x += 220) d += `M ${x} ${y} q 55 -16 110 0 `;
      return <path key={r} d={d} fill="none" stroke="#BEE6FA" strokeWidth={6} strokeLinecap="round" opacity={0.7} />;
    })}
    {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={STEP_X0 + rand(i) * 1800} cy={WY + 30 + rand(i + 4) * 300} r={6 * Math.max(0, Math.sin(t * 3 + i))} fill="#fff" />)}
  </g>
);

const Foreground: React.FC<{ t: number }> = ({ t }) => (
  <g style={{ filter: "blur(5px)" }}>
    {[[-120, 1980], [1180, 2000]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x},${y}) rotate(${Math.sin(t + i) * 1.2})`}>
        {Array.from({ length: 8 }).map((_, j) => <circle key={j} cx={-170 + j * 48} cy={-150 - (j % 2) * 26} r={40} fill={j % 2 ? "#FF9F1C" : "#FFBF00"} stroke={INK} strokeWidth={8} />)}
        <path d="M -230 -140 L 230 -140 L 190 120 L -190 120 Z" fill="#B07A3E" stroke={INK} strokeWidth={10} />
        <g transform={`translate(${i ? -330 : 330},-60)`}>
          <ellipse cx={0} cy={0} rx={90} ry={110} fill="#C9A227" stroke={INK} strokeWidth={10} />
          <rect x={-40} y={-150} width={80} height={50} rx={10} fill="#C9A227" stroke={INK} strokeWidth={10} />
        </g>
      </g>
    ))}
  </g>
);

export const GhatWorld: React.FC<{ cam: Cam; t: number; dim?: number; back?: React.ReactNode; front?: React.ReactNode; boat?: React.ReactNode; fg?: boolean }> = ({ cam, t, dim = 0, back, front, boat, fg = true }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <CartoonDefs />
    <g transform={layer(cam, 0.5)}>
      <Sky t={t} dim={dim} />
    </g>
    <g transform={layer(cam, 1)}>
      <Haveli />
      <Ghat />
      {boat}
      <Water t={t} />
      {back}
      {front}
      {dim > 0 && <rect x={-2000} y={-1200} width={6000} height={3600} fill="#1a1030" opacity={dim * 0.6} />}
    </g>
    {fg && (
      <g transform={layer(cam, 1.3)}>
        <Foreground t={t} />
      </g>
    )}
  </svg>
);
