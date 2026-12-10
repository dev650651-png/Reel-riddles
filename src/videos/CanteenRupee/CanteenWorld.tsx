// CanteenRupee set: a college canteen. Back wall with menu + notice board, counter with chai urn and samosas, a front table with plates.
import React from "react";
import { CartoonDefs, INK, SW } from "../../lib/cartoon";
import { rand } from "../../lib/physics";
import { Cam, layer } from "../../lib/ui";

export const TABLE_Y = 1290; // top of the front table
export const FEET = 1560; // where people standing behind the table/counter would have their feet (hidden)

export const Note: React.FC<{ x: number; y: number; v: number; rot?: number; s?: number }> = ({ x, y, v, rot = 0, s = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-80} y={-40} width={160} height={80} rx={8} fill={v === 10 ? "#E9B872" : "#9BD39B"} stroke={INK} strokeWidth={6} />
    <circle cx={-40} cy={0} r={20} fill="none" stroke={INK} strokeWidth={4} opacity={0.5} />
    <text x={30} y={16} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={44} fill={INK}>{v}</text>
  </g>
);

export const Coin: React.FC<{ x: number; y: number; v?: number; spin?: number; s?: number }> = ({ x, y, v = 2, spin = 1, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s * Math.max(0.15, Math.abs(spin))},${s})`}>
    <circle r={34} fill="#D9DEE5" stroke={INK} strokeWidth={6} />
    <circle r={24} fill="none" stroke="#9AA3AD" strokeWidth={4} />
    {Math.abs(spin) > 0.5 && <text y={14} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={38} fill={INK}>{v}</text>}
  </g>
);

export const BillSlip: React.FC<{ x: number; y: number; amount: string; cross?: number; newAmount?: string; rot?: number }> = ({ x, y, amount, cross = 0, newAmount, rot = -4 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <path d="M -120 -150 L 120 -150 L 120 130 L 100 150 L 80 130 L 60 150 L 40 130 L 20 150 L 0 130 L -20 150 L -40 130 L -60 150 L -80 130 L -100 150 L -120 130 Z" fill="#FFFDF5" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <text x={0} y={-90} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={40} fill="#C0392B">BILL</text>
    {[-50, -20].map((ly) => <line key={ly} x1={-90} y1={ly} x2={90} y2={ly} stroke="#C9C9C9" strokeWidth={5} />)}
    <text x={0} y={60} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={64} fill={INK}>RS {amount}</text>
    {cross > 0 && <line x1={-90} y1={40} x2={-90 + 180 * cross} y2={40} stroke="#E63946" strokeWidth={12} strokeLinecap="round" />}
    {newAmount && cross >= 1 && <text x={40} y={118} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={54} fill="#2A9D8F" transform="rotate(-8 40 118)">RS {newAmount}</text>}
  </g>
);

const Back: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-1500} y={-800} width={4000} height={2400} fill="#CFE8D5" />
    <rect x={-1500} y={1100} width={4000} height={60} fill="#A8CDB2" />
    {/* menu board */}
    <g transform="translate(240,520)">
      <rect x={-200} y={-170} width={400} height={340} rx={16} fill="#2F4F3A" stroke="#6B4226" strokeWidth={18} />
      <text x={0} y={-100} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={46} fill="#FFE14D">MENU</text>
      {["SAMOSA  10", "CHAI  10", "VADA PAV  15", "MAGGI  20"].map((m, i) => (
        <text key={m} x={0} y={-40 + i * 52} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={34} fill="#fff">{m}</text>
      ))}
    </g>
    {/* notice board */}
    <g transform="translate(800,480)">
      <rect x={-170} y={-130} width={340} height={260} fill="#C9A36A" stroke="#6B4226" strokeWidth={14} />
      {[[-90, -60, "#FFF3C4"], [40, -40, "#B8E0FF"], [-40, 50, "#FFD6E0"], [90, 60, "#E2F7C9"]].map(([x, y, c], i) => (
        <g key={i} transform={`rotate(${(i - 1.5) * 6} ${x} ${y})`}>
          <rect x={(x as number) - 55} y={(y as number) - 45} width={110} height={90} fill={c as string} stroke={INK} strokeWidth={3} />
          <circle cx={x as number} cy={(y as number) - 40} r={8} fill="#E63946" />
        </g>
      ))}
    </g>
    {/* ceiling fan */}
    <g transform="translate(540,60)">
      <line x1={0} y1={-200} x2={0} y2={0} stroke={INK} strokeWidth={10} />
      <g transform={`scale(1,0.25) rotate(${t * 400})`}>
        {[0, 120, 240].map((a) => <rect key={a} x={-20} y={0} width={40} height={300} rx={14} fill="#8D99AE" stroke={INK} strokeWidth={6} transform={`rotate(${a})`} />)}
      </g>
      <circle r={30} fill="#5A5266" stroke={INK} strokeWidth={6} />
    </g>
  </g>
);

export const Counter: React.FC<{ x: number; t: number }> = ({ x, t }) => (
  <g transform={`translate(${x},0)`}>
    {/* chai urn */}
    <g transform="translate(260,1050)">
      <rect x={-80} y={-180} width={160} height={180} rx={30} fill="#C9CED6" stroke={INK} strokeWidth={SW} />
      <rect x={-50} y={-210} width={100} height={40} rx={10} fill="#9AA3AD" stroke={INK} strokeWidth={6} />
      <rect x={-12} y={-30} width={60} height={20} rx={6} fill="#5A5266" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((k) => {
        const p = (t * 0.6 + k / 3) % 1;
        return <circle key={k} cx={Math.sin(p * 6 + k) * 24} cy={-230 - p * 200} r={18 + p * 24} fill="#fff" opacity={0.55 * (1 - p)} />;
      })}
    </g>
    {/* samosa tray */}
    <g transform="translate(-170,1060)">
      <ellipse rx={150} ry={30} fill="#C9CED6" stroke={INK} strokeWidth={6} />
      {[-90, -30, 30, 90].map((sx, i) => <path key={i} d={`M ${sx - 34} -6 L ${sx} -64 L ${sx + 34} -6 Z`} fill="#E9A23B" stroke={INK} strokeWidth={6} strokeLinejoin="round" />)}
    </g>
    <rect x={-330} y={1060} width={660} height={500} fill="#8B5A2B" stroke={INK} strokeWidth={SW} />
    <rect x={-350} y={1040} width={700} height={40} rx={10} fill="#A66B33" stroke={INK} strokeWidth={SW} />
    {[0, 1, 2].map((i) => <rect key={i} x={-290 + i * 200} y={1120} width={180} height={380} rx={8} fill="#7A4A22" stroke={INK} strokeWidth={5} />)}
  </g>
);

export const Table: React.FC<{ t: number; plates?: boolean }> = ({ plates = true }) => (
  <g>
    <rect x={-200} y={TABLE_Y} width={1480} height={420} fill="#B07A3E" stroke={INK} strokeWidth={SW} />
    <rect x={-220} y={TABLE_Y - 24} width={1520} height={40} rx={12} fill="#C98F55" stroke={INK} strokeWidth={SW} />
    {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-200} y1={TABLE_Y + 60 + i * 60} x2={1280} y2={TABLE_Y + 60 + i * 60} stroke="#9C6A33" strokeWidth={5} opacity={0.6 + rand(i) * 0.2} />)}
    {plates && [230, 540, 850].map((x) => (
      <g key={x}>
        <ellipse cx={x} cy={TABLE_Y - 8} rx={110} ry={22} fill="#D9DEE5" stroke={INK} strokeWidth={6} />
        <path d={`M ${x - 40} ${TABLE_Y - 14} L ${x - 10} ${TABLE_Y - 56} L ${x + 20} ${TABLE_Y - 14} Z`} fill="#E9A23B" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <rect x={x + 40} y={TABLE_Y - 70} width={40} height={56} rx={6} fill="#F4E3C1" stroke={INK} strokeWidth={5} opacity={0.9} />
      </g>
    ))}
  </g>
);

export const CanteenWorld: React.FC<{ cam: Cam; t: number; dim?: number; back?: React.ReactNode; children?: React.ReactNode; front?: React.ReactNode; counterX?: number; table?: boolean }> = ({
  cam, t, dim = 0, back, children, front, counterX, table = true,
}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <CartoonDefs />
    <g transform={layer(cam, 0.6)}>
      <Back t={t} />
    </g>
    <g transform={layer(cam, 1)}>
      <rect x={-1500} y={1160} width={4000} height={1200} fill="#E7D3B1" />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={-1500 + i * 300} y1={1160} x2={-1500 + i * 300 - 400} y2={2300} stroke="#D8C29C" strokeWidth={6} />)}
      {back}
      {counterX !== undefined && <Counter x={counterX} t={t} />}
      {children}
      {table && <Table t={t} />}
      {front}
      {dim > 0 && <rect x={-2000} y={-1500} width={6000} height={4000} fill="#1a1030" opacity={dim} />}
    </g>
  </svg>
);
