import { lightColors, darkColors, Colors } from './colors';
import { spacing, Spacing } from './spacing';
import { typography, Typography } from './typography';
import { borders, Borders } from './borders';
import { shadows, Shadows } from './shadows';

export type Theme = {
  colors: Colors;
  spacing: Spacing;
  typography: Typography;
  borders: Borders;
  shadows: Shadows;
};

export const lightTheme: Theme = {
  colors: lightColors,
  spacing,
  typography,
  borders,
  shadows,
};

export const darkTheme: Theme = {
  colors: darkColors,
  spacing,
  typography,
  borders,
  shadows,
};

export { spacing, typography, borders, shadows };
export type { Colors, Spacing, Typography, Borders, Shadows };