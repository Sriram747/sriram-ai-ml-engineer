import { PROFILE } from '../data/profile';

export function useResumeAvailability() {
  const rawPath = PROFILE.resumePdfPath;
  const available = Boolean(rawPath);
  const cleanPath = rawPath ? rawPath.replace(/^\/+/, '') : '';
  const resumeUrl = cleanPath ? `${import.meta.env.BASE_URL}${cleanPath}` : '';

  return { available, checked: true, resumeUrl };
}
