export type AcademicYearCode = '1st' | '2nd' | '3rd' | '4th';

export type VisibilityOption = 'recruiters' | 'directory' | 'private';

export interface ReminderSettings {
  termUpdates: boolean;
  skillSuggestions: boolean;
  applicationDeadlines: boolean;
  emailDigest: boolean;
}

export interface StudentProfile {
  fullName: string;
  college: string;
  academicYear: AcademicYearCode;
  major: string;
  email: string;
  studentId: string;
  /** Optional custom image URI picked by the user. Falls back to bundled portrait when null. */
  customAvatarUri: string | null;
  skills: string[];
}

export interface AppPreferences {
  visibility: VisibilityOption;
  reminders: ReminderSettings;
}

export const DEFAULT_PROFILE: StudentProfile = {
  fullName: 'Maya Lin',
  college: 'Stanford University',
  academicYear: '3rd',
  major: 'Computer Science',
  email: 'maya.lin@stanford.edu',
  studentId: 'SU-2026-481',
  customAvatarUri: null,
  skills: ['Kotlin', 'Jetpack Compose', 'TypeScript', 'Python', 'Figma', 'SQL'],
};

export const DEFAULT_PREFERENCES: AppPreferences = {
  visibility: 'recruiters',
  reminders: {
    termUpdates: true,
    skillSuggestions: true,
    applicationDeadlines: true,
    emailDigest: false,
  },
};

export const ACADEMIC_YEAR_OPTIONS: { value: AcademicYearCode; label: string }[] = [
  { value: '1st', label: '1st Year' },
  { value: '2nd', label: '2nd Year' },
  { value: '3rd', label: '3rd Year' },
  { value: '4th', label: '4th Year' },
];

export const VISIBILITY_OPTIONS: {
  value: VisibilityOption;
  title: string;
  subtitle: string;
}[] = [
  {
    value: 'recruiters',
    title: 'Campus recruiters',
    subtitle: 'Visible to campus recruiters',
  },
  {
    value: 'directory',
    title: 'University directory only',
    subtitle: 'Visible to verified students & faculty',
  },
  {
    value: 'private',
    title: 'Private profile',
    subtitle: 'Only visible to you',
  },
];

export function getFirstName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  return parts[0] || 'Student';
}

export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function calculateProfileCompletion(profile: StudentProfile): {
  percent: number;
  hint: string;
} {
  let score = 0;
  if (profile.fullName.trim().length >= 2) score += 15;
  if (profile.college.trim().length > 0) score += 15;
  if (profile.academicYear) score += 10;
  if (profile.major.trim().length > 0) score += 15;
  if (profile.email.trim().length > 0) score += 10;
  if (profile.studentId.trim().length > 0) score += 5;
  score += 10; // Avatar (bundled default or custom)

  if (profile.skills.length >= 7) {
    score += 20;
  } else if (profile.skills.length >= 1) {
    score += 5;
  }

  const percent = Math.min(100, Math.max(0, score));
  let hint = 'Your profile is complete and ready for applications.';

  if (percent < 100) {
    if (profile.skills.length < 7) {
      const remaining = 7 - profile.skills.length;
      hint =
        remaining === 1
          ? 'Add one more project or skill to reach 100%.'
          : `Add ${remaining} more skills to reach 100%.`;
    } else if (!profile.major.trim()) {
      hint = 'Add your major in Edit Profile to reach 100%.';
    } else if (!profile.email.trim()) {
      hint = 'Add your university email to reach 100%.';
    } else {
      hint = 'Complete remaining academic fields to reach 100%.';
    }
  }

  return { percent, hint };
}
