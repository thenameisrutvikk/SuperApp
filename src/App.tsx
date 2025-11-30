import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { SafeAreaView, StatusBar } from 'react-native';
import BottomTabs from './navigation/BottomTabs';
import { useAppStore } from './store/useAppStore';

export default function App() {
  const theme = useAppStore((s) => s.theme);
  const MyTheme = theme === 'dark' ? DarkTheme : DefaultTheme;

  return (
    <NavigationContainer theme={MyTheme}>
      <SafeAreaView style={{ flex: 1, backgroundColor: MyTheme.colors.background }}>
        <StatusBar
          barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
          backgroundColor={MyTheme.colors.background}
        />
        <BottomTabs />
      </SafeAreaView>
    </NavigationContainer>
  );
}
