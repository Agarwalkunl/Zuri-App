import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';

type DividerOrientation = 'horizontal' | 'vertical';

interface DividerProps {
  orientation?: DividerOrientation;
  color?: string;
  thickness?: number;
  spacing?: number;
  style?: ViewStyle;
}

const Divider: React.FC<DividerProps> = ({
  orientation = 'horizontal',
  color,
  thickness,
  spacing: dividerSpacing,
  style,
}) => {
  const { theme } = useTheme();

  const resolvedColor = color ?? theme.colors.divider;
  const resolvedThickness = thickness ?? theme.borders.width.regular;
  const resolvedSpacing = dividerSpacing ?? theme.spacing.sm;

  const dividerStyle: ViewStyle = orientation === 'horizontal'
    ? {
        height: resolvedThickness,
        backgroundColor: resolvedColor,
        marginVertical: resolvedSpacing,
        width: '100%',
      }
    : {
        width: resolvedThickness,
        backgroundColor: resolvedColor,
        marginHorizontal: resolvedSpacing,
        height: '100%',
      };

  return <View style={[dividerStyle, style]} />;
};

export default Divider;
