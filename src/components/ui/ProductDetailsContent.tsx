import type { Product, ProductReview } from "@/types/product";
import { formatPrice, getPricing } from "@/utils/pricing";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  Text,
  useColorScheme,
  useWindowDimensions,
  View,
} from "react-native";

interface ProductDetailsContentProps {
  product: Product;
  onAddToCart?: (product: Product, quantity: number) => void;
  onBuyNow?: (product: Product, quantity: number) => void;
}

type IoniconName = React.ComponentProps<typeof Ionicons>["name"];

interface SpecItem {
  icon: IoniconName;
  label: string;
  value: string;
  subtext: string;
}

function StarRow({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <View className="flex-row items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const iconName: IoniconName =
          rating >= star
            ? "star"
            : rating >= star - 0.5
              ? "star-half"
              : "star-outline";
        return (
          <Ionicons key={star} name={iconName} size={size} color="#ff6b35" />
        );
      })}
    </View>
  );
}

function SpecCard({ item }: { item: SpecItem }) {
  return (
    <View className="w-1/2 p-1.5">
      <View className="rounded-2xl bg-card border border-border/60 p-3.5 min-h-28 justify-between">
        <Ionicons name={item.icon} size={20} color="#ff6b35" />
        <View className="mt-2">
          <Text className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {item.label}
          </Text>
          <Text
            numberOfLines={1}
            className="mt-0.5 text-sm font-bold text-foreground"
          >
            {item.value}
          </Text>
          <Text
            numberOfLines={1}
            className="mt-0.5 text-xs text-muted-foreground"
          >
            {item.subtext}
          </Text>
        </View>
      </View>
    </View>
  );
}

function ReviewCard({ review }: { review: ProductReview }) {
  const formattedDate = review.date
    ? new Date(review.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

  return (
    <View className="rounded-2xl bg-card border border-border/60 p-3.5">
      <View className="flex-row items-center justify-between">
        <Text className="text-sm font-semibold text-foreground">
          {review.reviewerName}
        </Text>
        {formattedDate ? (
          <Text className="text-xs text-muted-foreground">{formattedDate}</Text>
        ) : null}
      </View>
      <View className="mt-1">
        <StarRow rating={review.rating} size={12} />
      </View>
      <Text className="mt-1.5 text-sm text-muted-foreground leading-snug">
        {review.comment}
      </Text>
    </View>
  );
}

function buildSpecs(product: Product): SpecItem[] {
  const dims = product.dimensions;
  const dimensionText = dims
    ? `${dims.width} × ${dims.height} × ${dims.depth}`
    : "Standard";

  return [
    {
      icon: "resize-outline",
      label: "DIMENSIONS",
      value: dimensionText,
      subtext: "W × H × D (cm)",
    },
    {
      icon: "cube-outline",
      label: "WEIGHT & STOCK",
      value: `${product.weight ?? 0} kg`,
      subtext: `${product.stock ?? 0} units left`,
    },
    {
      icon: "shield-checkmark-outline",
      label: "WARRANTY",
      value: product.warrantyInformation || "Standard",
      subtext: `Min order: ${product.minimumOrderQuantity ?? 1}`,
    },
    {
      icon: "refresh-outline",
      label: "RETURNS",
      value: product.returnPolicy || "See policy",
      subtext: product.shippingInformation || "Standard shipping",
    },
  ];
}

/** Full product details layout matching the mobile PDP design. */
export default function ProductDetailsContent({
  product,
  onAddToCart,
  onBuyNow,
}: ProductDetailsContentProps) {
  const isDark = useColorScheme() === "dark";
  const { width: screenWidth } = useWindowDimensions();
  const minQty = Math.max(1, product.minimumOrderQuantity ?? 1);
  const maxQty = Math.max(minQty, product.stock ?? minQty);

  const [activeSlide, setActiveSlide] = useState(0);
  const [quantity, setQuantity] = useState(minQty);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const gallery = product.images?.length
    ? product.images
    : product.thumbnail
      ? [product.thumbnail]
      : [];
  const slideWidth = Math.max(240, screenWidth - 56);
  const price = Number(product.price ?? 0);
  const rating = Number(product.rating ?? 0);
  const discountPercentage = Number(product.discountPercentage ?? 0);
  const { originalPrice, discountPercent } = getPricing(
    price,
    discountPercentage,
  );
  const totalPrice = price * quantity;
  const isOutOfStock = (product.stock ?? 0) <= 0;
  const brandLabel = (product.brand || product.category || "").toUpperCase();
  const reviews = product.reviews ?? [];
  const specs = buildSpecs(product);
  const iconColor = isDark ? "#f5f5f5" : "#111111";

  const handleAdd = () => {
    setAddedToCart(true);
    onAddToCart?.(product, quantity);
  };

  return (
    <View className="flex-1 bg-background">
      {/* Top Bar */}
      <View className="flex-row items-center justify-between px-4 py-3 bg-surface border-b border-border/50">
        <Pressable
          onPress={() => router.back()}
          hitSlop={8}
          className="h-9 w-9 rounded-full items-center justify-center active:opacity-70"
        >
          <Ionicons name="chevron-back" size={22} color={iconColor} />
        </Pressable>

        <Text
          numberOfLines={1}
          className="flex-1 mx-2 text-base font-semibold text-foreground text-center"
        >
          {product.title}
        </Text>

        <View className="flex-row items-center gap-1">
          <Pressable
            onPress={() => setIsWishlisted((prev) => !prev)}
            hitSlop={8}
            className="h-9 w-9 rounded-full items-center justify-center active:opacity-70"
          >
            <Ionicons
              name={isWishlisted ? "heart" : "heart-outline"}
              size={21}
              color={isWishlisted ? "#ff6b35" : iconColor}
            />
          </Pressable>
          <Pressable
            onPress={() => router.push("/(shop)/search")}
            hitSlop={8}
            className="h-9 w-9 rounded-full items-center justify-center active:opacity-70"
          >
            <Ionicons name="search-outline" size={21} color={iconColor} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerClassName="pb-8"
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Image Card */}
        <View className="mx-4 mt-3 rounded-3xl bg-card border border-border/60 p-3">
          <View className="flex-row items-center justify-between mb-2">
            <View className="rounded-full bg-muted px-3 py-1">
              <Text className="text-[11px] font-semibold uppercase tracking-wide text-foreground">
                {product.category}
              </Text>
            </View>
            <View
              className={`rounded-full px-3 py-1 ${
                isOutOfStock ? "bg-red-100" : "bg-emerald-100"
              }`}
            >
              <Text
                className={`text-[11px] font-bold uppercase tracking-wide ${
                  isOutOfStock ? "text-red-700" : "text-emerald-700"
                }`}
              >
                {product.availabilityStatus ||
                  (isOutOfStock ? "Out of Stock" : "In Stock")}
              </Text>
            </View>
          </View>

          <FlatList
            data={gallery}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(uri, index) => `${uri}-${index}`}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(
                e.nativeEvent.contentOffset.x / slideWidth,
              );
              setActiveSlide(index);
            }}
            renderItem={({ item }) => (
              <View style={{ width: slideWidth, height: 240 }}>
                <Image
                  source={{ uri: item }}
                  contentFit="contain"
                  transition={200}
                  style={{ width: "100%", height: "100%" }}
                />
              </View>
            )}
          />

          {gallery.length > 1 ? (
            <View className="mt-2 flex-row items-center justify-center gap-1.5">
              {gallery.map((_, idx) => (
                <View
                  key={idx}
                  className={`h-1.5 rounded-full ${
                    idx === activeSlide
                      ? "w-5 bg-foreground"
                      : "w-1.5 bg-border"
                  }`}
                />
              ))}
            </View>
          ) : null}
        </View>

        {/* Brand, Title, Rating & Price */}
        <View className="px-4 mt-4">
          <View className="flex-row items-center justify-between gap-2">
            <View className="flex-row items-center gap-1.5 flex-1">
              <Text
                numberOfLines={1}
                className="text-xs font-bold tracking-wider text-muted-foreground"
              >
                {brandLabel}
              </Text>
              <Ionicons name="checkmark-circle" size={14} color="#ff6b35" />
              <Text className="text-xs text-muted-foreground">Official</Text>
            </View>

            {product.warrantyInformation ? (
              <View className="flex-row items-center gap-1 rounded-full bg-card border border-border/60 px-2.5 py-1">
                <Ionicons
                  name="shield-checkmark-outline"
                  size={12}
                  color="#22a06b"
                />
                <Text className="text-[11px] font-medium text-foreground">
                  {product.warrantyInformation}
                </Text>
              </View>
            ) : null}
          </View>

          <Text className="mt-1.5 text-2xl font-bold text-foreground">
            {product.title}
          </Text>

          <View className="mt-2 flex-row flex-wrap items-center gap-2">
            <StarRow rating={rating} />
            <Text className="text-sm font-bold text-foreground">
              {rating.toFixed(1)}
            </Text>
            <Text className="text-xs text-muted-foreground">
              ({reviews.length} {reviews.length === 1 ? "review" : "reviews"})
            </Text>
            <View className="rounded-full bg-primary/15 px-2.5 py-0.5">
              <Text className="text-[11px] font-semibold text-primary">
                {product.stock} in stock
              </Text>
            </View>
          </View>

          <View className="mt-3 flex-row items-baseline gap-2.5">
            <Text className="text-3xl font-extrabold text-foreground">
              ${formatPrice(price)}
            </Text>
            {originalPrice !== null ? (
              <Text className="text-base text-muted-foreground line-through">
                ${formatPrice(originalPrice)}
              </Text>
            ) : null}
            {discountPercent !== null ? (
              <View className="rounded-full bg-primary/15 px-2.5 py-1">
                <Text className="text-xs font-bold text-primary">
                  {discountPercent}% OFF
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        {/* Tags */}
        {product.tags?.length ? (
          <View className="px-4 mt-4 flex-row flex-wrap gap-2">
            {product.tags.map((tag) => (
              <View
                key={tag}
                className="rounded-full bg-card border border-border/60 px-3 py-1"
              >
                <Text className="text-xs font-medium capitalize text-muted-foreground">
                  #{tag}
                </Text>
              </View>
            ))}
          </View>
        ) : null}

        {/* Quantity Selector */}
        <View className="mx-4 mt-5 flex-row items-center justify-between py-3 border-y border-border/60">
          <View className="flex-1 pr-3">
            <Text className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              QUANTITY
            </Text>
            <View className="mt-1 flex-row items-center gap-1.5">
              <View className="h-2 w-2 rounded-full bg-tertiary" />
              <Text className="text-xs font-medium text-tertiary">
                {product.shippingInformation || "Ready to ship"}
              </Text>
            </View>
          </View>

          <View className="flex-row items-center rounded-full bg-card border border-border/60 px-2 py-1">
            <Pressable
              disabled={quantity <= minQty}
              onPress={() => setQuantity((q) => Math.max(minQty, q - 1))}
              hitSlop={6}
              className={`h-8 w-8 rounded-full items-center justify-center ${
                quantity <= minQty ? "opacity-35" : "active:bg-muted"
              }`}
            >
              <Ionicons name="remove" size={18} color={iconColor} />
            </Pressable>
            <Text className="w-8 text-center text-base font-bold text-foreground">
              {quantity}
            </Text>
            <Pressable
              disabled={quantity >= maxQty || isOutOfStock}
              onPress={() => setQuantity((q) => Math.min(maxQty, q + 1))}
              hitSlop={6}
              className={`h-8 w-8 rounded-full items-center justify-center ${
                quantity >= maxQty || isOutOfStock
                  ? "opacity-35"
                  : "active:bg-muted"
              }`}
            >
              <Ionicons name="add" size={18} color={iconColor} />
            </Pressable>
          </View>
        </View>

        {/* Overview */}
        <View className="px-4 mt-5">
          <Text className="text-lg font-bold text-foreground">Overview</Text>
          <Text className="mt-1.5 text-sm leading-6 text-muted-foreground">
            {product.description}
          </Text>
        </View>

        {/* Specifications */}
        <View className="px-4 mt-6">
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-lg font-bold text-foreground">
              Specifications
            </Text>
            {product.sku ? (
              <Text className="text-xs font-semibold text-primary">
                SKU: {product.sku}
              </Text>
            ) : null}
          </View>

          <View className="flex-row flex-wrap -mx-1.5">
            {specs.map((item) => (
              <SpecCard key={item.label} item={item} />
            ))}
          </View>
        </View>

        {/* Reviews */}
        {reviews.length > 0 ? (
          <View className="px-4 mt-6">
            <Text className="text-lg font-bold text-foreground mb-2.5">
              Customer Reviews ({reviews.length})
            </Text>
            <View className="gap-2.5">
              {reviews.map((review, index) => (
                <ReviewCard
                  key={`${review.reviewerEmail}-${index}`}
                  review={review}
                />
              ))}
            </View>
          </View>
        ) : null}
      </ScrollView>

      {/* Bottom Sticky Action Bar */}
      <View className="flex-row items-center gap-3 px-4 py-3 bg-surface border-t border-border/60">
        <View className="pr-1">
          <Text className="text-xl font-extrabold text-foreground">
            ${formatPrice(totalPrice)}
          </Text>
          <Text className="text-[11px] font-medium text-tertiary">
            {product.shippingInformation || product.availabilityStatus}
          </Text>
        </View>

        <Pressable
          disabled={isOutOfStock}
          onPress={handleAdd}
          accessibilityLabel="Add to cart"
          className={`h-12 w-12 rounded-2xl items-center justify-center border border-border/60 ${
            addedToCart ? "bg-primary/15" : "bg-muted"
          } ${isOutOfStock ? "opacity-40" : "active:opacity-75"}`}
        >
          <Ionicons
            name={addedToCart ? "bag-check" : "bag-outline"}
            size={21}
            color={addedToCart ? "#ff6b35" : iconColor}
          />
        </Pressable>

        <Pressable
          disabled={isOutOfStock}
          onPress={() => onBuyNow?.(product, quantity)}
          className={`flex-1 h-12 rounded-2xl flex-row items-center justify-center gap-2 bg-primary ${
            isOutOfStock ? "opacity-40" : "active:opacity-85"
          }`}
        >
          <Text className="text-base font-bold text-white">
            {isOutOfStock ? "Out of Stock" : "Buy Now"}
          </Text>
          {!isOutOfStock ? (
            <Ionicons name="arrow-forward" size={18} color="#ffffff" />
          ) : null}
        </Pressable>
      </View>
    </View>
  );
}
