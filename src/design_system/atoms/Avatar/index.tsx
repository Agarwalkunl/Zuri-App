import React from 'react';
import { View, Image, ImageSourcePropType, ViewStyle } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';
import AppText from '../Text';

type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
  source?: ImageSourcePropType;
  name?: string;
  size?: AvatarSize;
  style?: ViewStyle;
}

const Avatar: React.FC<AvatarProps> = ({
  source,
  name,
  size = 'md',
  style,
}) => {
  const { theme } = useTheme();
  const { colors, borders } = theme;

  const sizeMap: Record<AvatarSize, number> = {
    sm: 32,
    md: 40,
    lg: 56,
    xl: 80,
  };

  const fontSizeMap: Record<AvatarSize, number> = {
    sm: 12,
    md: 16,
    lg: 22,
    xl: 32,
  };

  const dimension = sizeMap[size];

  const containerStyle: ViewStyle = {
    width: dimension,
    height: dimension,
    borderRadius: borders.radius.full,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  };

  const getInitials = (fullName: string): string => {
    const parts = fullName.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return parts[0][0]?.toUpperCase() ?? '';
  };

  if (source) {
    return (
      <View style={[containerStyle, style]}>
        <Image
          source={source}
          style={{ width: dimension, height: dimension }}
          resizeMode="cover"
        />
      </View>
    );
  }

  return (
    <View style={[containerStyle, style]}>
      <AppText
        variant="body1"
        color={colors.primary}
        weight="600"
        style={{ fontSize: fontSizeMap[size] }}
      >
        {name ? getInitials(name) : '?'}
      </AppText>
    </View>
  );
};

export default Avatar;
