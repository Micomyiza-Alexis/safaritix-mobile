export const authColors = {
  primary: '#0077B6',
  primaryDeep: '#005B8E',
  primarySoft: '#E6F4FA',
  background: '#0077B6',
  surface: '#FFFFFF',
  text: '#101820',
  textSecondary: '#66757A',
  textMuted: '#89969A',
  border: '#E2E7E8',
  borderStrong: '#C9D3D5',
  error: '#B42318',
  errorSoft: '#FEF3F2',
  success: '#067647',
  successSoft: '#ECFDF3',
  hero: '#0077B6',
} as const;

export const authLayout = {
  maxContentWidth: 460,
  horizontalPadding: 22,
  radius: 18,
  controlHeight: 54,
  minTouch: 48,
  fieldGap: 17,
} as const;

export const PASSWORD_MIN_LENGTH = 8;
export const EMAIL_REGEX = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
