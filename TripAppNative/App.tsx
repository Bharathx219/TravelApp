import React from 'react';
import { MainNavigation } from './src/navigation/MainNavigation';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" />
        <MainNavigation />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
