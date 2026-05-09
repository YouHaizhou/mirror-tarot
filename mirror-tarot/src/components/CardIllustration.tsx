import React from 'react';
import Svg, {
  Circle,
  Rect,
  Path,
  Line,
  Polygon,
  Ellipse,
  G,
  Defs,
  RadialGradient,
  Stop,
} from 'react-native-svg';

interface Props {
  cardId: number;
  size: number;
}

/* ── 配色 ── */
const C = {
  gold: '#D4AF37',
  goldLight: '#F0D060',
  sky: '#1A1A3E',
  skin: '#F5D0A9',
  skinShadow: '#D4A574',
  white: '#F5F0E8',
  dark: '#1A1A2E',
  red: '#C44B4B',
  blue: '#5B8FB9',
  green: '#6BAF6B',
  purple: '#7B68EE',
  orange: '#E8943A',
  grey: '#6B6B7B',
  rose: '#E8A0BF',
  teal: '#5EC4B0',
};

/* ── 可复用形状 ── */
function Star5({
  cx,
  cy,
  r,
  fill,
  opacity = 1,
}: {
  cx: number;
  cy: number;
  r: number;
  fill: string;
  opacity?: number;
}) {
  const points = [];
  for (let i = 0; i < 10; i++) {
    const angle = (Math.PI / 2) * -1 + (Math.PI / 5) * i;
    const radius = i % 2 === 0 ? r : r * 0.4;
    points.push(`${cx + radius * Math.cos(angle)},${cy + radius * Math.sin(angle)}`);
  }
  return <Polygon points={points.join(' ')} fill={fill} opacity={opacity} />;
}

function CrescentMoon({
  cx,
  cy,
  r,
  fill,
}: {
  cx: number;
  cy: number;
  r: number;
  fill: string;
}) {
  return (
    <G>
      <Circle cx={cx} cy={cy} r={r} fill={fill} />
      <Circle cx={cx + r * 0.4} cy={cy - r * 0.2} r={r * 0.8} fill={C.sky} />
    </G>
  );
}

function SimpleFigure({
  x,
  y,
  scale = 1,
  bodyColor = C.skin,
}: {
  x: number;
  y: number;
  scale?: number;
  bodyColor?: string;
}) {
  const s = scale;
  return (
    <G>
      {/* 头 */}
      <Circle cx={x} cy={y - 20 * s} r={10 * s} fill={bodyColor} />
      {/* 身体 */}
      <Rect
        x={x - 7 * s}
        y={y - 10 * s}
        width={14 * s}
        height={18 * s}
        rx={4 * s}
        fill={bodyColor}
      />
      {/* 双腿 */}
      <Rect
        x={x - 5 * s}
        y={y + 8 * s}
        width={4 * s}
        height={10 * s}
        rx={2 * s}
        fill={bodyColor}
      />
      <Rect
        x={x + 1 * s}
        y={y + 8 * s}
        width={4 * s}
        height={10 * s}
        rx={2 * s}
        fill={bodyColor}
      />
    </G>
  );
}

/* ── 22 张牌 ── */
function renderCard(id: number, size: number) {
  const vb = 100; // viewBox 0-100
  const scale = size / vb;

  switch (id) {
    // 0 – 愚者
    case 0:
      return (
        <G>
          <Circle cx={30} cy={72} r={4} fill={C.green} />
          <Circle cx={75} cy={20} r={12} fill={C.goldLight} opacity={0.9} />
          <Star5 cx={75} cy={20} r={14} fill={C.gold} />
          <SimpleFigure x={50} y={72} scale={1.1} />
          <Rect x={18} y={80} width={6} height={10} rx={2} fill={C.white} opacity={0.6} />
        </G>
      );

    // 1 – 魔术师
    case 1:
      return (
        <G>
          <Rect x={35} y={68} width={30} height={4} rx={2} fill={C.gold} />
          <Circle cx={38} cy={66} r={3} fill={C.red} />
          <Circle cx={50} cy={66} r={3} fill={C.teal} />
          <Circle cx={62} cy={66} r={3} fill={C.gold} />
          <Line x1={50} y1={25} x2={50} y2={62} stroke={C.gold} strokeWidth={2} />
          <Circle cx={50} cy={22} r={5} fill={C.goldLight} />
          <SimpleFigure x={50} y={68} scale={1} />
        </G>
      );

    // 2 – 女祭司
    case 2:
      return (
        <G>
          <Rect x={22} y={28} width={6} height={42} rx={3} fill={C.grey} />
          <Rect x={72} y={28} width={6} height={42} rx={3} fill={C.grey} />
          <Circle cx={25} cy={28} r={3} fill={C.dark} />
          <Circle cx={75} cy={28} r={3} fill={C.dark} />
          <CrescentMoon cx={50} cy={70} r={6} fill={C.white} />
          <SimpleFigure x={50} y={56} scale={1.1} bodyColor={C.white} />
        </G>
      );

    // 3 – 皇后
    case 3:
      return (
        <G>
          <Circle cx={50} cy={24} r={10} fill={C.gold} opacity={0.15} />
          <Star5 cx={30} cy={18} r={5} fill={C.gold} />
          <Star5 cx={65} cy={14} r={4} fill={C.gold} />
          <Star5 cx={78} cy={24} r={3} fill={C.goldLight} />
          <Rect x={20} y={56} width={60} height={6} rx={3} fill={C.gold} opacity={0.4} />
          <SimpleFigure x={50} y={56} scale={1.1} bodyColor={C.rose} />
        </G>
      );

    // 4 – 皇帝
    case 4:
      return (
        <G>
          <Rect x={20} y={52} width={60} height={5} rx={2} fill={C.red} opacity={0.5} />
          <Path
            d="M 20 52 L 30 38 L 50 42 L 70 38 L 80 52"
            fill={C.gold}
            opacity={0.3}
          />
          <SimpleFigure x={50} y={56} scale={1.05} bodyColor={C.skin} />
          <Circle cx={35} cy={60} r={3} fill={C.gold} />
          <Circle cx={65} cy={60} r={3} fill={C.gold} />
        </G>
      );

    // 5 – 教皇
    case 5:
      return (
        <G>
          <Rect x={28} y={30} width={6} height={38} rx={3} fill={C.grey} />
          <Rect x={66} y={30} width={6} height={38} rx={3} fill={C.grey} />
          <Circle cx={50} cy={20} r={6} fill={C.gold} />
          <SimpleFigure x={50} y={52} scale={1} bodyColor={C.white} />
          <Circle cx={34} cy={66} r={3} fill={C.gold} />
          <Circle cx={66} cy={66} r={3} fill={C.gold} />
        </G>
      );

    // 6 – 恋人
    case 6:
      return (
        <G>
          <Circle cx={50} cy={18} r={7} fill={C.rose} opacity={0.5} />
          <Star5 cx={50} cy={18} r={8} fill={C.goldLight} opacity={0.6} />
          <SimpleFigure x={38} y={62} scale={0.85} bodyColor={C.rose} />
          <SimpleFigure x={62} y={60} scale={0.85} bodyColor={C.skin} />
        </G>
      );

    // 7 – 战车
    case 7:
      return (
        <G>
          <Rect x={22} y={70} width={56} height={4} rx={2} fill={C.gold} />
          <Circle cx={28} cy={80} r={5} fill={C.dark} stroke={C.gold} strokeWidth={1.5} />
          <Circle cx={72} cy={80} r={5} fill={C.dark} stroke={C.gold} strokeWidth={1.5} />
          <SimpleFigure x={50} y={54} scale={1.05} />
          <Star5 cx={50} cy={20} r={5} fill={C.gold} />
        </G>
      );

    // 8 – 力量
    case 8:
      return (
        <G>
          <Ellipse cx={34} cy={70} rx={14} ry={9} fill={C.orange} />
          <Circle cx={24} cy={64} r={7} fill={C.orange} />
          <Circle cx={24} cy={62} r={1.5} fill={C.dark} />
          <Circle cx={24} cy={66} r={1} fill={C.dark} />
          <SimpleFigure x={60} y={62} scale={0.95} />
        </G>
      );

    // 9 – 隐者
    case 9:
      return (
        <G>
          <Circle cx={50} cy={34} r={7} fill={C.goldLight} opacity={0.7} />
          <Circle cx={50} cy={34} r={5} fill={C.gold} />
          <SimpleFigure x={50} y={62} scale={1} bodyColor={C.grey} />
          <Line x1={50} y1={58} x2={70} y2={78} stroke={C.grey} strokeWidth={2} />
        </G>
      );

    // 10 – 命运之轮
    case 10:
      return (
        <G>
          <Circle cx={50} cy={48} r={18} fill="none" stroke={C.gold} strokeWidth={3} />
          <Circle cx={50} cy={48} r={4} fill={C.gold} />
          <Line x1={50} y1={30} x2={50} y2={66} stroke={C.gold} strokeWidth={1} />
          <Line x1={32} y1={48} x2={68} y2={48} stroke={C.gold} strokeWidth={1} />
          <SimpleFigure x={28} y={40} scale={0.5} />
          <SimpleFigure x={72} y={56} scale={0.5} bodyColor={C.grey} />
        </G>
      );

    // 11 – 正义
    case 11:
      return (
        <G>
          <Line x1={50} y1={28} x2={50} y2={22} stroke={C.gold} strokeWidth={2} />
          <Line x1={38} y1={34} x2={62} y2={34} stroke={C.gold} strokeWidth={2} />
          <Circle cx={38} cy={36} r={3} fill={C.gold} />
          <Circle cx={62} cy={36} r={3} fill={C.gold} />
          <SimpleFigure x={50} y={62} scale={1} bodyColor={C.white} />
          <Line x1={50} y1={62} x2={74} y2={74} stroke={C.grey} strokeWidth={1.5} />
        </G>
      );

    // 12 – 倒吊人
    case 12:
      return (
        <G>
          <Line x1={28} y1={22} x2={72} y2={22} stroke={C.gold} strokeWidth={2} />
          <Line x1={50} y1={22} x2={50} y2={44} stroke={C.gold} strokeWidth={2} />
          <Circle cx={50} cy={64} r={9} fill={C.skin} />
          <Rect x={43} y={46} width={14} height={16} rx={4} fill={C.white} />
          <Rect x={45} y={28} width={4} height={18} rx={2} fill={C.skin} />
          <Rect x={51} y={28} width={4} height={18} rx={2} fill={C.skin} />
        </G>
      );

    // 13 – 死神
    case 13:
      return (
        <G>
          <Circle cx={50} cy={32} r={10} fill={C.white} />
          <Circle cx={46} cy={30} r={2} fill={C.dark} />
          <Circle cx={54} cy={30} r={2} fill={C.dark} />
          <Rect x={44} y={40} width={12} height={12} rx={3} fill={C.dark} />
          <Line x1={50} y1={52} x2={78} y2={78} stroke={C.grey} strokeWidth={2.5} />
          <Circle cx={20} cy={74} r={3} fill={C.white} opacity={0.4} />
          <Circle cx={80} cy={70} r={2} fill={C.white} opacity={0.3} />
        </G>
      );

    // 14 – 节制
    case 14:
      return (
        <G>
          <Circle cx={50} cy={22} r={8} fill={C.gold} opacity={0.2} />
          <Star5 cx={50} cy={22} r={9} fill={C.goldLight} opacity={0.4} />
          <SimpleFigure x={50} y={56} scale={1} bodyColor={C.white} />
          <Path
            d="M 42 40 L 42 52 L 58 48 L 58 36 Z"
            fill={C.teal}
            opacity={0.7}
          />
          <Path
            d="M 58 42 L 58 56 L 42 52 L 42 40 Z"
            fill={C.blue}
            opacity={0.7}
          />
          <Line x1={50} y1={36} x2={50} y2={56} stroke={C.white} strokeWidth={1} opacity={0.5} />
        </G>
      );

    // 15 – 恶魔
    case 15:
      return (
        <G>
          <Circle cx={50} cy={24} r={10} fill={C.dark} />
          <Polygon points="40,14 45,6 50,12 55,6 60,14" fill={C.red} />
          <Circle cx={46} cy={22} r={1.5} fill={C.red} />
          <Circle cx={54} cy={22} r={1.5} fill={C.red} />
          <Rect x={40} y={34} width={20} height={14} rx={4} fill={C.dark} />
          <Line x1={50} y1={48} x2={50} y2={68} stroke={C.dark} strokeWidth={2} />
          <SimpleFigure x={34} y={74} scale={0.6} bodyColor={C.grey} />
          <SimpleFigure x={66} y={74} scale={0.6} bodyColor={C.grey} />
          <Line x1={40} y1={60} x2={30} y2={72} stroke={C.grey} strokeWidth={1} />
          <Line x1={60} y1={60} x2={70} y2={72} stroke={C.grey} strokeWidth={1} />
        </G>
      );

    // 16 – 高塔
    case 16:
      return (
        <G>
          <Rect x={36} y={28} width={28} height={46} rx={3} fill={C.grey} />
          <Rect x={38} y={32} width={10} height={8} rx={1} fill={C.gold} opacity={0.4} />
          <Rect x={52} y={32} width={10} height={8} rx={1} fill={C.gold} opacity={0.4} />
          <Rect x={38} y={46} width={10} height={8} rx={1} fill={C.gold} opacity={0.4} />
          <Polygon points="48,20 50,10 52,20" fill={C.gold} />
          <Path d="M 50 10 L 44 6 L 56 6 Z" fill={C.goldLight} />
          <Circle cx={30} cy={52} r={3} fill={C.orange} />
          <Circle cx={70} cy={60} r={2.5} fill={C.orange} />
          <Circle cx={38} cy={68} r={2} fill={C.white} opacity={0.5} />
          <Circle cx={64} cy={72} r={2} fill={C.white} opacity={0.4} />
        </G>
      );

    // 17 – 星星
    case 17:
      return (
        <G>
          <Star5 cx={50} cy={22} r={10} fill={C.gold} />
          <Star5 cx={22} cy={14} r={4} fill={C.goldLight} opacity={0.6} />
          <Star5 cx={76} cy={16} r={3.5} fill={C.goldLight} opacity={0.6} />
          <Star5 cx={40} cy={10} r={2.5} fill={C.white} opacity={0.5} />
          <Star5 cx={62} cy={8} r={2} fill={C.white} opacity={0.4} />
          <SimpleFigure x={40} y={70} scale={0.9} />
          <Path
            d="M 36 58 L 28 72 L 36 72 Z"
            fill={C.teal}
            opacity={0.6}
          />
        </G>
      );

    // 18 – 月亮
    case 18:
      return (
        <G>
          <Circle cx={50} cy={28} r={14} fill={C.white} opacity={0.8} />
          <Circle cx={56} cy={24} r={11} fill={C.sky} />
          <Circle cx={46} cy={26} r={1.5} fill={C.dark} />
          <Circle cx={52} cy={22} r={1} fill={C.dark} />
          <Path d="M 48 34 Q 50 38 52 34" fill="none" stroke={C.dark} strokeWidth={0.8} />
          <Ellipse cx={26} cy={68} rx={10} ry={7} fill={C.grey} />
          <Ellipse cx={74} cy={70} rx={8} ry={6} fill={C.goldLight} opacity={0.5} />
          <Circle cx={50} cy={82} r={5} fill={C.teal} opacity={0.5} />
        </G>
      );

    // 19 – 太阳
    case 19:
      return (
        <G>
          <Circle cx={50} cy={26} r={16} fill={C.goldLight} opacity={0.6} />
          <Circle cx={50} cy={26} r={11} fill={C.gold} />
          <Circle cx={46} cy={24} r={1.5} fill={C.dark} />
          <Circle cx={54} cy={24} r={1.5} fill={C.dark} />
          <Path d="M 46 30 Q 50 34 54 30" fill="none" stroke={C.dark} strokeWidth={1} />
          <Star5 cx={50} cy={26} r={19} fill={C.goldLight} opacity={0.3} />
          <SimpleFigure x={50} y={72} scale={0.7} bodyColor={C.rose} />
        </G>
      );

    // 20 – 审判
    case 20:
      return (
        <G>
          <Circle cx={50} cy={18} r={10} fill={C.gold} opacity={0.2} />
          <Line x1={50} y1={14} x2={58} y2={8} stroke={C.gold} strokeWidth={2} />
          <Rect x={54} y={5} width={12} height={6} rx={2} fill={C.gold} />
          <SimpleFigure x={32} y={68} scale={0.7} bodyColor={C.white} />
          <SimpleFigure x={50} y={70} scale={0.7} bodyColor={C.white} />
          <SimpleFigure x={68} y={66} scale={0.7} bodyColor={C.white} />
          <Rect x={26} y={54} width={8} height={12} rx={2} fill={C.dark} opacity={0.3} />
        </G>
      );

    // 21 – 世界
    case 21:
      return (
        <G>
          <Ellipse cx={50} cy={48} rx={20} ry={26} fill="none" stroke={C.gold} strokeWidth={2} />
          <Ellipse cx={50} cy={48} rx={18} ry={24} fill={C.gold} opacity={0.08} />
          <SimpleFigure x={50} y={52} scale={0.8} bodyColor={C.rose} />
          <Circle cx={30} cy={30} r={4} fill={C.teal} opacity={0.5} />
          <Circle cx={70} cy={30} r={4} fill={C.orange} opacity={0.5} />
          <Circle cx={30} cy={66} r={4} fill={C.purple} opacity={0.5} />
          <Circle cx={70} cy={66} r={4} fill={C.green} opacity={0.5} />
        </G>
      );

    default:
      return (
        <G>
          <Circle cx={50} cy={45} r={15} fill={C.gold} opacity={0.2} />
          <Star5 cx={50} cy={45} r={16} fill={C.gold} opacity={0.3} />
        </G>
      );
  }
}

export default function CardIllustration({ cardId, size }: Props) {
  return (
    <Svg width={size} height={size * 0.72} viewBox="0 0 100 90">
      <Defs>
        <RadialGradient id="bgGrad" cx="50%" cy="50%" r="60%">
          <Stop offset="0%" stopColor="#1E1E3E" stopOpacity="0.6" />
          <Stop offset="100%" stopColor="#0F0F1A" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Rect x={0} y={0} width={100} height={90} rx={8} fill="url(#bgGrad)" />
      {renderCard(cardId, size)}
    </Svg>
  );
}
