import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useEffect } from "react";
import { Text, View } from "react-native";
export default function index() {
  useEffect(() => {
    async function getuserdata() {
      const userData = await SecureStore.getItemAsync('userData');

      console.log("userData--->", userData)
      return userData
    }
    getuserdata().then((data) => {
      if (data) {
        router.replace("/(shop)");
      } else {
        router.replace("/(auth)/login");
      }
    })
  }, []);
  return (
    <View>
      <Text>index</Text>
    </View>
  );
}
