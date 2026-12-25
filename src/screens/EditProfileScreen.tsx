import { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { MaterialIcons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppHeader, Avatar, Card, PrimaryButton, SkillChip } from '../components';
import { useProfile } from '../context/ProfileContext';
import type { RootStackParamList } from '../navigation/types';
import {
  hasValidationErrors,
  validateProfileForm,
  type ProfileFieldErrors,
} from '../services/validation';
import { radius, spacing, typography, useTheme } from '../theme';
import { ACADEMIC_YEAR_OPTIONS, type AcademicYearCode } from '../types/profile';

type Props = NativeStackScreenProps<RootStackParamList, 'EditProfile'>;

type FormStateTab = 'default' | 'errors' | 'success';

function FieldError({ message }: { message?: string }) {
  const { colors } = useTheme();
  if (!message) return null;

  return (
    <View style={styles.errorRow} accessibilityLiveRegion="polite">
      <MaterialIcons name="error" size={16} color={colors.error} />
      <Text style={[typography.bodySm, { color: colors.error, flex: 1 }]}>
        {message}
      </Text>
    </View>
  );
}

export function EditProfileScreen({ navigation, route }: Props) {
  const { colors } = useTheme();
  const { profile, updateProfile } = useProfile();

  const [activeTab, setActiveTab] = useState<FormStateTab>('default');
  const [fullName, setFullName] = useState(profile.fullName);
  const [college, setCollege] = useState(profile.college);
  const [academicYear, setAcademicYear] = useState<AcademicYearCode | ''>(
    profile.academicYear,
  );
  const [major, setMajor] = useState(profile.major);
  const [email, setEmail] = useState(profile.email);
  const [studentId, setStudentId] = useState(profile.studentId);
  const [customAvatarUri, setCustomAvatarUri] = useState<string | null>(
    profile.customAvatarUri,
  );
  const [skills, setSkills] = useState<string[]>(profile.skills);
  const [skillInput, setSkillInput] = useState('');
  const [skillNotice, setSkillNotice] = useState('');
  const [errors, setErrors] = useState<ProfileFieldErrors>({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [showAdditional, setShowAdditional] = useState(false);
  const [yearModalVisible, setYearModalVisible] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const skillInputRef = useRef<ComponentRef<typeof TextInput>>(null);

  useEffect(() => {
    if (route.params?.focusSkills) {
      const timer = setTimeout(() => {
        skillInputRef.current?.focus();
      }, 280);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [route.params?.focusSkills]);

  const applyStateTab = (tab: FormStateTab) => {
    setActiveTab(tab);
    setSkillNotice('');

    if (tab === 'default') {
      setFullName(profile.fullName);
      setCollege(profile.college);
      setAcademicYear(profile.academicYear);
      setMajor(profile.major);
      setEmail(profile.email);
      setStudentId(profile.studentId);
      setCustomAvatarUri(profile.customAvatarUri);
      setSkills(profile.skills);
      setErrors({});
      setShowSuccess(false);
    } else if (tab === 'errors') {
      setFullName('M4y@');
      setCollege('');
      setAcademicYear('');
      setSkills([]);
      setErrors(
        validateProfileForm({
          fullName: 'M4y@',
          college: '',
          academicYear: '',
          email,
          skills: [],
        }),
      );
      setShowSuccess(false);
    } else {
      setFullName(profile.fullName);
      setCollege(profile.college);
      setAcademicYear(profile.academicYear);
      setMajor(profile.major);
      setEmail(profile.email);
      setStudentId(profile.studentId);
      setCustomAvatarUri(profile.customAvatarUri);
      setSkills(profile.skills);
      setErrors({});
      setShowSuccess(true);
    }
  };

  const handlePickAvatar = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert(
          'Photo Permission Required',
          'Please allow photo library access in device settings to update your avatar.',
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.75,
      });

      if (!result.canceled && result.assets[0]?.uri) {
        setCustomAvatarUri(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Unable to Open Photos', 'Please try again in a moment.');
    }
  };

  const handleAddSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed) return;

    const alreadyExists = skills.some(
      (item) => item.toLowerCase() === trimmed.toLowerCase(),
    );
    if (alreadyExists) {
      setSkillNotice(`"${trimmed}" is already in your skills list.`);
      return;
    }

    setSkills((prev) => [...prev, trimmed]);
    setSkillInput('');
    setSkillNotice('');
    if (errors.skills) {
      setErrors((prev) => ({ ...prev, skills: undefined }));
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills((prev) => prev.filter((item) => item !== skillToRemove));
    setSkillNotice('');
  };

  const handleSave = async () => {
    const validationErrors = validateProfileForm({
      fullName,
      college,
      academicYear,
      email,
      skills,
    });
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      setShowSuccess(false);
      setActiveTab('errors');
      if (validationErrors.email) {
        setShowAdditional(true);
      }
      return;
    }

    setIsSaving(true);
    try {
      await updateProfile({
        fullName: fullName.trim(),
        college: college.trim(),
        academicYear: academicYear as AcademicYearCode,
        major: major.trim(),
        email: email.trim(),
        studentId: studentId.trim(),
        customAvatarUri,
        skills,
      });
      setShowSuccess(true);
      setActiveTab('success');
      setSkillNotice('');
    } catch {
      Alert.alert('Save Failed', 'Could not save your profile to device storage.');
    } finally {
      setIsSaving(false);
    }
  };

  const selectedYearLabel =
    ACADEMIC_YEAR_OPTIONS.find((item) => item.value === academicYear)?.label ??
    'Select academic year';

  const inputBoxStyle = (hasError: boolean) => ({
    minHeight: 48,
    borderRadius: radius.md,
    borderWidth: hasError ? 2 : 1,
    borderColor: hasError ? colors.error : colors.outlineVariant,
    backgroundColor: colors.surfaceContainerLow,
    paddingHorizontal: 14,
    paddingVertical: 12,
  });

  const textInputColor = { color: colors.onSurface };

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <AppHeader
        title="Edit Profile"
        onBackPress={() => navigation.goBack()}
        backAccessibilityLabel="Back"
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Interactive State Preview Switcher */}
          <View
            style={[
              styles.segmentedTrack,
              { backgroundColor: colors.surfaceContainer },
            ]}
          >
            {(
              [
                { id: 'default', label: 'Default' },
                { id: 'errors', label: 'Errors' },
                { id: 'success', label: 'Saved' },
              ] as { id: FormStateTab; label: string }[]
            ).map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <Pressable
                  key={tab.id}
                  onPress={() => applyStateTab(tab.id)}
                  accessibilityRole="tab"
                  accessibilityState={{ selected }}
                  style={[
                    styles.segmentedTab,
                    selected && { backgroundColor: colors.surface },
                  ]}
                >
                  <Text
                    style={[
                      typography.labelMd,
                      {
                        color: selected
                          ? colors.onSurface
                          : colors.onSurfaceVariant,
                      },
                    ]}
                  >
                    {tab.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Dismissible Success Banner */}
          {showSuccess && (
            <View
              style={[
                styles.successAlert,
                {
                  backgroundColor: colors.successContainer,
                  borderColor: colors.success,
                },
              ]}
              accessibilityLiveRegion="polite"
            >
              <View style={styles.successAlertLeft}>
                <MaterialIcons name="check-circle" size={20} color={colors.success} />
                <Text style={[typography.bodyMd, { color: colors.onSuccessContainer }]}>
                  Profile updated successfully.
                </Text>
              </View>
              <Pressable
                onPress={() => setShowSuccess(false)}
                accessibilityRole="button"
                accessibilityLabel="Dismiss alert"
                style={styles.alertClose}
              >
                <MaterialIcons name="close" size={18} color={colors.onSuccessContainer} />
              </Pressable>
            </View>
          )}

          {/* Profile Form Card */}
          <Card style={styles.formCard}>
            {/* Editable Avatar Row */}
            <View
              style={[
                styles.avatarRow,
                { borderBottomColor: colors.outlineVariant },
              ]}
            >
              <View style={styles.avatarLeft}>
                <Pressable
                  onPress={handlePickAvatar}
                  accessibilityRole="button"
                  accessibilityLabel="Change profile photo"
                  style={styles.avatarButton}
                >
                  <Avatar
                    customUri={customAvatarUri}
                    name={fullName || 'Maya Lin'}
                    size={64}
                    borderVariant="primary"
                  />
                  <View
                    style={[
                      styles.cameraBadge,
                      {
                        backgroundColor: colors.primaryContainer,
                        borderColor: colors.surface,
                      },
                    ]}
                  >
                    <MaterialIcons
                      name="photo-camera"
                      size={14}
                      color={colors.onPrimaryContainer}
                    />
                  </View>
                </Pressable>
                <View style={styles.avatarText}>
                  <Text style={[typography.titleSm, { color: colors.onSurface }]}>
                    Profile Photo
                  </Text>
                  <Text style={[typography.bodySm, { color: colors.onSurfaceVariant }]}>
                    Tap to update JPG or PNG
                  </Text>
                </View>
              </View>

              {customAvatarUri && (
                <Pressable
                  onPress={() => setCustomAvatarUri(null)}
                  accessibilityRole="button"
                  style={[
                    styles.resetPhotoBtn,
                    { backgroundColor: colors.surfaceContainerLow },
                  ]}
                >
                  <Text style={[typography.labelMd, { color: colors.onSurfaceVariant }]}>
                    Reset
                  </Text>
                </Pressable>
              )}
            </View>

            {/* Full Name */}
            <View style={styles.field}>
              <Text style={[typography.titleSm, { color: colors.onSurface }]}>
                Full Name
              </Text>
              <TextInput
                value={fullName}
                onChangeText={(text) => {
                  setFullName(text);
                  if (errors.fullName) {
                    setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }
                }}
                placeholder="Enter your full name"
                placeholderTextColor={colors.onSurfaceVariant}
                autoCapitalize="words"
                style={[typography.bodyMd, inputBoxStyle(Boolean(errors.fullName)), textInputColor]}
              />
              <FieldError message={errors.fullName} />
            </View>

            {/* College Name */}
            <View style={styles.field}>
              <Text style={[typography.titleSm, { color: colors.onSurface }]}>
                College Name
              </Text>
              <TextInput
                value={college}
                onChangeText={(text) => {
                  setCollege(text);
                  if (errors.college) {
                    setErrors((prev) => ({ ...prev, college: undefined }));
                  }
                }}
                placeholder="Enter your college or university"
                placeholderTextColor={colors.onSurfaceVariant}
                style={[typography.bodyMd, inputBoxStyle(Boolean(errors.college)), textInputColor]}
              />
              <FieldError message={errors.college} />
            </View>

            {/* Academic Year Selector */}
            <View style={styles.field}>
              <Text style={[typography.titleSm, { color: colors.onSurface }]}>
                Academic Year
              </Text>
              <Pressable
                onPress={() => setYearModalVisible(true)}
                accessibilityRole="button"
                accessibilityLabel="Select academic year"
                style={[
                  inputBoxStyle(Boolean(errors.academicYear)),
                  styles.selectRow,
                ]}
              >
                <Text
                  style={[
                    typography.bodyMd,
                    {
                      color: academicYear
                        ? colors.onSurface
                        : colors.onSurfaceVariant,
                    },
                  ]}
                >
                  {selectedYearLabel}
                </Text>
                <MaterialIcons
                  name="arrow-drop-down"
                  size={22}
                  color={colors.onSurfaceVariant}
                />
              </Pressable>
              <FieldError message={errors.academicYear} />
            </View>

            {/* Technical Skills */}
            <View style={styles.field}>
              <Text style={[typography.titleSm, { color: colors.onSurface }]}>
                Technical Skills
              </Text>
              <View style={styles.skillInputRow}>
                <TextInput
                  ref={skillInputRef}
                  value={skillInput}
                  onChangeText={(text) => {
                    setSkillInput(text);
                    if (skillNotice) setSkillNotice('');
                  }}
                  onSubmitEditing={handleAddSkill}
                  returnKeyType="done"
                  placeholder="Add a skill (e.g., React)"
                  placeholderTextColor={colors.onSurfaceVariant}
                  style={[
                    typography.bodyMd,
                    inputBoxStyle(false),
                    textInputColor,
                    styles.skillTextInput,
                  ]}
                />
                <Pressable
                  onPress={handleAddSkill}
                  accessibilityRole="button"
                  accessibilityLabel="Add skill"
                  style={({ pressed }) => [
                    styles.addSkillBtn,
                    {
                      backgroundColor: pressed
                        ? colors.secondaryContainer
                        : colors.primarySoft,
                      borderColor: colors.outlineVariant,
                    },
                  ]}
                >
                  <Text style={[typography.labelLg, { color: colors.onPrimarySoft }]}>
                    Add
                  </Text>
                </Pressable>
              </View>

              {skillNotice.length > 0 && (
                <Text style={[typography.bodySm, { color: colors.onSurfaceVariant }]}>
                  {skillNotice}
                </Text>
              )}

              <View style={styles.skillsWrap}>
                {skills.map((skill) => (
                  <SkillChip
                    key={skill}
                    label={skill}
                    onRemove={() => handleRemoveSkill(skill)}
                  />
                ))}
              </View>
              <FieldError message={errors.skills} />
            </View>

            {/* Expandable Additional Academic Details */}
            <View
              style={[
                styles.additionalWrap,
                { borderTopColor: colors.outlineVariant },
              ]}
            >
              <Pressable
                onPress={() => setShowAdditional((prev) => !prev)}
                accessibilityRole="button"
                style={styles.additionalToggle}
              >
                <Text style={[typography.labelMd, { color: colors.primary }]}>
                  Additional academic details (Major, Email, ID)
                </Text>
                <MaterialIcons
                  name={showAdditional ? 'expand-less' : 'expand-more'}
                  size={20}
                  color={colors.primary}
                />
              </Pressable>

              {showAdditional && (
                <View style={styles.additionalFields}>
                  <View style={styles.field}>
                    <Text style={[typography.titleSm, { color: colors.onSurface }]}>
                      Major
                    </Text>
                    <TextInput
                      value={major}
                      onChangeText={setMajor}
                      placeholder="e.g., Computer Science"
                      placeholderTextColor={colors.onSurfaceVariant}
                      style={[typography.bodyMd, inputBoxStyle(false), textInputColor]}
                    />
                  </View>

                  <View style={styles.field}>
                    <Text style={[typography.titleSm, { color: colors.onSurface }]}>
                      University Email
                    </Text>
                    <TextInput
                      value={email}
                      onChangeText={(text) => {
                        setEmail(text);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="name@university.edu"
                      placeholderTextColor={colors.onSurfaceVariant}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      style={[typography.monoMd, inputBoxStyle(Boolean(errors.email)), textInputColor]}
                    />
                    <FieldError message={errors.email} />
                  </View>

                  <View style={styles.field}>
                    <Text style={[typography.titleSm, { color: colors.onSurface }]}>
                      Student ID
                    </Text>
                    <TextInput
                      value={studentId}
                      onChangeText={setStudentId}
                      placeholder="e.g., SU-2026-481"
                      placeholderTextColor={colors.onSurfaceVariant}
                      autoCapitalize="characters"
                      style={[typography.monoMd, inputBoxStyle(false), textInputColor]}
                    />
                  </View>
                </View>
              )}
            </View>

            {/* Save Profile Button */}
            <PrimaryButton
              label="Save Profile"
              onPress={handleSave}
              loading={isSaving}
              style={styles.saveButton}
            />
          </Card>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Academic Year Picker Modal */}
      <Modal
        visible={yearModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setYearModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable
            style={styles.modalBackdropTap}
            onPress={() => setYearModalVisible(false)}
          />
          <View
            style={[
              styles.yearModalCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.outlineVariant,
              },
            ]}
          >
            <Text style={[typography.headlineMd, { color: colors.onSurface }]}>
              Select Academic Year
            </Text>
            <View style={styles.yearOptions}>
              {ACADEMIC_YEAR_OPTIONS.map((option) => {
                const selected = academicYear === option.value;
                return (
                  <Pressable
                    key={option.value}
                    onPress={() => {
                      setAcademicYear(option.value);
                      if (errors.academicYear) {
                        setErrors((prev) => ({
                          ...prev,
                          academicYear: undefined,
                        }));
                      }
                      setYearModalVisible(false);
                    }}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: selected }}
                    style={[
                      styles.yearOption,
                      {
                        backgroundColor: selected
                          ? colors.primarySoft
                          : colors.surface,
                        borderColor: selected
                          ? colors.primary
                          : colors.outlineVariant,
                        borderWidth: selected ? 2 : 1,
                      },
                    ]}
                  >
                    <Text style={[typography.titleSm, { color: colors.onSurface }]}>
                      {option.label}
                    </Text>
                    <MaterialIcons
                      name={selected ? 'check-circle' : 'radio-button-unchecked'}
                      size={22}
                      color={selected ? colors.primary : colors.onSurfaceVariant}
                    />
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.pageMargin,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl + 16,
    gap: spacing.lg,
  },
  segmentedTrack: {
    borderRadius: radius.lg,
    padding: 4,
    flexDirection: 'row',
    gap: 4,
  },
  segmentedTab: {
    flex: 1,
    minHeight: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successAlert: {
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  successAlertLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  alertClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formCard: {
    gap: 20,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  avatarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  avatarButton: {
    position: 'relative',
  },
  cameraBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    flex: 1,
    gap: 2,
  },
  resetPhotoBtn: {
    minHeight: 38,
    paddingHorizontal: 12,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  field: {
    gap: 6,
  },
  selectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  skillInputRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  skillTextInput: {
    flex: 1,
  },
  addSkillBtn: {
    minHeight: 48,
    paddingHorizontal: 18,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingTop: 4,
  },
  additionalWrap: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 6,
    gap: 12,
  },
  additionalToggle: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  additionalFields: {
    gap: 16,
  },
  saveButton: {
    marginTop: 4,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  modalBackdropTap: {
    ...StyleSheet.absoluteFill,
  },
  yearModalCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.lg,
    gap: 14,
  },
  yearOptions: {
    gap: 8,
  },
  yearOption: {
    minHeight: 52,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
