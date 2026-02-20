import React, { useState } from 'react';
import {
  TextInput,
  View,
  TextInputProps,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useTheme } from '../../../context/ThemeContext';

type InputSize = 'sm' | 'md' | 'lg';

interface InputProps extends TextInputProps {
  size?: InputSize;
  error?: boolean;
  containerStyle?: ViewStyle;
}

const Input: React.FC<InputProps> = ({
  size = 'md',
  error = false,
  containerStyle,
  style,
  ...rest
}) => {
  const { theme } = useTheme();
  const { colors, spacing, borders, typography } = theme;
  const [isFocused, setIsFocused] = useState(false);

  const sizeStyles: Record<InputSize, ViewStyle & TextStyle> = {
    sm: {
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.sm,
      fontSize: typography.fontSize.body2,
    },
    md: {
      paddingVertical: spacing.sm + 2,
      paddingHorizontal: spacing.md,
      fontSize: typography.fontSize.body1,
    },
    lg: {
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.md,
      fontSize: typography.fontSize.body1,
    },
  };

  const getBorderColor = (): string => {
    if (error) return colors.error;
    if (isFocused) return colors.primary;
    return colors.border;
  };

  const inputStyle: (ViewStyle & TextStyle)[] = [
    {
      borderWidth: borders.width.regular,
      borderColor: getBorderColor(),
      borderRadius: borders.radius.sm,
      backgroundColor: colors.surface,
      color: colors.text,
    },
    sizeStyles[size],
    (style as ViewStyle & TextStyle) ?? {},
  ];

  return (
    <View style={containerStyle}>
      <TextInput
        style={inputStyle}
        placeholderTextColor={colors.placeholder}
        onFocus={e => {
          setIsFocused(true);
          rest.onFocus?.(e);
        }}
        onBlur={e => {
          setIsFocused(false);
          rest.onBlur?.(e);
        }}
        {...rest}
      />
    </View>
  );
};

export default Input;
