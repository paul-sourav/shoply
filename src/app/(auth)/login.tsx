import { Button, ButtonText } from "@/components/ui/button";
import { Input, InputField } from "@/components/ui/input";
import { Text, View } from "react-native";

const login = () => {
  return (
    <View className="flex-1 p-4 bg-secondary">
      <Text>login</Text>
      <Input isDisabled={false} isInvalid={false} isReadOnly={false}>
        <InputField placeholder="Enter Text here..." />
      </Input>
      <Button variant="default" size="default">
        <ButtonText>Login</ButtonText>
      </Button>
    </View>
  );
};

export default login;
