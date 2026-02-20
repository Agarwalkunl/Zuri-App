import React from 'react';
import { ThemeProvider } from './src/context/ThemeContext';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { AppText } from './src/design_system';

export default function App() {
  return (
    <ThemeProvider>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <AppText variant="h3">Zuri App</AppText>
        <StatusBar style="auto" />
      </View>
    </ThemeProvider>
  );
}
