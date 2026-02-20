import React from 'react';
import { View, TouchableOpacity, ViewStyle, StatusBar, Platform } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';
import AppText from '../../atoms/Text';

interface HeaderProps {
  title: string;
  leftIcon?: string;
  rightIcon?: string;
  onLeftPress?: () => void;
  onRightPress?: () => void;
  style?: ViewStyle;
}

const Header: React.FC<HeaderProps> = ({
  title,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
  style,
}) => {
  const { theme } = useTheme();
  const { colors, spacing, borders, shadows } = theme;

  const statusBarHeight = Platform.OS === 'ios' ? 44 : StatusBar.currentHeight ?? 0;

  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: statusBarHeight + spacing.sm,
    paddingBottom: spacing.sm + 4,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: borders.width.thin,
    borderBottomColor: colors.divider,
    ...shadows.sm,
  };

  const iconButtonStyle: ViewStyle = {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borders.radius.full,
  };

  return (
    <View style={[containerStyle, style]}>
      <View style={iconButtonStyle}>
        {leftIcon && onLeftPress && (
          <TouchableOpacity onPress={onLeftPress} activeOpacity={0.6}>
            <AppText variant="h4">{leftIcon}</AppText>
          </TouchableOpacity>
        )}
      </View>

      <AppText variant="h4" weight="600" style={{ flex: 1, textAlign: 'center' }}>
        {title}
      </AppText>

      <View style={iconButtonStyle}>
        {rightIcon && onRightPress && (
          <TouchableOpacity onPress={onRightPress} activeOpacity={0.6}>
            <AppText variant="h4">{rightIcon}</AppText>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default Header;
