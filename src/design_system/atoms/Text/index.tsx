import React from 'react';
import { Text as RNText, TextStyle, TextProps as RNTextProps } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';

type TextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body1' | 'body2' | 'caption' | 'overline';

interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: string;
  align?: TextStyle['textAlign'];
  weight?: TextStyle['fontWeight'];
  children: React.ReactNode;
}

const AppText: React.FC<TextProps> = ({
  variant = 'body1',
  color,
  align,
  weight,
  style,
  children,
  ...rest
}) => {
  const { theme } = useTheme();
  const { colors, typography } = theme;

  const variantStyles: Record<TextVariant, TextStyle> = {
    h1: {
      fontSize: typography.fontSize.h1,
      lineHeight: typography.lineHeight.h1,
      fontWeight: typography.fontWeight.bold,
    },
    h2: {
      fontSize: typography.fontSize.h2,
      lineHeight: typography.lineHeight.h2,
      fontWeight: typography.fontWeight.bold,
    },
    h3: {
      fontSize: typography.fontSize.h3,
      lineHeight: typography.lineHeight.h3,
      fontWeight: typography.fontWeight.semibold,
    },
    h4: {
      fontSize: typography.fontSize.h4,
      lineHeight: typography.lineHeight.h4,
      fontWeight: typography.fontWeight.semibold,
    },
    body1: {
      fontSize: typography.fontSize.body1,
      lineHeight: typography.lineHeight.body1,
      fontWeight: typography.fontWeight.regular,
    },
    body2: {
      fontSize: typography.fontSize.body2,
      lineHeight: typography.lineHeight.body2,
      fontWeight: typography.fontWeight.regular,
    },
    caption: {
      fontSize: typography.fontSize.caption,
      lineHeight: typography.lineHeight.caption,
      fontWeight: typography.fontWeight.regular,
    },
    overline: {
      fontSize: typography.fontSize.overline,
      lineHeight: typography.lineHeight.overline,
      fontWeight: typography.fontWeight.medium,
      textTransform: 'uppercase',
      letterSpacing: 1.5,
    },
  };

  const textStyle: TextStyle[] = [
    { color: color ?? colors.text },
    variantStyles[variant],
    align ? { textAlign: align } : {},
    weight ? { fontWeight: weight } : {},
    (style as TextStyle) ?? {},
  ];

  return (
    <RNText style={textStyle} {...rest}>
      {children}
    </RNText>
  );
};

export default AppText;
