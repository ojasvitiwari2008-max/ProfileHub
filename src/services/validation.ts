import type { AcademicYearCode } from '../types/profile';

export interface ProfileFormValues {
  fullName: string;
  college: string;
  academicYear: AcademicYearCode | '';
  email: string;
  skills: string[];
}

export interface ProfileFieldErrors {
  fullName?: string;
  college?: string;
  academicYear?: string;
  email?: string;
  skills?: string;
}

const VALID_YEARS: AcademicYearCode[] = ['1st', '2nd', '3rd', '4th'];

export function validateProfileForm(values: ProfileFormValues): ProfileFieldErrors {
  const errors: ProfileFieldErrors = {};
  const trimmedName = values.fullName.trim();
  const trimmedCollege = values.college.trim();
  const trimmedEmail = values.email.trim();

  if (!trimmedName) {
    errors.fullName = 'Full name cannot be empty.';
  } else if (!/^[A-Za-z\s'-]{2,}$/.test(trimmedName)) {
    errors.fullName = 'Enter a valid name using letters only.';
  }

  if (!trimmedCollege) {
    errors.college = 'College name is required.';
  }

  if (!VALID_YEARS.includes(values.academicYear as AcademicYearCode)) {
    errors.academicYear = 'Please select a valid academic year (1st–4th).';
  }

  if (values.skills.length === 0) {
    errors.skills = 'Add at least one technical skill.';
  }

  if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid university email address.';
  }

  return errors;
}

export function hasValidationErrors(errors: ProfileFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}
