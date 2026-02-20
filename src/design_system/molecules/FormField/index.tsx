import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';
import AppText from '../../atoms/Text';
import Input from '../../atoms/Input';

interface FormFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  style?: ViewStyle;
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  required = false,
  secureTextEntry,
  keyboardType,
  style,
}) => {
  const { theme } = useTheme();
  const { colors, spacing } = theme;

  return (
    <View style={[{ marginBottom: spacing.md }, style]}>
      <AppText
        variant="body2"
        weight="500"
        color={colors.text}
        style={{ marginBottom: spacing.xs }}
      >
        {label}
        {required && (
          <AppText variant="body2" color={colors.error}>
            {' *'}
          </AppText>
        )}
      </AppText>
      <Input
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        error={!!error}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
      />
      {error && (
        <AppText
          variant="caption"
          color={colors.error}
          style={{ marginTop: spacing.xxs }}
        >
          {error}
        </AppText>
      )}
    </View>
  );
};

export default FormField;
