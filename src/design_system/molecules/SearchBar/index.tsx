import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';
import Input from '../../atoms/Input';
import AppText from '../../atoms/Text';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  style?: ViewStyle;
}

const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Search...',
  style,
}) => {
  const { theme } = useTheme();
  const { colors, spacing, borders, shadows } = theme;

  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceVariant,
    borderRadius: borders.radius.md,
    paddingHorizontal: spacing.sm,
    ...shadows.sm,
  };

  return (
    <View style={[containerStyle, style]}>
      <AppText
        variant="body1"
        color={colors.textSecondary}
        style={{ marginRight: spacing.xs }}
      >
        🔍
      </AppText>
      <Input
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        size="md"
        containerStyle={{ flex: 1 }}
        style={{
          borderWidth: 0,
          backgroundColor: 'transparent',
          paddingHorizontal: spacing.xs,
        }}
      />
    </View>
  );
};

export default SearchBar;
