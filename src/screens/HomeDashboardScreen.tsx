import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  AppHeader,
  Avatar,
  Card,
  PrimaryButton,
  ProgressBar,
  SkillChip,
} from '../components';
import { useProfile } from '../context/ProfileContext';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';
import { radius, spacing, typography, useTheme } from '../theme';
import { calculateProfileCompletion, getFirstName } from '../types/profile';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function HomeDashboardScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const { profile } = useProfile();

  const { percent, hint } = calculateProfileCompletion(profile);
  const firstName = getFirstName(profile.fullName);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <AppHeader title="ProfileHub" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Header */}
        <View style={styles.welcomeSection}>
          <Text style={[typography.displayMobile, { color: colors.onSurface }]}>
            Welcome back, {firstName}
          </Text>
          <Text style={[typography.bodyMd, { color: colors.onSurfaceVariant }]}>
            Your academic profile is ready for spring internship applications.
          </Text>
        </View>

        {/* Student Profile Summary Card */}
        <Card style={styles.summaryCard}>
          <View style={styles.profileRow}>
            <Avatar
              customUri={profile.customAvatarUri}
              name={profile.fullName}
              size={56}
              borderVariant="soft"
            />
            <View style={styles.profileInfo}>
              <Text
                style={[typography.titleMd, { color: colors.onSurface }]}
                numberOfLines={1}
              >
                {profile.fullName}
              </Text>
              <Text
                style={[typography.bodySm, { color: colors.onSurfaceVariant }]}
                numberOfLines={1}
              >
                {profile.college}
              </Text>
              <Text
                style={[typography.labelMd, { color: colors.primary }]}
                numberOfLines={1}
              >
               {profile.academicYear} Year • {profile.major || 'Not specified'}
              </Text>
            </View>
          </View>

          {/* Profile Completion Box */}
          <View
            style={[
              styles.completionBox,
              { backgroundColor: colors.surfaceContainerLow },
            ]}
          >
            <View style={styles.completionHeader}>
              <Text style={[typography.titleSm, { color: colors.onSurface }]}>
                Profile completion
              </Text>
              <Text style={[typography.monoMd, { color: colors.primary }]}>
                {percent}%
              </Text>
            </View>
            <ProgressBar
              percent={percent}
              label={`Profile completion ${percent}%`}
            />
            <Text style={[typography.bodySm, { color: colors.onSurfaceVariant }]}>
              {hint}
            </Text>
          </View>

          {/* Quick Actions */}
          <View style={styles.actionRow}>
            <PrimaryButton
              label="Edit Profile"
              iconName="edit"
              variant="primary"
              onPress={() => navigation.navigate('EditProfile')}
              style={styles.actionButton}
            />
            <PrimaryButton
              label="View Profile"
              variant="secondary"
              onPress={() => navigation.navigate('Profile')}
              style={styles.actionButton}
            />
          </View>
        </Card>

        {/* Academic Overview Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[typography.headlineMd, { color: colors.onSurface }]}>
              Academic Overview
            </Text>
            <Pressable
              onPress={() => navigation.navigate('Profile')}
              hitSlop={8}
              accessibilityRole="button"
              style={styles.seeAllButton}
            >
              <Text style={[typography.labelMd, { color: colors.primary }]}>
                See all
              </Text>
            </Pressable>
          </View>

          <View style={styles.overviewGrid}>
            <Card style={styles.overviewCard}>
              <View
                style={[
                  styles.overviewIconWrap,
                  { backgroundColor: colors.primarySoft },
                ]}
              >
                <MaterialIcons name="school" size={20} color={colors.primary} />
              </View>
              <Text style={[typography.labelMd, { color: colors.onSurfaceVariant }]}>
                Academic Year
              </Text>
              <Text style={[typography.titleMd, { color: colors.onSurface }]}>
                {profile.academicYear} Year
              </Text>
            </Card>

            <Card style={styles.overviewCard}>
              <View
                style={[
                  styles.overviewIconWrap,
                  { backgroundColor: colors.primarySoft },
                ]}
              >
                <MaterialIcons name="badge" size={20} color={colors.primary} />
              </View>
              <Text style={[typography.labelMd, { color: colors.onSurfaceVariant }]}>
                Student ID
              </Text>
              <Text
                style={[typography.monoMd, { color: colors.onSurface }]}
                numberOfLines={1}
              >
                {profile.studentId || '—'}
              </Text>
            </Card>
          </View>
        </View>

        {/* Technical Skills Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[typography.headlineMd, { color: colors.onSurface }]}>
              Technical Skills
            </Text>
            <Text style={[typography.monoMd, { color: colors.onSurfaceVariant }]}>
              {profile.skills.length} {profile.skills.length === 1 ? 'skill' : 'skills'}
            </Text>
          </View>

          <Card>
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
                  No skills added yet. Tap to add your technical skills.
                </Text>
              </Pressable>
            )}
          </Card>
        </View>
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
    paddingTop: spacing.section,
    paddingBottom: spacing.xl + 8,
    gap: spacing.section,
  },
  welcomeSection: {
    gap: 4,
  },
  summaryCard: {
    gap: spacing.lg,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  profileInfo: {
    flex: 1,
    gap: 2,
  },
  completionBox: {
    borderRadius: radius.md,
    padding: 14,
    gap: 8,
  },
  completionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  actionButton: {
    flex: 1,
  },
  section: {
    gap: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 36,
  },
  seeAllButton: {
    minHeight: 40,
    paddingHorizontal: 6,
    justifyContent: 'center',
  },
  overviewGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  overviewCard: {
    flex: 1,
    gap: 6,
  },
  overviewIconWrap: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
