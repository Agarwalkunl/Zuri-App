import React from 'react';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';
import Avatar from '../../atoms/Avatar';
import AppText from '../../atoms/Text';

interface ListItemProps {
  title: string;
  subtitle?: string;
  avatarName?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  style?: ViewStyle;
}

const ListItem: React.FC<ListItemProps> = ({
  title,
  subtitle,
  avatarName,
  onPress,
  rightElement,
  style,
}) => {
  const { theme } = useTheme();
  const { colors, spacing, borders } = theme;

  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.md,
    borderBottomWidth: borders.width.thin,
    borderBottomColor: colors.divider,
  };

  const content = (
    <>
      {avatarName && (
        <Avatar name={avatarName} size="md" style={{ marginRight: spacing.sm + 4 }} />
      )}
      <View style={{ flex: 1 }}>
        <AppText variant="body1" weight="500">
          {title}
        </AppText>
        {subtitle && (
          <AppText
            variant="body2"
            color={colors.textSecondary}
            style={{ marginTop: spacing.xxs }}
          >
            {subtitle}
          </AppText>
        )}
      </View>
      {rightElement && <View>{rightElement}</View>}
    </>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        style={[containerStyle, style]}
        onPress={onPress}
        activeOpacity={0.6}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return <View style={[containerStyle, style]}>{content}</View>;
};

export default ListItem;
