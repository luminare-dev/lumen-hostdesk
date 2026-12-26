// Lumen Icons rendered from the vendored TrueType icon font (loaded via expo-font).

import { Text, type StyleProp, type TextStyle } from 'react-native';

const CODEPOINTS = {
  'archive': 57711,
  'bell': 57382,
  'check': 57344,
  'check-circle': 57380,
  'chevron-left': 57370,
  'chevron-right': 57371,
  'clock': 57693,
  'database': 57745,
  'folder': 57708,
  'globe': 57670,
  'info-circle': 57472,
  'key': 57597,
  'layers': 57546,
  'lock': 57595,
  'lock-open': 57596,
  'mail': 57632,
  'pencil': 57356,
  'plus': 57346,
  'power': 57501,
  'refresh': 57354,
  'search': 57348,
  'server': 57746,
  'settings': 57349,
  'shield-check': 57599,
  'trash': 57355,
  'users': 57645,
  'warning': 57374,
  'x': 57345,
} as const;

export type IconName = keyof typeof CODEPOINTS;

export function Icon({
  name,
  size = 20,
  color,
  solid = false,
  style,
}: {
  name: IconName;
  size?: number;
  color: string;
  solid?: boolean;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <Text
      allowFontScaling={false}
      importantForAccessibility="no"
      aria-hidden
      style={[
        {
          fontFamily: solid ? 'LumenIconsSolid' : 'LumenIcons',
          fontSize: size,
          lineHeight: size,
          color,
        },
        style,
      ]}
    >
      {String.fromCodePoint(CODEPOINTS[name])}
    </Text>
  );
}
