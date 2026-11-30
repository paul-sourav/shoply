import { Button, ButtonText } from "@/components/ui/button";

type ButtonProps = {
  text: string;
  color?: string;
  variant?:
    | "outline"
    | "link"
    | "default"
    | "destructive"
    | "secondary"
    | "ghost";
  onpress: () => any;
};

const AppButton = ({
  text,
  color = "bg-red-600",
  variant = "default",
  onpress,
}: ButtonProps) => {
  return (
    <Button
      variant={variant}
      size="default"
      onPress={onpress}
      // className="bg-red-500 active:bg-red-600"

      style={{ backgroundColor: "#EF4444", borderColor: "red", height: 58 }}
    >
      <ButtonText className="text-white">{text}</ButtonText>
    </Button>
  );
};

export default AppButton;
