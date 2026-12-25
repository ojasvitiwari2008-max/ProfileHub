import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppHeader, Avatar, Card, PrimaryButton, SkillChip } from '../components';
import { useProfile } from '../context/ProfileContext';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';
import { radius, spacing, typography, useTheme } from '../theme';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Profile'>,
  NativeStackScreenProps<RootStackParamList>
>;

interface InfoRowProps {
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
  label: string;
  value: string;
  mono?: boolean;
  showDivider?: boolean;
}

function InfoRow({ icon, label, value, mono = false, showDivider = true }: InfoRowProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.infoRow,
        showDivider && {
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: colors.outlineVariant,
        },
      ]}
    >
      <View style={styles.infoLabelWrap}>
        <MaterialIcons name={icon} size={20} color={colors.onSurfaceVariant} />
        <Text style={[typography.bodyMd, { color: colors.onSurfaceVariant }]}>
          {label}
        </Text>
      </View>
      <Text
        style={[
          mono ? typography.monoMd : typography.titleSm,
          styles.infoValue,
          { color: colors.onSurface },
        ]}
        numberOfLines={2}
      >
        {value}
      </Text>
    </View>
  );
}

export function MyProfileScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const { profile } = useProfile();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <AppHeader title="My Profile" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Hero Card */}
        <Card style={styles.heroCard} padding={spacing.xl}>
          <Avatar
            customUri={profile.customAvatarUri}
            name={profile.fullName}
            size={84}
            borderVariant="primary"
          />

          <View style={styles.heroText}>
            <Text style={[typography.headlineLg, { color: colors.onSurface, textAlign: 'center' }]}>
              {profile.fullName}
            </Text>
            <Text style={[typography.bodyMd, { color: colors.onSurfaceVariant, textAlign: 'center' }]}>
              {profile.college}
            </Text>
            <View style={styles.badgeWrap}>
              <View
                style={[styles.yearBadge, { backgroundColor: colors.primarySoft }]}
              >
                <Text style={[typography.labelMd, { color: colors.onPrimarySoft }]}>
                  {profile.academicYear} Year Undergraduate
                </Text>
              </View>
            </View>
          </View>

          <PrimaryButton
            label="Edit Profile"
            iconName="edit"
            variant="primary"
            onPress={() => navigation.navigate('EditProfile')}
            style={styles.fullWidthButton}
          />
        </Card>

        {/* Academic Information Card */}
        <Card style={styles.sectionCard}>
          <Text style={[typography.headlineMd, { color: colors.onSurface }]}>
            Academic Information
          </Text>
          <View>
            <InfoRow icon="school" label="College" value={profile.college} />
            <InfoRow
              icon="calendar-today"
              label="Academic Year"
              value={`${profile.academicYear} Year`}
            />
            <InfoRow
              icon="menu-book"
              label="Major"
              value={profile.major || 'Undeclared'}
            />
            <InfoRow
              icon="mail"
              label="University Email"
              value={profile.email || '—'}
              mono
              showDivider={false}
            />
          </View>
        </Card>

        {/* Technical Skills Card */}
        <Card style={styles.sectionCard}>
          <View style={styles.skillsHeader}>
            <Text style={[typography.headlineMd, { color: colors.onSurface }]}>
              Technical Skills
            </Text>
            <Pressable
              onPress={() =>
                navigation.navigate('EditProfile', { focusSkills: true })
              }
              hitSlop={8}
              accessibilityRole="button"
              style={styles.manageButton}
            >
              <Text style={[typography.labelMd, { color: colors.primary }]}>
                Manage
              </Text>
            </Pressable>
          </View>

          {profile.skills.length > 0 ? (
            <View style={styles.chipsWrap}>
              {profile.skills.map((skill) => (
                <SkillChip
                  key={skill}
                  label={skill}
                  onPress={() =>
                    navigation.navigate('EditProfile', { focusSkills: true })
                  }
                />
              ))}
            </View>
          ) : (
            <Pressable
              onPress={() =>
                navigation.navigate('EditProfile', { focusSkills: true })
              }
              accessibilityRole="button"
            >
              <Text style={[typography.bodyMd, { color: colors.primary }]}>
                Add technical skills in Edit Profile
              </Text>
            </Pressable>
          )}
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.pageMargin,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl + 8,
    gap: spacing.section,
  },
  heroCard: {
    alignItems: 'center',
    gap: spacing.lg,
  },
  heroText: {
    alignItems: 'center',
    gap: 4,
    width: '100%',
  },
  badgeWrap: {
    marginTop: 6,
  },
  yearBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radius.full,
  },
  fullWidthButton: {
    width: '100%',
  },
  sectionCard: {
    gap: 14,
  },
  infoRow: {
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  infoLabelWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexShrink: 0,
  },
  infoValue: {
    flex: 1,
    textAlign: 'right',
  },
  skillsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  manageButton: {
    minHeight: 40,
    paddingHorizontal: 6,
    justifyContent: 'center',
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
