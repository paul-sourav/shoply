import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import type { ColorValue } from "react-native";

type IoniconName = ComponentProps<typeof Ionicons>["name"];

const TAB_ICONS: Record<
  string,
  { active: IoniconName; inactive: IoniconName }
> = {
  index: { active: "home", inactive: "home-outline" },
  search: { active: "search", inactive: "search-outline" },
  category: { active: "grid", inactive: "grid-outline" },
  wishlist: { active: "heart", inactive: "heart-outline" },
  cart: { active: "cart", inactive: "cart-outline" },
  profile: { active: "person", inactive: "person-outline" },
};

interface TabBarIconProps {
  name: string;
  focused: boolean;
  color?: ColorValue;
  size?: number;
}

/** Renders the tab bar icon mapped from a shop route name. */
export default function TabBarIcon({
  name,
  focused,
  color,
  size = 24,
}: TabBarIconProps) {
  const icon = TAB_ICONS[name] ?? TAB_ICONS.index;
  const iconColor =
    typeof color === "string" ? color : focused ? "#ff6b35" : "#111111";

  return (
    <Ionicons
      name={focused ? icon.active : icon.inactive}
      size={size}
      color={iconColor}
    />
  );
}
