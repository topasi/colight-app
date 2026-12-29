import { useId } from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

import { POPUP_LOOKS } from '@/constants/popup';
import { COLORS } from '@/constants/theme';

import type { ComponentType } from 'react';
import type { PopupType } from '@/constants/popup.type';
import type { PopupArtProps, PopupShapeProps } from '@/components/PopupArt.type';

const STAR_PATH = 'M0 -10 Q1.5 -1.5 10 0 Q1.5 1.5 0 10 Q-1.5 1.5 -10 0 Q-1.5 -1.5 0 -10 Z';
const STARS = [
  { x: 50, y: 48, scale: 0.95, isTinted: true },
  { x: 190, y: 36, scale: 0.8, isTinted: false },
  { x: 202, y: 102, scale: 0.55, isTinted: true },
  { x: 41, y: 114, scale: 0.5, isTinted: false },
];
const DOTS = [
  { x: 74, y: 20, radius: 2, isTinted: true },
  { x: 166, y: 14, radius: 1.8, isTinted: false },
  { x: 220, y: 66, radius: 2, isTinted: true },
  { x: 26, y: 78, radius: 1.8, isTinted: false },
  { x: 46, y: 144, radius: 1.8, isTinted: true },
  { x: 196, y: 142, radius: 2.2, isTinted: false },
];

/**
 * Trash can that a sheet of paper falls into, with its lid lifted.
 */
const DeleteShape = ({ body, paper, deep, light }: PopupShapeProps) => (
  <>
    <G transform="rotate(-12 118 50)">
      <Rect x={93} y={18} width={52} height={70} rx={7} fill={paper} />
      <Rect x={102} y={28} width={22} height={5} rx={2.5} fill={deep} fillOpacity={0.55} />
      <Rect x={102} y={38} width={34} height={4} rx={2} fill={deep} fillOpacity={0.25} />
    </G>
    <Path
      d="M81 74 H159 L152 138 Q151 147 142 147 H98 Q89 147 88 138 Z"
      fill={body}
      strokeLinejoin="round"
    />
    <Path d="M81 74 H159 L158.3 80 H81.7 Z" fill={deep} fillOpacity={0.45} />
    <Path
      d="M103 91 L105 133 M120 91 V133 M137 91 L135 133"
      stroke={light}
      strokeOpacity={0.7}
      strokeWidth={5}
      strokeLinecap="round"
    />
    <G transform="rotate(-14 120 60)">
      <Path
        d="M107 54 V49 Q107 43 113 43 H127 Q133 43 133 49 V54"
        stroke={light}
        strokeWidth={5}
        fill="none"
      />
      <Rect x={72} y={53} width={96} height={12} rx={6} fill={body} />
      <Rect x={78} y={55} width={60} height={3} rx={1.5} fill={COLORS.text} fillOpacity={0.45} />
    </G>
  </>
);

/**
 * Award seal with a check mark, on two ribbons.
 */
const SuccessShape = ({ body, paper, deep, light }: PopupShapeProps) => (
  <>
    <Path d="M98 98 L84 146 L100 139 L110 151 L120 108 Z" fill={deep} />
    <Path d="M142 98 L156 146 L140 139 L130 151 L120 108 Z" fill={deep} />
    {/* The wide stroke rounds the points of the seal. */}
    <Path
      d="M120 14 L133 21.5 L148 21.5 L155.5 34.5 L168.5 42 V57 L176 70 L168.5 83 V98 L155.5 105.5 L148 118.5 H133 L120 126 L107 118.5 H92 L84.5 105.5 L71.5 98 V83 L64 70 L71.5 57 V42 L84.5 34.5 L92 21.5 H107 Z"
      fill={body}
      stroke={body}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <Circle cx={120} cy={70} r={39} fill={deep} fillOpacity={0.35} />
    <Circle
      cx={120}
      cy={70}
      r={39}
      stroke={light}
      strokeOpacity={0.6}
      strokeWidth={2}
      fill="none"
    />
    <Path
      d="M102 71 L115 84 L139 58"
      stroke={paper}
      strokeWidth={10}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </>
);

/**
 * Speech bubble with the letter i, in front of a sheet of paper.
 */
const InfoShape = ({ body, paper, deep, light }: PopupShapeProps) => (
  <>
    <G transform="rotate(10 156 88)">
      <Rect x={122} y={50} width={62} height={80} rx={8} fill={paper} />
      <Rect x={150} y={96} width={24} height={4} rx={2} fill={deep} fillOpacity={0.3} />
      <Rect x={140} y={106} width={34} height={4} rx={2} fill={deep} fillOpacity={0.3} />
      <Rect x={134} y={116} width={26} height={4} rx={2} fill={deep} fillOpacity={0.3} />
    </G>
    <Path
      d="M108 18 A48 48 0 1 1 92 111 L68 122 Q63 124 65 119 L73 99 A48 48 0 0 1 108 18 Z"
      fill={body}
    />
    <Path
      d="M73 58 A37 37 0 0 1 100 30"
      stroke={light}
      strokeOpacity={0.8}
      strokeWidth={5}
      strokeLinecap="round"
      fill="none"
    />
    <Circle cx={108} cy={45} r={6.5} fill={COLORS.text} />
    <Path
      d="M101 61 H109 V87 M100 88 H118"
      stroke={COLORS.text}
      strokeWidth={9}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </>
);

/**
 * Rounded warning triangle with an exclamation mark.
 */
const WarningShape = ({ body, deep, light }: PopupShapeProps) => (
  <>
    <Path
      d="M120 32 L172 130 H68 Z"
      fill={deep}
      stroke={deep}
      strokeWidth={24}
      strokeLinejoin="round"
      transform="translate(0 5)"
    />
    <Path
      d="M120 32 L172 130 H68 Z"
      fill={body}
      stroke={body}
      strokeWidth={24}
      strokeLinejoin="round"
    />
    <Path
      d="M112 32 L65 121"
      stroke={light}
      strokeOpacity={0.85}
      strokeWidth={5}
      strokeLinecap="round"
    />
    <Path d="M113 62 Q113 55 120 55 Q127 55 127 62 L124.5 96 Q120 101 115.5 96 Z" fill="#3A1E00" />
    <Circle cx={120} cy={116} r={7} fill="#3A1E00" />
  </>
);

const SHAPES: Record<PopupType, ComponentType<PopupShapeProps>> = {
  delete: DeleteShape,
  success: SuccessShape,
  info: InfoShape,
  warning: WarningShape,
};

/**
 * Illustration at the top of a popup: an object in the colour of its type, on a soft glow with
 * sparkles around it.
 */
const PopupArt = ({ type }: PopupArtProps) => {
  const gradientId = useId();
  const { light, base, deep } = POPUP_LOOKS[type];
  const Shape = SHAPES[type];

  return (
    <Svg width={240} height={160} viewBox="0 0 240 160">
      <Defs>
        <RadialGradient id={`${gradientId}-glow`} cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0" stopColor={base} stopOpacity={0.38} />
          <Stop offset="0.5" stopColor={base} stopOpacity={0.14} />
          <Stop offset="1" stopColor={base} stopOpacity={0} />
        </RadialGradient>
        <RadialGradient id={`${gradientId}-shadow`} cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0" stopColor={COLORS.nightBlack} stopOpacity={0.7} />
          <Stop offset="1" stopColor={COLORS.nightBlack} stopOpacity={0} />
        </RadialGradient>
        {/* Spans the whole object, so its parts are lit as one. */}
        <LinearGradient
          id={`${gradientId}-body`}
          gradientUnits="userSpaceOnUse"
          x1={75}
          y1={20}
          x2={165}
          y2={145}
        >
          <Stop offset="0" stopColor={light} />
          <Stop offset="0.45" stopColor={base} />
          <Stop offset="1" stopColor={deep} />
        </LinearGradient>
        <LinearGradient
          id={`${gradientId}-paper`}
          gradientUnits="userSpaceOnUse"
          x1={90}
          y1={20}
          x2={160}
          y2={130}
        >
          <Stop offset="0" stopColor={COLORS.text} />
          <Stop offset="1" stopColor="#B9C8F5" />
        </LinearGradient>
      </Defs>
      <Ellipse cx={120} cy={80} rx={118} ry={79} fill={`url(#${gradientId}-glow)`} />
      <Ellipse cx={120} cy={149} rx={56} ry={8} fill={`url(#${gradientId}-shadow)`} />
      {STARS.map(({ x, y, scale, isTinted }) => (
        <Path
          key={`${x}-${y}`}
          d={STAR_PATH}
          transform={`translate(${x} ${y}) scale(${scale})`}
          fill={isTinted ? light : COLORS.glowWhite}
        />
      ))}
      {DOTS.map(({ x, y, radius, isTinted }) => (
        <Circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={radius}
          fill={isTinted ? base : COLORS.glowWhite}
          fillOpacity={0.65}
        />
      ))}
      <Shape
        body={`url(#${gradientId}-body)`}
        paper={`url(#${gradientId}-paper)`}
        deep={deep}
        light={light}
      />
    </Svg>
  );
};

export default PopupArt;
