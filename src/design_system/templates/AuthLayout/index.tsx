import React from 'react';
import {
  View,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../../context/ThemeContext';

interface AuthLayoutProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  contentStyle?: ViewStyle;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  header,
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
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  };

  return (
    <KeyboardAvoidingView
      style={containerStyle}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {header}
      <ScrollView
        contentContainerStyle={[contentContainerStyle, contentStyle]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
      {footer && (
        <View style={{ padding: spacing.md, paddingBottom: spacing.xl }}>
          {footer}
        </View>
      )}
    </KeyboardAvoidingView>
  );
};

export default AuthLayout;
