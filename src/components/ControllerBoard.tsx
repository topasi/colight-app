import Svg, { Ellipse, G, Path } from 'react-native-svg';

import { BRAND_ORANGE, COLORS } from '@/constants/theme';

import type {
  BlockColors,
  BlockProps,
  ControllerBoardProps,
} from '@/components/ControllerBoard.type';

const BOARD_LENGTH = 88;
const BOARD_DEPTH = 76;
const BOARD_THICKNESS = 4;
const VIEW = { x: -68, y: -12, width: 146, height: 114 };

const BOARD: BlockColors = { top: '#22305A', left: '#141D3A', right: '#0E152B' };
const RELAY: BlockColors = {
  top: COLORS.orangeLight,
  left: BRAND_ORANGE,
  right: COLORS.orangeDark,
};
const METAL: BlockColors = { top: '#DCE3F2', left: '#A3AEC8', right: '#75809C' };
const CHIP: BlockColors = { top: '#2B3247', left: '#0C101C', right: '#070A12' };
const TERMINAL: BlockColors = { top: '#4B587C', left: '#313C5C', right: '#1F2840' };

const RELAYS = [4, 25, 46, 67];
const TERMINALS = [30, 41, 52, 63, 74];
const OPTOCOUPLERS = [48, 57, 66, 75];

// Copper lines on the board, as corners in board coordinates.
const TRACES = [
  [
    [40, 37],
    [48, 37],
  ],
  [
    [40, 41],
    [44, 41],
    [44, 45],
    [62, 45],
    [62, 42],
  ],
  [
    [52, 32],
    [52, 27],
    [34, 27],
    [34, 22],
  ],
  [
    [56, 32],
    [56, 22],
  ],
  [
    [70, 32],
    [70, 27],
    [76, 27],
    [76, 22],
  ],
  [
    [14, 32],
    [14, 22],
  ],
  [
    [52, 54],
    [52, 66],
  ],
  [
    [61, 54],
    [61, 60],
    [63, 66],
  ],
  [
    [79, 54],
    [79, 66],
  ],
  [
    [40, 52],
    [44, 52],
    [44, 62],
    [35, 62],
    [35, 66],
  ],
  [
    [14, 57],
    [14, 68],
  ],
];

const ANTENNA = [
  [4, 35],
  [9, 35],
  [9, 39],
  [4, 39],
  [4, 43],
  [9, 43],
  [9, 47],
  [4, 47],
  [4, 51],
  [9, 51],
];

/**
 * Turns a position on the board into a point in the drawing, seen from the front and above.
 */
const project = (x: number, y: number, z = 0) => `${(x - y) * 0.866} ${(x + y) * 0.56 - z}`;

/**
 * SVG path through positions at one height above the board.
 */
const getLine = (points: number[][], z = 0) =>
  `M${points.map(([x, y]) => project(x, y, z)).join('L')}`;

/**
 * Block on the board, drawn as the three sides that can be seen.
 */
const Block = ({ x, y, z = 0, length, depth, height, colors }: BlockProps) => {
  const top = z + height;
  const endX = x + length;
  const endY = y + depth;

  return (
    <G>
      <Path
        d={`M${project(x, endY, top)}L${project(endX, endY, top)}L${project(endX, endY, z)}L${project(x, endY, z)}Z`}
        fill={colors.left}
      />
      <Path
        d={`M${project(endX, y, top)}L${project(endX, endY, top)}L${project(endX, endY, z)}L${project(endX, y, z)}Z`}
        fill={colors.right}
      />
      <Path
        d={`M${project(x, y, top)}L${project(endX, y, top)}L${project(endX, endY, top)}L${project(x, endY, top)}Z`}
        fill={colors.top}
      />
    </G>
  );
};

/**
 * Drawing of the controller: a circuit board with its ESP32 module, relays, input chips, screw
 * terminals and USB port. Parts at the back come first, so the ones in front cover them.
 */
const ControllerBoard = ({ width }: ControllerBoardProps) => (
  <Svg
    width={width}
    height={(width * VIEW.height) / VIEW.width}
    viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`}
  >
    <Block
      x={0}
      y={0}
      z={-BOARD_THICKNESS}
      length={BOARD_LENGTH}
      depth={BOARD_DEPTH}
      height={BOARD_THICKNESS}
      colors={BOARD}
    />
    {/* Light on the front edges of the board. */}
    <Path
      d={getLine([
        [0, BOARD_DEPTH],
        [BOARD_LENGTH, BOARD_DEPTH],
        [BOARD_LENGTH, 0],
      ])}
      stroke={COLORS.text}
      strokeOpacity={0.35}
      strokeWidth={0.8}
      fill="none"
    />
    {TRACES.map(points => (
      <Path
        key={points.join()}
        d={getLine(points)}
        stroke={COLORS.orangeLight}
        strokeOpacity={0.75}
        strokeWidth={1}
        strokeLinejoin="round"
        fill="none"
      />
    ))}
    {RELAYS.map(x => (
      <Block key={x} x={x} y={4} length={17} depth={18} height={12} colors={RELAY} />
    ))}
    {/* ESP32 module: antenna on the left, metal cover on the right. */}
    <Block x={2} y={32} length={38} depth={24} height={2} colors={CHIP} />
    <Path
      d={getLine(ANTENNA, 2)}
      stroke={COLORS.orangeLight}
      strokeWidth={1}
      strokeLinejoin="round"
      fill="none"
    />
    <Block x={13} y={33} z={2} length={26} depth={22} height={4} colors={METAL} />
    <Block x={48} y={32} length={12} depth={10} height={3} colors={CHIP} />
    <Block x={66} y={32} length={12} depth={10} height={3} colors={CHIP} />
    {OPTOCOUPLERS.map(x => (
      <Block key={x} x={x} y={48} length={6} depth={7} height={3} colors={CHIP} />
    ))}
    <Block x={8} y={66} length={13} depth={12} height={5} colors={METAL} />
    {TERMINALS.map(x => (
      <G key={x}>
        <Block x={x} y={65} length={10} depth={10} height={8} colors={TERMINAL} />
        <Ellipse
          cx={(x + 5 - 70) * 0.866}
          cy={(x + 5 + 70) * 0.56 - 8}
          rx={3.2}
          ry={2.1}
          fill={BRAND_ORANGE}
        />
      </G>
    ))}
  </Svg>
);

export default ControllerBoard;
