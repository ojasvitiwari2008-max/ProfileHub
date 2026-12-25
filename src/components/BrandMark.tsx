import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { radius, useTheme } from '../theme';

interface BrandMarkProps {
  size?: number;
}

export function BrandMark({ size = 36 }: BrandMarkProps) {
  const { colors } = useTheme();
  const iconSize = Math.round(size * 0.56);

  return (
    <View
      accessible={false}
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: radius.md,
          backgroundColor: colors.primaryContainer,
        },
      ]}
    >
      <Svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill="none"
        stroke={colors.onPrimaryContainer}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" />
        <Circle cx={12} cy={10} r={2.5} />
        <Path d="M8.5 16.5c.8-1.6 2.1-2.5 3.5-2.5s2.7.9 3.5 2.5" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
