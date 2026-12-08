import apiClient from "@/api/apiClient";
import AppButton from "@/components/ui/AppButton";
import { Heading } from "@/components/ui/heading";
import { EyeIcon, EyeOffIcon } from "@/components/ui/icon";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import React, { useState } from "react";
import { Button, View } from "react-native";

function Login() {
  const [showPassword, setShowPassword] = React.useState(false);
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const handleState = () => {
    setShowPassword((showState) => {
      return !showState;
    });
  };

  const fetchUser = async (userData: any) => {
    try {
      const response = await apiClient.post("/auth/login", {
        username: userData.userName,
        password: userData.password,
        expiresInMins: 30,
      });

      const token = response.data.accessToken || response.data.token;
      if (token) {
        await SecureStore.setItemAsync("token", token);
      }

      console.log("userData", response.data);
      await SecureStore.setItemAsync("userData", JSON.stringify(response.data));
      router.replace("/(shop)");
      return response.data;
    } catch (error: any) {
      console.error("Login failed:", error.response?.data || error.message);
    }
  };

  return (
    <View className="flex-1 p-4">
      <VStack className="gap-4">
        <Heading className="">Welcome back</Heading>
        <Text className="">Sign in to continue shopping</Text>
        <VStack space="xs">
          <Text className="">Username</Text>

          <Input className="bg-white">
            <InputField
              type="text"
              placeholder="username"
              cursorColor={"#ff6b35"}
              className="text-black"
              value={userName}
              onChangeText={(e) => setUserName(e)}
            />
          </Input>
        </VStack>

        <VStack space="xs">
          <Text className="text-black">Password</Text>

          <Input className="bg-white">
            <InputField
              type={showPassword ? "text" : "password"}
              placeholder="**********"
              cursorColor={"#ff6b35"}
              className="text-black"
              value={password}
              onChangeText={(e) => setPassword(e)}
            />
            <InputSlot className="pr-3" onPress={handleState}>
              <InputIcon as={showPassword ? EyeIcon : EyeOffIcon} />
            </InputSlot>
          </Input>
        </VStack>
        <Button
          title="Signin "
          onPress={() => fetchUser({ userName, password })}
        />
        <AppButton text="Sign in" onpress={() => router.replace("/(shop)")} />
      </VStack>
    </View>
  );
}
export default Login;
