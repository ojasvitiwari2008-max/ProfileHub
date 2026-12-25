import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { PrimaryButton } from './PrimaryButton';
import { radius, spacing, typography, useTheme } from '../theme';
import {
  VISIBILITY_OPTIONS,
  type ReminderSettings,
  type VisibilityOption,
} from '../types/profile';

export type ActiveSettingsSheet = 'reminders' | 'privacy' | 'terms' | null;

interface SettingsSheetProps {
  activeSheet: ActiveSettingsSheet;
  reminders: ReminderSettings;
  visibility: VisibilityOption;
  onClose: () => void;
  onToggleReminder: (key: keyof ReminderSettings) => void;
  onSelectVisibility: (option: VisibilityOption) => void;
}

const REMINDER_ITEMS: {
  key: keyof ReminderSettings;
  title: string;
  description: string;
}[] = [
  {
    key: 'termUpdates',
    title: 'Academic Term Updates',
    description: 'Notify at the start of each quarter or semester',
  },
  {
    key: 'skillSuggestions',
    title: 'Skill Endorsement Reminders',
    description: 'Prompt to add new coursework and project tools',
  },
  {
    key: 'applicationDeadlines',
    title: 'Internship Deadlines',
    description: 'Alert 7 days before campus recruiting cutoffs',
  },
  {
    key: 'emailDigest',
    title: 'Weekly Email Summary',
    description: 'Receive a concise profile checklist every Monday',
  },
];

export function SettingsSheet({
  activeSheet,
  reminders,
  visibility,
  onClose,
  onToggleReminder,
  onSelectVisibility,
}: SettingsSheetProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const title =
    activeSheet === 'reminders'
      ? 'Academic Reminders'
      : activeSheet === 'privacy'
        ? 'Privacy & Visibility'
        : 'Terms & Open-Source Licenses';

  return (
    <Modal
      visible={activeSheet !== null}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable style={styles.backdropTap} onPress={onClose} />
        <View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.surface,
              borderColor: colors.outlineVariant,
              paddingBottom: Math.max(insets.bottom, spacing.lg),
            },
          ]}
        >
          <View style={styles.handleRow}>
            <View
              style={[styles.handle, { backgroundColor: colors.outlineVariant }]}
            />
          </View>

          <View
            style={[
              styles.header,
              { borderBottomColor: colors.outlineVariant },
            ]}
          >
            <Text style={[typography.headlineMd, { color: colors.onSurface, flex: 1 }]}>
              {title}
            </Text>
            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Close sheet"
              style={({ pressed }) => [
                styles.closeButton,
                pressed && { backgroundColor: colors.surfaceContainerLow },
              ]}
            >
              <MaterialIcons name="close" size={22} color={colors.onSurfaceVariant} />
            </Pressable>
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.body}
            showsVerticalScrollIndicator={false}
          >
            {activeSheet === 'reminders' &&
              REMINDER_ITEMS.map((item, idx) => (
                <View
                  key={item.key}
                  style={[
                    styles.reminderRow,
                    idx > 0 && {
                      borderTopWidth: StyleSheet.hairlineWidth,
                      borderTopColor: colors.outlineVariant,
                    },
                  ]}
                >
                  <View style={styles.rowText}>
                    <Text style={[typography.titleSm, { color: colors.onSurface }]}>
                      {item.title}
                    </Text>
                    <Text style={[typography.bodySm, { color: colors.onSurfaceVariant }]}>
                      {item.description}
                    </Text>
                  </View>
                  <Switch
                    value={reminders[item.key]}
                    onValueChange={() => onToggleReminder(item.key)}
                    trackColor={{
                      false: colors.surfaceContainerHighest,
                      true: colors.primaryContainer,
                    }}
                    thumbColor="#FFFFFF"
                  />
                </View>
              ))}

            {activeSheet === 'privacy' && (
              <View style={styles.optionsList}>
                {VISIBILITY_OPTIONS.map((option) => {
                  const selected = visibility === option.value;
                  return (
                    <Pressable
                      key={option.value}
                      onPress={() => onSelectVisibility(option.value)}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: selected }}
                      style={[
                        styles.visibilityOption,
                        {
                          backgroundColor: selected ? colors.primarySoft : colors.surface,
                          borderColor: selected ? colors.primary : colors.outlineVariant,
                          borderWidth: selected ? 2 : 1,
                        },
                      ]}
                    >
                      <View style={styles.rowText}>
                        <Text style={[typography.titleSm, { color: colors.onSurface }]}>
                          {option.title}
                        </Text>
                        <Text style={[typography.bodySm, { color: colors.onSurfaceVariant }]}>
                          {option.subtitle}
                        </Text>
                      </View>
                      <MaterialIcons
                        name={selected ? 'check-circle' : 'radio-button-unchecked'}
                        size={22}
                        color={selected ? colors.primary : colors.onSurfaceVariant}
                      />
                    </Pressable>
                  );
                })}
              </View>
            )}

            {activeSheet === 'terms' && (
              <View style={styles.termsBlock}>
                <View style={styles.termsSection}>
                  <Text style={[typography.titleSm, { color: colors.onSurface }]}>
                    Local Device Storage
                  </Text>
                  <Text style={[typography.bodyMd, { color: colors.onSurfaceVariant }]}>
                    ProfileHub stores your student profile, skills, selected theme, and
                    notification preferences locally on this device using AsyncStorage. No
                    personal data is sent to external servers.
                  </Text>
                </View>
                <View style={styles.termsSection}>
                  <Text style={[typography.titleSm, { color: colors.onSurface }]}>
                    Open-Source Licenses
                  </Text>
                  <Text style={[typography.monoMd, { color: colors.onSurfaceVariant }]}>
                    {'React Native · MIT License\nExpo SDK 58 · MIT License\nReact Navigation · MIT License\nAsyncStorage · MIT License\nExpo Vector Icons · MIT License'}
                  </Text>
                </View>
              </View>
            )}
          </ScrollView>

          <View
            style={[
              styles.footer,
              {
                borderTopColor: colors.outlineVariant,
                backgroundColor: colors.surfaceContainerLow,
              },
            ]}
          >
            <PrimaryButton label="Done" onPress={onClose} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  backdropTap: {
    flex: 1,
  },
  sheet: {
    maxHeight: '82%',
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderWidth: 1,
    borderBottomWidth: 0,
    overflow: 'hidden',
  },
  handleRow: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 4,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    maxHeight: 380,
  },
  body: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  reminderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 14,
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  optionsList: {
    gap: 10,
  },
  visibilityOption: {
    minHeight: 60,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  termsBlock: {
    gap: 16,
    paddingVertical: 4,
  },
  termsSection: {
    gap: 6,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
