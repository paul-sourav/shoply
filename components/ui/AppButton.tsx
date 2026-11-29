import { Button, ButtonText } from "@/components/ui/button";

interface buttonProps {
  text: string;
  color?: string;
  varient?:
    | "outline"
    | "link"
    | "default"
    | "destructive"
    | "secondary"
    | "ghost"
    | undefined;
}

const AppButton = (props: buttonProps) => {
  const { text, color, varient } = props;

  return (
    <Button variant="default" size="default" className="bg-primary">
      <ButtonText>{text}</ButtonText>
    </Button>
  );
};

export default AppButton;
