export type BorderRadius = {
  none: number;
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  full: number;
};

export type BorderWidth = {
  none: number;
  thin: number;
  regular: number;
  thick: number;
};

export type Borders = {
  radius: BorderRadius;
  width: BorderWidth;
};

export const borders: Borders = {
  radius: {
    none: 0,
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },

  width: {
    none: 0,
    thin: 0.5,
    regular: 1,
    thick: 2,
  },
};
