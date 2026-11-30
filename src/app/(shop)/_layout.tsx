import { Tabs } from "expo-router";

const ShopLayout = () => {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name={"index"} />
      <Tabs.Screen name={"search"} />
      <Tabs.Screen name={"category"} />
      <Tabs.Screen name={"wishlist"} />
      <Tabs.Screen name={"cart"} />
      <Tabs.Screen name={"profile"} />
    </Tabs>
  );
};

export default ShopLayout;
