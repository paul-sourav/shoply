import TabBarIcon from "@/components/ui/TabBarIcon";
import { Tabs } from "expo-router";

const TAB_SCREENS = [
  { name: "index", title: "Home" },
  { name: "search", title: "Search" },
  { name: "category", title: "Category" },
  { name: "wishlist", title: "Wishlist" },
  { name: "cart", title: "Cart" },
  { name: "profile", title: "Profile" },
] as const;

const ShopLayout = () => {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#ff6b35",
        tabBarInactiveTintColor: "#111111",
        tabBarIcon: ({ focused, color }) => (
          <TabBarIcon name={route.name} focused={focused} color={color} />
        ),
      })}
    >
      {TAB_SCREENS.map(({ name, title }) => (
        <Tabs.Screen key={name} name={name} options={{ title }} />
      ))}
    </Tabs>
  );
};

export default ShopLayout;
