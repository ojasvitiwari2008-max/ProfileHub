import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { radius, typography, useTheme } from '../theme';

interface SkillChipProps {
  label: string;
  onPress?: () => void;
  onRemove?: () => void;
}

export function SkillChip({ label, onPress, onRemove }: SkillChipProps) {
  const { colors } = useTheme();

  if (onRemove) {
    return (
      <View
        style={[
          styles.inputChip,
          {
            backgroundColor: colors.primarySoft,
            borderColor: colors.outlineVariant,
          },
        ]}
      >
        <Text
          style={[typography.labelMd, styles.chipLabel, { color: colors.onPrimarySoft }]}
          numberOfLines={1}
        >
          {label}
        </Text>
        <Pressable
          onPress={onRemove}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={`Remove ${label}`}
          style={({ pressed }) => [
            styles.removeButton,
            pressed && { backgroundColor: colors.secondaryContainer },
          ]}
        >
          <MaterialIcons name="close" size={16} color={colors.onPrimarySoft} />
        </Pressable>
      </View>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : 'text'}
      accessibilityLabel={onPress ? `${label} skill` : label}
      style={({ pressed }) => [
        styles.actionChip,
        {
          backgroundColor: pressed ? colors.secondaryContainer : colors.primarySoft,
          borderColor: colors.outlineVariant,
        },
      ]}
    >
      <Text style={[typography.labelMd, { color: colors.onPrimarySoft }]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  actionChip: {
    minHeight: 36,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputChip: {
    minHeight: 40,
    paddingLeft: 14,
    paddingRight: 4,
    paddingVertical: 4,
    borderRadius: radius.full,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  chipLabel: {
    flexShrink: 1,
  },
  removeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
