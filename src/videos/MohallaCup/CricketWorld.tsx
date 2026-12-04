// MohallaCup set: a colony cricket ground. Batting end on the left (x 300), bowling end on the right (x 1420).
import React from "react";
import { CartoonDefs, INK, SW } from "../../lib/cartoon";
import { rand } from "../../lib/physics";
import { Cam, layer } from "../../lib/ui";

export const GY = 1300; // where feet stand
export const BAT_END = 300;
export const BOWL_END = 1420;
export const HELMET_X = 40;

export const Stumps: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x},${GY})`}>
    {[-22, 0, 22].map((dx) => <rect key={dx} x={dx - 6} y={-150} width={12} height={150} rx={4} fill="#F4E3C1" stroke={INK} strokeWidth={5} />)}
    <rect x={-30} y={-158} width={28} height={8} rx={3} fill="#C9A227" stroke={INK} strokeWidth={3} />
    <rect x={2} y={-158} width={28} height={8} rx={3} fill="#C9A227" stroke={INK} strokeWidth={3} />
  </g>
);

export const Helmet: React.FC<{ x: number; y?: number; rot?: number; glow?: number }> = ({ x, y = GY, rot = 0, glow = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    {glow > 0 && <circle cx={0} cy={-50} r={110} fill="#FFE14D" opacity={0.35 * glow} />}
    <path d="M -70 0 Q -80 -110 0 -112 Q 80 -110 70 0 Z" fill="#1D3557" stroke={INK} strokeWidth={SW} />
    <path d="M -70 -20 L 70 -20" stroke="#457B9D" strokeWidth={10} />
    <path d="M 40 -60 L 110 -40 L 110 10 L 40 0" fill="none" stroke="#9AA3AD" strokeWidth={8} />
    {[-40, -20, 0].map((d) => <line key={d} x1={60} y1={d} x2={110} y2={d + 4} stroke="#9AA3AD" strokeWidth={6} />)}
  </g>
);

export const Ball: React.FC<{ x: number; y: number; r?: number; trail?: [number, number] }> = ({ x, y, r = 22, trail }) => (
  <g>
    {trail && <line x1={x} y1={y} x2={x + trail[0]} y2={y + trail[1]} stroke="#fff" strokeWidth={r * 1.4} strokeLinecap="round" opacity={0.55} />}
    <g transform={`translate(${x},${y})`}>
    <circle r={r} fill="#C1121F" stroke={INK} strokeWidth={5} />
    <path d={`M ${-r * 0.6} ${-r * 0.6} Q 0 0 ${-r * 0.6} ${r * 0.6}`} fill="none" stroke="#fff" strokeWidth={3} />
    </g>
  </g>
);

/** Tin scoreboard with a flip number. value flips from `from` to `to` at progress flip (0..1). */
export const TinBoard: React.FC<{ x: number; label: string; from: string; to?: string; flip?: number; sub?: string }> = ({ x, label, from, to, flip = 0, sub }) => {
  const showTo = to !== undefined && flip >= 0.5;
  const sy = Math.abs(Math.cos(flip * Math.PI));
  return (
    <g transform={`translate(${x},${GY})`}>
      <rect x={-12} y={-380} width={24} height={380} fill="#5A5266" stroke={INK} strokeWidth={6} />
      <rect x={-150} y={-640} width={300} height={290} rx={12} fill="#2F5233" stroke={INK} strokeWidth={SW} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={-150} y1={-640 + i * 72} x2={150} y2={-640 + i * 72} stroke="#24412A" strokeWidth={4} />)}
      <text x={0} y={-596} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={34} fill="#FFE14D">{label}</text>
      <g transform={`translate(0,-470) scale(1,${to !== undefined ? Math.max(0.05, sy) : 1})`}>
        <rect x={-80} y={-70} width={160} height={140} rx={10} fill="#fff" stroke={INK} strokeWidth={7} />
        <text x={0} y={42} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={120} fill={showTo ? "#C0392B" : INK}>{showTo ? to : from}</text>
      </g>
      {sub && <text x={0} y={-370} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={28} fill="#fff">{sub}</text>}
    </g>
  );
};

export const Trophy: React.FC<{ x: number; t: number }> = ({ x, t }) => (
  <g transform={`translate(${x},${GY})`}>
    <rect x={-110} y={-170} width={220} height={170} fill="#B07A3E" stroke={INK} strokeWidth={SW} />
    <rect x={-130} y={-190} width={260} height={28} rx={8} fill="#E63946" stroke={INK} strokeWidth={6} />
    <g transform="translate(0,-190)">
      <rect x={-45} y={-40} width={90} height={40} rx={6} fill="#8B5A2B" stroke={INK} strokeWidth={6} />
      <rect x={-12} y={-100} width={24} height={60} fill="#E8C547" stroke={INK} strokeWidth={6} />
      <path d="M -70 -230 L 70 -230 Q 70 -110 0 -100 Q -70 -110 -70 -230 Z" fill="#F2C94C" stroke={INK} strokeWidth={SW} />
      <path d="M -70 -210 Q -120 -200 -100 -160 Q -90 -140 -60 -150" fill="none" stroke={INK} strokeWidth={10} />
      <path d="M 70 -210 Q 120 -200 100 -160 Q 90 -140 60 -150" fill="none" stroke={INK} strokeWidth={10} />
      <circle cx={-30 + Math.sin(t * 3) * 20} cy={-190} r={10} fill="#fff" opacity={0.8} />
    </g>
  </g>
);

const Back: React.FC<{ t: number; dim: number }> = ({ t, dim }) => (
  <g>
    <rect x={-2000} y={-1200} width={6000} height={3600} fill="#BDE6FF" />
    <rect x={-2000} y={400} width={6000} height={800} fill="#E2F4FF" />
    <circle cx={1400} cy={250} r={110} fill="#FFF3C4" />
    {/* colony houses with water tanks */}
    {Array.from({ length: 11 }).map((_, i) => {
      const x = -900 + i * 300;
      const h = 300 + rand(i) * 220;
      return (
        <g key={i}>
          <rect x={x} y={1120 - h} width={280} height={h} fill={["#F6C99A", "#F2B880", "#FFD6A5", "#E9C46A"][i % 4]} stroke="#C98552" strokeWidth={6} />
          {[0, 1].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={x + 40 + c * 120} y={1120 - h + 50 + r * 110} width={70} height={70} rx={6} fill="#8FC1E3" opacity={0.7} />))}
          {i % 2 === 0 && <rect x={x + 160} y={1120 - h - 70} width={80} height={70} rx={8} fill="#3A3A3A" opacity={0.75} />}
        </g>
      );
    })}
    {/* neem tree */}
    <g transform="translate(-350,1120)">
      <rect x={-30} y={-260} width={60} height={260} fill="#6B4226" stroke={INK} strokeWidth={6} />
      {[[-120, -320, 130], [60, -360, 150], [-20, -470, 140], [150, -280, 110]].map(([cx, cy, r], i) => <circle key={i} cx={cx + Math.sin(t + i) * 4} cy={cy} r={r} fill={i % 2 ? "#4F9A3F" : "#5FAE4A"} stroke={INK} strokeWidth={6} />)}
    </g>
    <rect x={-2000} y={1150} width={6000} height={2000} fill="#6FB85E" />
    {/* boundary wall with kids */}
    <rect x={-2000} y={1080} width={6000} height={80} fill="#D9C4A0" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 16 }).map((_, i) => {
      const x = -800 + i * 190 + rand(i) * 60;
      const bob = Math.abs(Math.sin(t * 4 + i)) * 10;
      return (
        <g key={i} transform={`translate(${x},${1060 - bob})`}>
          <rect x={-26} y={0} width={52} height={40} rx={14} fill={["#E63946", "#1D8BD1", "#FFB703", "#2A9D8F"][i % 4]} stroke={INK} strokeWidth={4} />
          <circle cx={0} cy={-18} r={26} fill={["#C98B5B", "#B07A4F", "#D9A06B"][i % 3]} stroke={INK} strokeWidth={4} />
          <path d="M -24 -26 Q 0 -52 24 -26" fill="#1E1414" />
        </g>
      );
    })}
    {dim > 0 && <rect x={-2000} y={-1200} width={6000} height={3600} fill="#1a1030" opacity={dim} />}
  </g>
);

const Ground: React.FC = () => (
  <g>
    <rect x={-2000} y={1160} width={6000} height={1600} fill="#6FB85E" />
    {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-2000 + i * 400} y={1160} width={200} height={1600} fill="#63AA53" />)}
    <path d="M -2000 1200 Q 700 1170 3500 1200" fill="none" stroke="#fff" strokeWidth={8} opacity={0.9} />
    <rect x={150} y={GY - 26} width={1400} height={70} rx={10} fill="#E3C99A" stroke="#C9A877" strokeWidth={5} />
    {[BAT_END + 70, BOWL_END - 70].map((x) => <line key={x} x1={x} y1={GY - 26} x2={x} y2={GY + 44} stroke="#fff" strokeWidth={6} />)}
  </g>
);

const Foreground: React.FC<{ t: number }> = ({ t }) => (
  <g style={{ filter: "blur(6px)" }}>
    {/* kit bag + bottles bottom-left, spectators bottom-right */}
    <g transform="translate(-60,1980)">
      <rect x={-260} y={-150} width={420} height={170} rx={60} fill="#1D3557" stroke={INK} strokeWidth={10} />
      <rect x={-200} y={-180} width={300} height={40} rx={20} fill="#457B9D" stroke={INK} strokeWidth={8} />
      {[220, 300].map((bx) => <rect key={bx} x={bx} y={-200} width={60} height={200} rx={20} fill="#7FC8F8" stroke={INK} strokeWidth={8} />)}
    </g>
    {Array.from({ length: 4 }).map((_, i) => (
      <g key={i} transform={`translate(${1150 + i * 150},${1960 - (i % 2) * 40 + Math.sin(t * 3 + i) * 6})`}>
        <rect x={-70} y={0} width={140} height={160} rx={50} fill={["#E63946", "#FFB703", "#2A9D8F", "#1D8BD1"][i]} stroke={INK} strokeWidth={8} />
        <circle cx={0} cy={-40} r={64} fill={["#C98B5B", "#B07A4F", "#D9A06B", "#A8704A"][i]} stroke={INK} strokeWidth={8} />
      </g>
    ))}
  </g>
);

export const CricketWorld: React.FC<{ cam: Cam; t: number; dim?: number; children?: React.ReactNode; fg?: boolean }> = ({ cam, t, dim = 0, children, fg = true }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <CartoonDefs />
    <g transform={layer(cam, 0.6)}>
      <Back t={t} dim={dim} />
    </g>
    <g transform={layer(cam, 1)}>
      <Ground />
      <Stumps x={BAT_END} />
      <Stumps x={BOWL_END} />
      {children}
      {dim > 0 && <rect x={-2000} y={-1200} width={6000} height={3600} fill="#1a1030" opacity={dim * 0.6} />}
    </g>
    {fg && (
      <g transform={layer(cam, 1.3)}>
        <Foreground t={t} />
      </g>
    )}
  </svg>
);
