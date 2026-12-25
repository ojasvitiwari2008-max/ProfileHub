import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  AppHeader,
  Card,
  SettingsSheet,
  type ActiveSettingsSheet,
} from '../components';
import { useProfile } from '../context/ProfileContext';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';
import { radius, spacing, typography, useTheme } from '../theme';
import { VISIBILITY_OPTIONS } from '../types/profile';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Settings'>,
  NativeStackScreenProps<RootStackParamList>
>;

interface SettingsRowProps {
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
  title: string;
  subtitle?: string;
  iconColor: string;
  onPress?: () => void;
  rightText?: string;
  showDivider?: boolean;
}

function SettingsRow({
  icon,
  title,
  subtitle,
  iconColor,
  onPress,
  rightText,
  showDivider = true,
}: SettingsRowProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : 'text'}
      style={({ pressed }) => [
        styles.row,
        pressed && onPress && { backgroundColor: colors.surfaceContainerLow },
        showDivider && {
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: colors.outlineVariant,
        },
      ]}
    >
      <View style={styles.rowLeft}>
        <MaterialIcons name={icon} size={22} color={iconColor} />
        <View style={styles.rowText}>
          <Text style={[typography.titleSm, { color: colors.onSurface }]}>
            {title}
          </Text>
          {subtitle ? (
            <Text
              style={[typography.bodySm, { color: colors.onSurfaceVariant }]}
              numberOfLines={1}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>

      {rightText ? (
        <Text style={[typography.monoMd, { color: colors.onSurfaceVariant }]}>
          {rightText}
        </Text>
      ) : (
        onPress && (
          <MaterialIcons
            name="chevron-right"
            size={22}
            color={colors.onSurfaceVariant}
          />
        )
      )}
    </Pressable>
  );
}

export function SettingsScreen({ navigation }: Props) {
  const { colors, mode, setThemeMode } = useTheme();
  const { profile, preferences, toggleReminder, setVisibility } = useProfile();
  const [activeSheet, setActiveSheet] = useState<ActiveSettingsSheet>(null);

  const visibilitySubtitle =
    VISIBILITY_OPTIONS.find((item) => item.value === preferences.visibility)
      ?.subtitle ?? 'Visible to campus recruiters';

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <AppHeader title="Settings" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Account Section */}
        <View style={styles.section}>
          <Text style={[typography.headlineMd, { color: colors.onSurface }]}>
            Account
          </Text>
          <Card padding={0} style={styles.overflowHidden}>
            <SettingsRow
              icon="manage-accounts"
              iconColor={colors.primary}
              title="Profile Details"
              subtitle={profile.email || 'Update your student profile'}
              onPress={() => navigation.navigate('EditProfile')}
            />
            <SettingsRow
              icon="notifications"
              iconColor={colors.primary}
              title="Academic Reminders"
              subtitle="Skill & term update alerts"
              onPress={() => setActiveSheet('reminders')}
            />
            <SettingsRow
              icon="shield"
              iconColor={colors.primary}
              title="Privacy & Visibility"
              subtitle={visibilitySubtitle}
              onPress={() => setActiveSheet('privacy')}
              showDivider={false}
            />
          </Card>
        </View>

        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={[typography.headlineMd, { color: colors.onSurface }]}>
            Appearance
          </Text>
          <Card padding={12} style={styles.appearanceCard}>
            {/* Light Mode Option */}
            <Pressable
              onPress={() => setThemeMode('light')}
              accessibilityRole="radio"
              accessibilityState={{ checked: mode === 'light' }}
              style={({ pressed }) => [
                styles.themeOption,
                {
                  backgroundColor:
                    mode === 'light'
                      ? colors.primarySoft
                      : pressed
                        ? colors.surfaceContainerLow
                        : colors.surface,
                  borderColor:
                    mode === 'light' ? colors.primary : colors.outlineVariant,
                  borderWidth: mode === 'light' ? 2 : 1,
                },
              ]}
            >
              <View style={styles.rowLeft}>
                <MaterialIcons
                  name="light-mode"
                  size={22}
                  color={
                    mode === 'light' ? colors.primary : colors.onSurfaceVariant
                  }
                />
                <View style={styles.rowText}>
                  <Text style={[typography.titleSm, { color: colors.onSurface }]}>
                    Light Mode
                  </Text>
                  <Text style={[typography.bodySm, { color: colors.onSurfaceVariant }]}>
                    Crisp white cards on soft grey
                  </Text>
                </View>
              </View>

              {mode === 'light' ? (
                <MaterialIcons
                  name="check-circle"
                  size={22}
                  color={colors.primary}
                />
              ) : (
                <MaterialIcons
                  name="radio-button-unchecked"
                  size={22}
                  color={colors.onSurfaceVariant}
                />
              )}
            </Pressable>

            {/* Dark Mode Option */}
            <Pressable
              onPress={() => setThemeMode('dark')}
              accessibilityRole="radio"
              accessibilityState={{ checked: mode === 'dark' }}
              style={({ pressed }) => [
                styles.themeOption,
                {
                  backgroundColor:
                    mode === 'dark'
                      ? colors.primarySoft
                      : pressed
                        ? colors.surfaceContainerLow
                        : colors.surface,
                  borderColor:
                    mode === 'dark' ? colors.primary : colors.outlineVariant,
                  borderWidth: mode === 'dark' ? 2 : 1,
                },
              ]}
            >
              <View style={styles.rowLeft}>
                <MaterialIcons
                  name="dark-mode"
                  size={22}
                  color={
                    mode === 'dark' ? colors.primary : colors.onSurfaceVariant
                  }
                />
                <View style={styles.rowText}>
                  <Text style={[typography.titleSm, { color: colors.onSurface }]}>
                    Dark Mode
                  </Text>
                  <Text style={[typography.bodySm, { color: colors.onSurfaceVariant }]}>
                    Low-glare charcoal surfaces
                  </Text>
                </View>
              </View>

              {mode === 'dark' ? (
                <MaterialIcons
                  name="check-circle"
                  size={22}
                  color={colors.primary}
                />
              ) : (
                <MaterialIcons
                  name="radio-button-unchecked"
                  size={22}
                  color={colors.onSurfaceVariant}
                />
              )}
            </Pressable>
          </Card>
        </View>

        {/* About Application Section */}
        <View style={styles.section}>
          <Text style={[typography.headlineMd, { color: colors.onSurface }]}>
            About Application
          </Text>
          <Card padding={0} style={styles.overflowHidden}>
            <SettingsRow
              icon="info"
              iconColor={colors.primary}
              title="App Version"
              rightText="v2.4.0 (Build 240)"
            />
            <SettingsRow
              icon="description"
              iconColor={colors.onSurfaceVariant}
              title="Terms & Open-Source Licenses"
              onPress={() => setActiveSheet('terms')}
              showDivider={false}
            />
          </Card>
        </View>
      </ScrollView>

      <SettingsSheet
        activeSheet={activeSheet}
        reminders={preferences.reminders}
        visibility={preferences.visibility}
        onClose={() => setActiveSheet(null)}
        onToggleReminder={toggleReminder}
        onSelectVisibility={setVisibility}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.pageMargin,
    paddingTop: spacing.section,
    paddingBottom: spacing.xl + 8,
    gap: spacing.section,
  },
  section: {
    gap: 10,
  },
  overflowHidden: {
    overflow: 'hidden',
  },
  row: {
    minHeight: 58,
    paddingHorizontal: spacing.lg,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  appearanceCard: {
    gap: 8,
  },
  themeOption: {
    minHeight: 60,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
});
