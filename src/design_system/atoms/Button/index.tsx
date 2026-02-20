import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../../../context/ThemeContext';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
}) => {
  const { theme } = useTheme();
  const { colors, spacing, borders, typography } = theme;

  const sizeStyles: Record<ButtonSize, ViewStyle> = {
    sm: {
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.md,
    },
    md: {
      paddingVertical: spacing.sm + 4,
      paddingHorizontal: spacing.lg,
    },
    lg: {
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.xl,
    },
  };

  const variantStyles: Record<ButtonVariant, ViewStyle> = {
    primary: {
      backgroundColor: colors.primary,
    },
    secondary: {
      backgroundColor: colors.buttonSecondaryBackground,
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: borders.width.regular,
      borderColor: colors.primary,
    },
    ghost: {
      backgroundColor: 'transparent',
    },
  };

  const getTextColor = (): string => {
    switch (variant) {
      case 'primary':
        return colors.textOnPrimary;
      case 'secondary':
        return colors.text;
      case 'outline':
        return colors.primary;
      case 'ghost':
        return colors.primary;
    }
  };

  const buttonStyle: ViewStyle[] = [
    {
      borderRadius: borders.radius.sm,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      opacity: disabled ? 0.5 : 1,
    },
    sizeStyles[size],
    variantStyles[variant],
    fullWidth ? { width: '100%' } : {},
    style ?? {},
  ];

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} size="small" />
      ) : (
        <Text
          style={{
            color: getTextColor(),
            fontSize: typography.fontSize.button,
            fontWeight: typography.fontWeight.semibold,
            lineHeight: typography.lineHeight.button,
          }}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default Button;