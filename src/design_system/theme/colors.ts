const palette = {
  black: '#000000',
  white: '#FFFFFF',

  gray50: '#FAFAFA',
  gray100: '#F5F5F5',
  gray200: '#EEEEEE',
  gray300: '#E0E0E0',
  gray400: '#BDBDBD',
  gray500: '#9E9E9E',
  gray600: '#757575',
  gray700: '#616161',
  gray800: '#424242',
  gray900: '#212121',

  blue50: '#E3F2FD',
  blue100: '#BBDEFB',
  blue500: '#2196F3',
  blue600: '#1E88E5',
  blue700: '#1565C0',

  green50: '#E8F5E9',
  green500: '#4CAF50',
  green700: '#388E3C',

  red50: '#FFEBEE',
  red500: '#F44336',
  red700: '#D32F2F',

  orange50: '#FFF3E0',
  orange500: '#FF9800',
  orange700: '#F57C00',

  cyan50: '#E0F7FA',
  cyan500: '#00BCD4',
  cyan700: '#0097A7',
};

export type Colors = {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  secondary: string;
  secondaryLight: string;

  background: string;
  surface: string;
  surfaceVariant: string;
  card: string;

  text: string;
  textSecondary: string;
  textDisabled: string;
  textOnPrimary: string;
  textOnSecondary: string;

  border: string;
  borderLight: string;
  divider: string;

  success: string;
  successLight: string;
  error: string;
  errorLight: string;
  warning: string;
  warningLight: string;
  info: string;
  infoLight: string;

  overlay: string;
  disabled: string;
  placeholder: string;

  buttonSecondaryBackground: string;
};

export const lightColors: Colors = {
  primary: palette.blue600,
  primaryLight: palette.blue50,
  primaryDark: palette.blue700,
  secondary: palette.gray700,
  secondaryLight: palette.gray100,

  background: palette.white,
  surface: palette.white,
  surfaceVariant: palette.gray50,
  card: palette.white,

  text: palette.gray900,
  textSecondary: palette.gray600,
  textDisabled: palette.gray400,
  textOnPrimary: palette.white,
  textOnSecondary: palette.white,

  border: palette.gray300,
  borderLight: palette.gray200,
  divider: palette.gray200,

  success: palette.green500,
  successLight: palette.green50,
  error: palette.red500,
  errorLight: palette.red50,
  warning: palette.orange500,
  warningLight: palette.orange50,
  info: palette.cyan500,
  infoLight: palette.cyan50,

  overlay: 'rgba(0, 0, 0, 0.5)',
  disabled: palette.gray300,
  placeholder: palette.gray500,

  buttonSecondaryBackground: palette.gray200,
};

export const darkColors: Colors = {
  primary: palette.blue500,
  primaryLight: palette.blue700,
  primaryDark: palette.blue600,
  secondary: palette.gray400,
  secondaryLight: palette.gray800,

  background: '#121212',
  surface: '#1E1E1E',
  surfaceVariant: '#2C2C2C',
  card: '#1E1E1E',

  text: palette.white,
  textSecondary: palette.gray400,
  textDisabled: palette.gray600,
  textOnPrimary: palette.white,
  textOnSecondary: palette.white,

  border: palette.gray700,
  borderLight: palette.gray800,
  divider: palette.gray800,

  success: palette.green500,
  successLight: palette.green700,
  error: palette.red500,
  errorLight: palette.red700,
  warning: palette.orange500,
  warningLight: palette.orange700,
  info: palette.cyan500,
  infoLight: palette.cyan700,

  overlay: 'rgba(0, 0, 0, 0.7)',
  disabled: palette.gray700,
  placeholder: palette.gray600,

  buttonSecondaryBackground: palette.gray800,
};