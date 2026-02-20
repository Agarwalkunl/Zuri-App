import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';
import AppText from '../Text';

type BadgeVariant = 'primary' | 'success' | 'error' | 'warning' | 'info';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: ViewStyle;
}

const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'primary',
  style,
}) => {
  const { theme } = useTheme();
  const { colors, spacing, borders } = theme;

  const variantColors: Record<BadgeVariant, { bg: string; text: string }> = {
    primary: { bg: colors.primaryLight, text: colors.primary },
    success: { bg: colors.successLight, text: colors.success },
    error: { bg: colors.errorLight, text: colors.error },
    warning: { bg: colors.warningLight, text: colors.warning },
    info: { bg: colors.infoLight, text: colors.info },
  };

  const { bg, text } = variantColors[variant];

  const containerStyle: ViewStyle = {
    backgroundColor: bg,
    paddingVertical: spacing.xxs,
    paddingHorizontal: spacing.sm,
    borderRadius: borders.radius.full,
    alignSelf: 'flex-start',
  };

  return (
    <View style={[containerStyle, style]}>
      <AppText variant="caption" color={text} weight="600">
        {label}
      </AppText>
    </View>
  );
};

export default Badge;
