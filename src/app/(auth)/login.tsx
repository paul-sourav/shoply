import AppButton from "@/components/ui/AppButton";
import { Heading } from "@/components/ui/heading";
import { EyeIcon, EyeOffIcon } from "@/components/ui/icon";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { router } from "expo-router";
import React from "react";
import { Button, View } from "react-native";

function Login() {
  const [showPassword, setShowPassword] = React.useState(false);
  const handleState = () => {
    setShowPassword((showState) => {
      return !showState;
    });
  };
  return (
    <View className="flex-1 p-4">
      <VStack className="gap-4">
        <Heading className="">Welcome back</Heading>
        <Text className="">Sign in to continue shopping</Text>
        <VStack space="xs">
          <Text className="">Email</Text>

          <Input className="bg-white">
            <InputField
              type="text"
              placeholder="example@example.com"
              cursorColor={"#ff6b35"}
              className="text-black"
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
            />
            <InputSlot className="pr-3" onPress={handleState}>
              <InputIcon as={showPassword ? EyeIcon : EyeOffIcon} />
            </InputSlot>
          </Input>
        </VStack>
        <Button title="Signin " onPress={() => router.replace("/(shop)")} />
        <AppButton text="Sign in" onpress={() => router.replace("/(shop)")} />
      </VStack>
    </View>
  );
}
export default Login;
