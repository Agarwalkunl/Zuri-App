import { TextStyle } from 'react-native';

export type FontFamily = {
  regular: string;
  medium: string;
  bold: string;
};

export type FontSize = {
  h1: number;
  h2: number;
  h3: number;
  h4: number;
  body1: number;
  body2: number;
  caption: number;
  overline: number;
  button: number;
};

export type LineHeight = {
  h1: number;
  h2: number;
  h3: number;
  h4: number;
  body1: number;
  body2: number;
  caption: number;
  overline: number;
  button: number;
};

export type FontWeight = {
  regular: TextStyle['fontWeight'];
  medium: TextStyle['fontWeight'];
  semibold: TextStyle['fontWeight'];
  bold: TextStyle['fontWeight'];
};

export type Typography = {
  fontFamily: FontFamily;
  fontSize: FontSize;
  lineHeight: LineHeight;
  fontWeight: FontWeight;
};

export const typography: Typography = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },

  fontSize: {
    h1: 32,
    h2: 28,
    h3: 24,
    h4: 20,
    body1: 16,
    body2: 14,
    caption: 12,
    overline: 10,
    button: 16,
  },

  lineHeight: {
    h1: 40,
    h2: 36,
    h3: 32,
    h4: 28,
    body1: 24,
    body2: 20,
    caption: 16,
    overline: 14,
    button: 24,
  },

  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
};
