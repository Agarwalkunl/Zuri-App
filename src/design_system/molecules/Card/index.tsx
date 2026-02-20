import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';
import { ShadowLevel } from '../../theme/shadows';

interface CardProps {
  children: React.ReactNode;
  shadow?: ShadowLevel;
  padding?: number;
  style?: ViewStyle;
}

const Card: React.FC<CardProps> = ({
  children,
  shadow = 'sm',
  padding,
  style,
}) => {
  const { theme } = useTheme();
  const { colors, spacing, borders, shadows } = theme;

  const containerStyle: ViewStyle = {
    backgroundColor: colors.card,
    borderRadius: borders.radius.md,
    padding: padding ?? spacing.md,
    borderWidth: borders.width.thin,
    borderColor: colors.borderLight,
    ...shadows[shadow],
  };

  return <View style={[containerStyle, style]}>{children}</View>;
};

export default Card;
