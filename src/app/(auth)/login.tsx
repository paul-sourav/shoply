import AppButton from "@/components/ui/AppButton";
import { Heading } from "@/components/ui/heading";
import { EyeIcon, EyeOffIcon } from "@/components/ui/icon";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import React from "react";
import { View } from "react-native";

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
        <Heading className="text-black">Login</Heading>
        <VStack space="xs">
          <Text className="text-black">Email</Text>
          <Input className="bg-white">
            <InputField type="text" placeholder="example@example.com" />
          </Input>
        </VStack>
        <VStack space="xs">
          <Text className="text-black">Password</Text>
          <Input className="bg-white">
            <InputField type={showPassword ? "text" : "password"} />
            <InputSlot className="pr-3" onPress={handleState}>
              <InputIcon as={showPassword ? EyeIcon : EyeOffIcon} />
            </InputSlot>
          </Input>
        </VStack>
        <AppButton text="Login" />
      </VStack>
    </View>
  );
}
export default Login;
