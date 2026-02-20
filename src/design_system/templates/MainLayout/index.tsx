import React from 'react';
import { View, ViewStyle, ScrollView } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';
import Header from '../../organisms/Header';

interface MainLayoutProps {
  title: string;
  children: React.ReactNode;
  leftIcon?: string;
  rightIcon?: string;
  onLeftPress?: () => void;
  onRightPress?: () => void;
  scrollable?: boolean;
  footer?: React.ReactNode;
  contentStyle?: ViewStyle;
}

const MainLayout: React.FC<MainLayoutProps> = ({
  title,
  children,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
  scrollable = true,
  footer,
  contentStyle,
}) => {
  const { theme } = useTheme();
  const { colors, spacing } = theme;

  const containerStyle: ViewStyle = {
    flex: 1,
    backgroundColor: colors.background,
  };

  const contentContainerStyle: ViewStyle = {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  };

  return (
    <View style={containerStyle}>
      <Header
        title={title}
        leftIcon={leftIcon}
        rightIcon={rightIcon}
        onLeftPress={onLeftPress}
        onRightPress={onRightPress}
      />
      {scrollable ? (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={[contentContainerStyle, contentStyle]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1 }, contentContainerStyle, contentStyle]}>
          {children}
        </View>
      )}
      {footer}
    </View>
  );
};

export default MainLayout;
