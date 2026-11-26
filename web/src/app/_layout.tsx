import { Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ResponsiveShell } from '@/components/diatinf/ResponsiveShell';
import { Palette } from '@/constants/theme';
import { FeedProvider } from '@/context/feed-context';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <SafeAreaProvider>
      <FeedProvider>
        <StatusBar style="light" />
        <ResponsiveShell>
          <Slot />
        </ResponsiveShell>
      </FeedProvider>
    </SafeAreaProvider>
  );
}
