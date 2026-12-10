// DiwaliChor set. Diwali = amavasya: the sky is ALWAYS moonless (that is the clue). Rooms: puja, roof, kitchen, balcony, board.
import React from "react";
import { CartoonDefs, INK, SW } from "../../lib/cartoon";
import { rand, smooth } from "../../lib/physics";
import { Cam, layer } from "../../lib/ui";

export const FLOOR = 1450;

// ---------------------------------------------------------------- sky: stars + crackers, no moon
export const NightSky: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-2000} y={-1500} width={6000} height={4000} fill="#0E1433" />
    <rect x={-2000} y={600} width={6000} height={900} fill="#1B2350" />
    {Array.from({ length: 70 }).map((_, i) => (
      <circle key={i} cx={-600 + rand(i) * 2400} cy={-300 + rand(i + 50) * 1100} r={2 + rand(i + 9) * 3} fill="#fff" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))} />
    ))}
    {Array.from({ length: 6 }).map((_, k) => {
      const period = 2.2;
      const phase = (t + k * 0.37 * period) % period;
      const cycle = Math.floor((t + k * 0.37 * period) / period);
      const cx = -200 + rand(k * 13 + cycle) * 1500;
      const cy = 50 + rand(k * 7 + cycle * 3) * 500;
      const col = ["#FFD166", "#EF476F", "#06D6A0", "#4CC9F0", "#F72585", "#FFB703"][k];
      if (phase < 0.35) {
        // rocket trail going up
        const p = phase / 0.35;
        return <line key={k} x1={cx} y1={cy + 600 - p * 600} x2={cx} y2={cy + 680 - p * 600} stroke={col} strokeWidth={6} strokeLinecap="round" opacity={0.8} />;
      }
      const p = (phase - 0.35) / (period - 0.35);
      return (
        <g key={k} opacity={1 - smooth(p)}>
          {Array.from({ length: 16 }).map((__, j) => {
            const a = (j / 16) * Math.PI * 2;
            const r = 40 + 220 * Math.sqrt(p);
            return <circle key={j} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r + p * p * 80} r={7 - p * 4} fill={col} />;
          })}
        </g>
      );
    })}
  </g>
);

// ---------------------------------------------------------------- props
export const Diya: React.FC<{ x: number; y: number; t: number; s?: number; i?: number }> = ({ x, y, t, s = 1, i = 0 }) => {
  const f = 1 + Math.sin(t * 13 + i * 2) * 0.12;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle cx={0} cy={-50} r={60 * f} fill="#FFB703" opacity={0.18} />
      <path d={`M 0 ${-30 - 40 * f} Q 18 -40 0 -26 Q -18 -40 0 ${-30 - 40 * f} Z`} fill="#FFD166" stroke="#F77F00" strokeWidth={4} />
      <path d="M -50 -24 Q 0 26 50 -24 Z" fill="#C1440E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};

export const StringLights: React.FC<{ x0: number; x1: number; y: number; t: number }> = ({ x0, x1, y, t }) => (
  <g>
    <path d={`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y + 90} ${x1} ${y}`} fill="none" stroke="#3A2E2A" strokeWidth={4} />
    {Array.from({ length: 14 }).map((_, i) => {
      const u = (i + 0.5) / 14;
      const x = x0 + (x1 - x0) * u;
      const yy = y + 4 * u * (1 - u) * 90 * 0.5 * 2 * 0.5 + 10;
      const on = Math.sin(t * 5 + i * 1.3) > -0.3;
      return <circle key={i} cx={x} cy={yy + 4 * u * (1 - u) * 45} r={11} fill={on ? ["#FFD166", "#EF476F", "#06D6A0", "#4CC9F0"][i % 4] : "#555"} stroke={INK} strokeWidth={3} />;
    })}
  </g>
);

export const Rangoli: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x},${y}) scale(1,0.35) rotate(${t * 4})`}>
    {[150, 110, 70, 35].map((r, i) => <circle key={r} r={r} fill={["#F72585", "#FFB703", "#06D6A0", "#4CC9F0"][i]} stroke={INK} strokeWidth={6} />)}
    {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={0} cy={-110} rx={22} ry={40} fill="#fff" opacity={0.7} transform={`rotate(${i * 45})`} />)}
  </g>
);

/** Puja thali with coins; `gone` = how many of the 5 coins have vanished (fractional = the poof of the next one). */
export const Thali: React.FC<{ x: number; y: number; t: number; gone: number }> = ({ x, y, t, gone }) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={0} cy={0} rx={300} ry={90} fill="#D4A017" stroke={INK} strokeWidth={SW} />
    <ellipse cx={0} cy={-10} rx={250} ry={66} fill="#F2C94C" stroke="#B8860B" strokeWidth={6} />
    <Diya x={-170} y={-10} t={t} s={0.8} i={1} />
    <circle cx={170} cy={-30} r={30} fill="#E63946" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 5 }).map((_, i) => {
      const cx = -80 + i * 42;
      const g = gone - i;
      if (g >= 1) return null;
      if (g > 0) {
        // poof: coin rises, spins and fades, with smoke puffs
        return (
          <g key={i} opacity={1 - g}>
            <ellipse cx={cx} cy={-30 - g * 160} rx={26 * Math.abs(Math.cos(g * 12))} ry={26} fill="#E5E7EB" stroke={INK} strokeWidth={5} />
            {[0, 1, 2].map((k) => <circle key={k} cx={cx + (k - 1) * 30 * g * 2} cy={-30 - g * 80} r={20 + g * 30} fill="#fff" opacity={0.5 * (1 - g)} />)}
          </g>
        );
      }
      return <ellipse key={i} cx={cx} cy={-26} rx={26} ry={12} fill="#E5E7EB" stroke={INK} strokeWidth={5} />;
    })}
  </g>
);

export const Door: React.FC<{ x: number; y: number; bolt: number }> = ({ x, y, bolt }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-190} y={-620} width={380} height={620} rx={10} fill="#8B5A2B" stroke={INK} strokeWidth={SW} />
    <rect x={-160} y={-590} width={150} height={260} rx={8} fill="#7A4A22" stroke={INK} strokeWidth={6} />
    <rect x={10} y={-590} width={150} height={260} rx={8} fill="#7A4A22" stroke={INK} strokeWidth={6} />
    <rect x={-160} y={-300} width={150} height={260} rx={8} fill="#7A4A22" stroke={INK} strokeWidth={6} />
    <rect x={10} y={-300} width={150} height={260} rx={8} fill="#7A4A22" stroke={INK} strokeWidth={6} />
    <rect x={-60} y={-340} width={160} height={30} rx={8} fill="#9AA3AD" stroke={INK} strokeWidth={5} />
    <rect x={-60 + 120 * bolt - 120} y={-336} width={120} height={22} rx={8} fill="#C9A227" stroke={INK} strokeWidth={5} transform={`translate(${60},0)`} />
  </g>
);

const Wall: React.FC<{ color: string }> = ({ color }) => (
  <g>
    <rect x={-1500} y={-600} width={4000} height={2200} fill={color} />
    <rect x={-1500} y={FLOOR} width={4000} height={900} fill="#7A4A2A" />
    <rect x={-1500} y={FLOOR} width={4000} height={24} fill="#5E3820" />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-1500 + i * 360} y1={FLOOR + 24} x2={-1500 + i * 360 - 200} y2={FLOOR + 900} stroke="#6B3F22" strokeWidth={6} />)}
  </g>
);

const Window: React.FC<{ x: number; y: number; w: number; h: number; t: number }> = ({ x, y, w, h, t }) => (
  <g>
    <defs>
      <clipPath id={`win-${x}-${y}`}>
        <rect x={x} y={y} width={w} height={h} />
      </clipPath>
    </defs>
    <g clipPath={`url(#win-${x}-${y})`}>
      <g transform={`translate(${x - 200},${y - 100}) scale(0.6)`}>
        <NightSky t={t} />
      </g>
    </g>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#5E3820" strokeWidth={22} />
    <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke="#5E3820" strokeWidth={14} />
  </g>
);

export type Room = "puja" | "roof" | "kitchen" | "balcony" | "board";

export const DiwaliWorld: React.FC<{ cam: Cam; t: number; room: Room; dim?: number; children?: React.ReactNode }> = ({ cam, t, room, dim = 0, children }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <CartoonDefs />
    <g transform={layer(cam, 0.5)}>
      {(room === "roof" || room === "balcony") && <NightSky t={t} />}
      {(room === "roof" || room === "balcony") && (
        <g>
          {Array.from({ length: 9 }).map((_, i) => {
            const x = -800 + i * 330;
            const h = 260 + rand(i + 3) * 240;
            return (
              <g key={i}>
                <rect x={x} y={1240 - h} width={300} height={h + 400} fill="#151A3B" />
                {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={x + 40 + c * 85} y={1240 - h + 40 + r * 90} width={46} height={50} fill={rand(i * 9 + r * 3 + c) > 0.45 ? "#FFD166" : "#26305C"} opacity={0.9} />))}
                <StringLights x0={x} x1={x + 300} y={1240 - h - 10} t={t + i} />
              </g>
            );
          })}
        </g>
      )}
    </g>
    <g transform={layer(cam, 1)}>
      {room === "puja" && (
        <g>
          <Wall color="#7B2D26" />
          <Window x={560} y={420} w={420} h={520} t={t} />
          <StringLights x0={-100} x1={1200} y={300} t={t} />
          <rect x={120} y={1080} width={760} height={370} fill="#5E3820" stroke={INK} strokeWidth={SW} />
          <Rangoli x={500} y={1620} t={t} />
          {[0, 1, 2, 3, 4].map((i) => <Diya key={i} x={150 + i * 190} y={1780} t={t} i={i} />)}
        </g>
      )}
      {room === "kitchen" && (
        <g>
          <Wall color="#2E5E73" />
          {Array.from({ length: 8 }).map((_, r) => Array.from({ length: 12 }).map((__, c) => <rect key={`${r}${c}`} x={-200 + c * 120} y={700 + r * 90} width={116} height={86} fill={(r + c) % 2 ? "#E8F1F5" : "#D5E5EC"} />))}
          <rect x={-200} y={1150} width={1500} height={300} fill="#8D99AE" stroke={INK} strokeWidth={SW} />
          <rect x={560} y={1090} width={300} height={60} rx={10} fill="#2B2D42" stroke={INK} strokeWidth={6} />
          <g transform="translate(710,1090)">
            <path d="M -90 0 L -70 -140 L 70 -140 L 90 0 Z" fill="#9AA3AD" stroke={INK} strokeWidth={SW} />
            <path d="M 70 -110 Q 150 -110 140 -40" fill="none" stroke={INK} strokeWidth={12} />
            {[0, 1, 2].map((k) => {
              const p = ((t * 0.7 + k / 3) % 1);
              return <circle key={k} cx={-20 + Math.sin(p * 6 + k) * 30} cy={-170 - p * 260} r={24 + p * 30} fill="#fff" opacity={0.6 * (1 - p)} />;
            })}
          </g>
          <StringLights x0={-100} x1={1200} y={560} t={t} />
        </g>
      )}
      {room === "roof" && (
        <g>
          <rect x={-1500} y={1300} width={4000} height={1200} fill="#5C5470" />
          <rect x={-1500} y={1240} width={4000} height={70} fill="#7D7591" stroke={INK} strokeWidth={6} />
          {[0, 1, 2, 3, 4, 5].map((i) => <Diya key={i} x={-100 + i * 260} y={1240} t={t} s={0.7} i={i} />)}
        </g>
      )}
      {room === "balcony" && (
        <g>
          <rect x={-1500} y={1380} width={4000} height={1200} fill="#4A3F5E" />
          {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={-300 + i * 80} y={1120} width={16} height={260} fill="#2B2D42" />)}
          <rect x={-1500} y={1100} width={4000} height={30} rx={10} fill="#2B2D42" />
          <StringLights x0={-200} x1={1300} y={1110} t={t} />
        </g>
      )}
      {room === "board" && (
        <g>
          <rect x={-1500} y={-600} width={4000} height={2600} fill="#6B4226" />
          {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={-200 + rand(i) * 1500} cy={200 + rand(i + 7) * 1500} r={4} fill="#4E2F1A" />)}
          <rect x={60} y={260} width={960} height={1300} rx={24} fill="#C9A36A" stroke={INK} strokeWidth={SW} />
        </g>
      )}
      {children}
      {dim > 0 && <rect x={-2000} y={-1500} width={6000} height={4000} fill="#0a0820" opacity={dim} />}
    </g>
  </svg>
);
