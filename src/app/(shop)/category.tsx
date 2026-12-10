import useCategory from "@/api/categoryApi";
import Container from "@/components/ui/container";
import { Text } from "react-native";

const category = () => {
  const { data, isLoading, isError, error } = useCategory();

  console.log("data---category---->", data);

  return (
    <Container>
      <Text>category</Text>
    </Container>
  );
};

export default category;
