import useProducts from "@/api/productsApi";
import Container from "@/components/ui/container";
import ProductCard from "@/components/ui/ProductCard";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

const Home = () => {
  const { data: products = [], error, isError, isLoading } = useProducts();
  if (isLoading) {
    return (
      <Container className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color="#ff6b35" />
      </Container>
    );
  }

  if (isError) {
    return (
      <Container className="flex-1 items-center justify-center p-4 bg-background">
        <Text className="text-sm text-destructive text-center">
          Failed to load products: {error?.message || "Unknown error"}
        </Text>
      </Container>
    );
  }

  return (
    <Container className="flex-1 bg-background">
      <FlatList
        style={{ flex: 1 }}
        data={products}
        numColumns={2}
        keyExtractor={(item, index) => String(item?.id ?? index)}
        contentContainerStyle={{ padding: 10 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View className="w-1/2 p-1.5">
            <ProductCard product={item} />
          </View>
        )}
        ListEmptyComponent={
          <View className="py-10 items-center">
            <Text className="text-sm text-muted-foreground">No products found.</Text>
          </View>
        }
      />
    </Container>
  );
};

export default Home;
