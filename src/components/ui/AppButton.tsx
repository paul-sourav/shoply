import { Button, ButtonText } from "@/components/ui/button";

interface ButtonProps {
  text: string;
  color?: string;
  variant?:
    | "outline"
    | "link"
    | "default"
    | "destructive"
    | "secondary"
    | "ghost";
}

const AppButton = ({
  text,
  color = "bg-red-600",
  variant = "default",
}: ButtonProps) => {
  return (
    <Button
      variant={variant}
      size="default"
      // className="bg-red-500 active:bg-red-600"

      style={{ backgroundColor: "#EF4444", borderColor: "red" }}
    >
      <ButtonText className="text-white">{text}</ButtonText>
    </Button>
  );
};

export default AppButton;
