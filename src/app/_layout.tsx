import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";

import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import "@/src/global.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Keep splash screen visible until the app is ready
SplashScreen.preventAutoHideAsync().catch(() => {});

const queryClient = new QueryClient();

export default function TabLayout() {
  useEffect(() => {
    async function hideSplash() {
      await SplashScreen.hideAsync();
    }
    hideSplash().catch(console.warn);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <GluestackUIProvider mode="light">
        <StatusBar />
        <SafeAreaView style={{ flex: 1 }}>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(shop)" />
            <Stack.Screen name="product" />
          </Stack>
        </SafeAreaView>
      </GluestackUIProvider>
    </QueryClientProvider>
  );
}
