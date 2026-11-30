import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";

import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import "@/src/global.css";
import { useEffect } from "react";
import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Keep splash screen visible until the app is ready
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function TabLayout() {
  useEffect(() => {
    async function hideSplash() {
      await SplashScreen.hideAsync();
    }

    hideSplash().catch(console.warn);
  }, []);

  return (
    <GluestackUIProvider mode="light">
      <StatusBar />
      <SafeAreaView style={{ flex: 1 }}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(shop)" />
        </Stack>
      </SafeAreaView>
    </GluestackUIProvider>
  );
}
