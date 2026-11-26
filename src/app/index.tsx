import { router } from "expo-router";
import { useEffect } from "react";
import { Text, View } from "react-native";

export default function index() {
  useEffect(() => {
    router.replace("/(auth)/login");
  }, []);
  return (
    <View>
      <Text>index</Text>
    </View>
  );
}
