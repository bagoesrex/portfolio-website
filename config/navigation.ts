import {
  Camera,
  FolderOpen,
  Heart,
  House,
  ScrollText,
  UserRound,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface NavigationItem {
  href: string;
  label: string;
  icon: LucideIcon;
  description: string;
}

export const NAV_ITEMS = [
  {
    href: "/",
    label: "Home",
    icon: House,
    description: "Back to the homepage",
  },
  {
    href: "/about",
    label: "About",
    icon: UserRound,
    description: "Get to know me",
  },
  {
    href: "/projects",
    label: "Projects",
    icon: FolderOpen,
    description: "Things I've built",
  },
  {
    href: "/uses",
    label: "Uses",
    icon: Wrench,
    description: "My tools and setup",
  },
  {
    href: "/photos",
    label: "Photos",
    icon: Camera,
    description: "Moments I've captured",
  },
] as const satisfies readonly NavigationItem[];

export const MORE_ITEMS = [
  {
    href: "/favorites",
    label: "Favorites",
    icon: Heart,
    description: "Things I love",
  },
  {
    href: "/manifest",
    label: "Manifest",
    icon: ScrollText,
    description: "Bucket list and learning goals",
  },
] as const satisfies readonly NavigationItem[];
