import useProductDetails from "@/api/productDetailsApi";
import Container from "@/components/ui/container";
import ProductDetailsContent from "@/components/ui/ProductDetailsContent";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { ActivityIndicator, Pressable, Text } from "react-native";

const ProductScreen = () => {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const productId = Array.isArray(id) ? id[0] : id;

  const { data: product, isLoading, isError, error } = useProductDetails(productId);

  if (isLoading) {
    return (
      <Container className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color="#ff6b35" />
      </Container>
    );
  }

  if (isError || !product) {
    return (
      <Container className="flex-1 items-center justify-center p-6 bg-background">
        <Ionicons name="alert-circle-outline" size={36} color="#ef4444" />
        <Text className="mt-2 text-base font-semibold text-foreground text-center">
          Unable to load product details
        </Text>
        <Text className="mt-1 text-xs text-muted-foreground text-center">
          {error?.message || "Product not found."}
        </Text>
        <Pressable
          onPress={() => router.back()}
          className="mt-4 rounded-xl bg-primary px-5 py-2.5"
        >
          <Text className="text-sm font-semibold text-white">Go Back</Text>
        </Pressable>
      </Container>
    );
  }

  return (
    <ProductDetailsContent
      product={product}
      onBuyNow={() => router.push("/(shop)/cart")}
    />
  );
};

export default ProductScreen;
