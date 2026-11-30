import { View, ViewProps } from "react-native";

interface containerProps extends ViewProps {
  children: any;
}

const Container = ({ children, ...props }: containerProps) => {
  return (
    <View className="flex-1 p-4 bg-white" {...props}>
      {children}
    </View>
  );
};

export default Container;
