import useProductDetails from "@/api/productDetailsApi";
import type { Product } from "@/types/product";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Pressable, Text, useColorScheme, View } from "react-native";

export interface ProductCardProps {
  product: Product;
  onPress?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
  onToggleWishlist?: (product: Product) => void;
  isWishlisted?: boolean;
  isInCart?: boolean;
  className?: string;
}

function formatPrice(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

function getPricing(price: number, discountPercentage: number) {
  if (discountPercentage <= 0 || discountPercentage >= 100) {
    return { originalPrice: null, saveLabel: null };
  }
  const originalPrice = price / (1 - discountPercentage / 100);
  const savings = originalPrice - price;
  if (savings < 0.01) {
    return { originalPrice: null, saveLabel: null };
  }
  const formattedSavings =
    savings >= 10 ? Math.round(savings).toString() : savings.toFixed(2);

  return {
    originalPrice,
    saveLabel: `SAVE $${formattedSavings}`,
  };
}

/** Reusable product card matching the app's shop grid and carousel layout. */
export default function ProductCard({
  product,
  onPress,
  onAddToCart,
  onToggleWishlist,
  isWishlisted = false,
  isInCart = false,
  className = "",
}: ProductCardProps) {
  const isDark = useColorScheme() === "dark";
  const imageUri = product.thumbnail || product.images?.[0];
  const label = (product.brand || product.category || "").toUpperCase();
  const rating = Number(product.rating ?? 0);
  const price = Number(product.price ?? 0);
  const discountPercentage = Number(product.discountPercentage ?? 0);
  const reviewCount = product.reviews?.length ?? 0;
  const isOutOfStock = (product.stock ?? 0) <= 0;
  const { originalPrice, saveLabel } = getPricing(price, discountPercentage);

  const { mutate, data, error, isError, isPending } = useProductDetails();

  return (
    <Pressable
      onPress={() =>
        mutate(product.id, {
          onSuccess: (data) => console.log("data---->", data),
          onError: (error) => console.log("error", error),
        })
      }
      className={`rounded-2xl bg-card border border-border/60 p-2.5 ${className}`}
    >
      <View className="relative w-full aspect-square rounded-xl overflow-hidden bg-muted">
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            contentFit="cover"
            transition={200}
            style={{ width: "100%", height: "100%" }}
          />
        ) : null}

        {saveLabel ? (
          <View className="absolute top-2 left-2 rounded-lg bg-neutral-900/90 px-2 py-1">
            <Text className="text-[10px] font-bold tracking-wide text-white">
              {saveLabel}
            </Text>
          </View>
        ) : null}

        <Pressable
          onPress={(e) => {
            e.stopPropagation();
            onToggleWishlist?.(product);
          }}
          hitSlop={8}
          accessibilityLabel={
            isWishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          className="absolute top-2 right-2 h-8 w-8 rounded-full bg-white/95 items-center justify-center"
        >
          <Ionicons
            name={isWishlisted ? "heart" : "heart-outline"}
            size={17}
            color={isWishlisted ? "#ff6b35" : "#737373"}
          />
        </Pressable>
      </View>

      <View className="mt-2.5 flex-row items-center justify-between gap-2">
        <Text
          numberOfLines={1}
          className="flex-1 text-[11px] font-medium tracking-wide text-muted-foreground"
        >
          {label}
        </Text>

        <View className="flex-row items-center gap-0.5">
          <Ionicons name="star" size={12} color="#ff6b35" />
          <Text className="text-xs font-semibold text-foreground">
            {rating.toFixed(1)}
          </Text>
          <Text className="text-xs text-muted-foreground">({reviewCount})</Text>
        </View>
      </View>

      <Text
        numberOfLines={2}
        className="mt-1 min-h-10 text-sm font-semibold text-foreground leading-snug"
      >
        {product.title}
      </Text>

      <View className="mt-1.5 flex-row items-baseline gap-2">
        <Text className="text-base font-bold text-foreground">
          ${formatPrice(price)}
        </Text>
        {originalPrice !== null ? (
          <Text className="text-xs text-muted-foreground line-through">
            ${formatPrice(originalPrice)}
          </Text>
        ) : null}
      </View>

      <Pressable
        disabled={isOutOfStock}
        onPress={(e) => {
          e.stopPropagation();
          onAddToCart?.(product);
        }}
        className={`mt-2.5 flex-row items-center justify-center gap-1.5 rounded-xl py-2.5 ${
          isOutOfStock
            ? "bg-muted/60 opacity-50"
            : isInCart
              ? "bg-primary/15 active:opacity-75"
              : "bg-muted active:opacity-75"
        }`}
      >
        <Ionicons
          name={isInCart ? "checkmark-circle" : "cart-outline"}
          size={16}
          color={isInCart ? "#ff6b35" : isDark ? "#f5f5f5" : "#111111"}
        />
        <Text
          className={`text-sm font-semibold ${
            isInCart ? "text-primary" : "text-foreground"
          }`}
        >
          {isOutOfStock ? "Out of stock" : isInCart ? "Added" : "Add"}
        </Text>
      </Pressable>
    </Pressable>
  );
}
