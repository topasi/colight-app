import Svg, { Path } from 'react-native-svg';

import { BRAND_ORANGE, COLORS } from '@/constants/theme';

import type { LogoProps } from '@/components/Logo.type';

// Same artwork as design/logo/d-combined.svg.
const VIEW_WIDTH = 374;
const VIEW_HEIGHT = 220;

const LETTERS = [
  'M20 0H80V20H28.3L20 28.3V71.7L28.3 80H80V100H20L0 80V20Z',
  'M112 0H152L172 20V80L152 100H112L92 80V20ZM120.3 20L112 28.3V71.7L120.3 80H143.7L152 71.7V28.3L143.7 20Z',
  'M0 120H20V191.7L28.3 200H68V220H20L0 200Z',
  'M92 164L102 174V220H82V174Z',
  'M134 120H194V140H142.3L134 148.3V191.7L142.3 200H174V182H156V164H194V220H134L114 200V140Z',
  'M206 120H226V160H266V120H286V220H266V180H226V220H206Z',
  'M298 120H374V140H346V220H326V140H298Z',
];

const BEAMS = 'M186 0H322L316 20H186ZM186 40H374L368 60H186ZM186 80H322L316 100H186Z';

const SPARKLE = 'M92 93Q96 122 117 126Q96 130 92 159Q88 130 67 126Q88 122 92 93Z';

/**
 * CoLight logo, or one part of it, drawn as vector so it stays sharp at any size.
 */
const Logo = ({ height, part, letter }: LogoProps) => (
  <Svg
    width={(height * VIEW_WIDTH) / VIEW_HEIGHT}
    height={height}
    viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
    accessible={!part}
    accessibilityRole="image"
    accessibilityLabel={part ? undefined : 'CoLight'}
  >
    {(!part || part === 'letters') && (
      <Path
        d={letter === undefined ? LETTERS.join('') : LETTERS[letter]}
        fill={COLORS.text}
        fillRule="evenodd"
      />
    )}
    {(!part || part === 'beams') && <Path d={BEAMS} fill={BRAND_ORANGE} />}
    {(!part || part === 'sparkle') && <Path d={SPARKLE} fill={BRAND_ORANGE} />}
  </Svg>
);

export default Logo;
