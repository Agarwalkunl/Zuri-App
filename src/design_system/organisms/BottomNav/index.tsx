import React from 'react';
import { View, TouchableOpacity, ViewStyle, Platform } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';
import AppText from '../../atoms/Text';

interface TabItem {
  key: string;
  label: string;
  icon: string;
}

interface BottomNavProps {
  tabs: TabItem[];
  activeTab: string;
  onTabPress: (key: string) => void;
  style?: ViewStyle;
}

const BottomNav: React.FC<BottomNavProps> = ({
  tabs,
  activeTab,
  onTabPress,
  style,
}) => {
  const { theme } = useTheme();
  const { colors, spacing, borders, shadows } = theme;

  const bottomPadding = Platform.OS === 'ios' ? spacing.lg : spacing.sm;

  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: borders.width.thin,
    borderTopColor: colors.divider,
    paddingTop: spacing.sm,
    paddingBottom: bottomPadding,
    ...shadows.md,
  };

  const tabStyle: ViewStyle = {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  };

  return (
    <View style={[containerStyle, style]}>
      {tabs.map(tab => {
        const isActive = tab.key === activeTab;
        return (
          <TouchableOpacity
            key={tab.key}
            style={tabStyle}
            onPress={() => onTabPress(tab.key)}
            activeOpacity={0.6}
          >
            <AppText
              variant="h4"
              color={isActive ? colors.primary : colors.textSecondary}
            >
              {tab.icon}
            </AppText>
            <AppText
              variant="caption"
              color={isActive ? colors.primary : colors.textSecondary}
              weight={isActive ? '600' : '400'}
              style={{ marginTop: spacing.xxs }}
            >
              {tab.label}
            </AppText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default BottomNav;
