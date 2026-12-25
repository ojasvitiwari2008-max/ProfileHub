import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { BrandMark } from './BrandMark';
import { spacing, typography, useTheme } from '../theme';

interface AppHeaderProps {
  title: string;
  showBrandMark?: boolean;
  onBackPress?: () => void;
  backAccessibilityLabel?: string;
}

export function AppHeader({
  title,
  showBrandMark = true,
  onBackPress,
  backAccessibilityLabel = 'Go back',
}: AppHeaderProps) {
  const { colors } = useTheme();

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[
        styles.safeArea,
        {
          backgroundColor: colors.background,
          borderBottomColor: colors.outlineVariant,
        },
      ]}
    >
      <View style={styles.innerRow}>
        {onBackPress ? (
          <Pressable
            onPress={onBackPress}
            accessibilityRole="button"
            accessibilityLabel={backAccessibilityLabel}
            style={({ pressed }) => [
              styles.backButton,
              {
                backgroundColor: pressed ? colors.surfaceContainerLow : colors.surface,
                borderColor: colors.outlineVariant,
              },
            ]}
          >
            <MaterialIcons name="arrow-back" size={20} color={colors.onSurface} />
          </Pressable>
        ) : (
          showBrandMark && <BrandMark size={36} />
        )}
        <Text
          style={[typography.headlineMd, { color: colors.onSurface, flexShrink: 1 }]}
          numberOfLines={1}
        >
          {title}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  innerRow: {
    minHeight: 56,
    paddingHorizontal: spacing.pageMargin,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
