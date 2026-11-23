/** Mock navigation menu items (same shape as menuItems / NavigationMenuItem). */
import type { NavigationMenuItem } from "@/types/navigation-menu-item";

export const MENU_ITEM_MOCK: NavigationMenuItem = {
  title: "Home",
  href: "/",
};

export const MENU_ITEMS_MOCK: NavigationMenuItem[] = [
  { title: "Home", href: "/" },
  { title: "study_finder", href: "/study-finder" },
  { title: "branches", href: "/branches" },
  { title: "about_us", href: "/about" },
];
