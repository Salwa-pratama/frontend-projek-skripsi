export type StoreCategory = "booster" | "editor" | "avatar" | "bundle";

export type BoosterItem = {
  id: string;
  title: string;
  description: string;
  price: number;
  icon: string;
  badge?: string;
  badgeTone?: "error" | "secondary" | "primary" | "surface";
  stockStatus?: string;
  isMaxStock?: boolean;
};

export type ThemeItem = {
  id: string;
  title: string;
  description: string;
  price: number;
  fileName: string;
  versionLabel: string;
  codeSnippet: string;
  themeTag: string;
  badge?: string;
  isOwned?: boolean;
  isActive?: boolean;
  palette: {
    bg: string;
    border: string;
    header: string;
    codeColor: string;
    keywordColor: string;
    stringColor: string;
    commentColor: string;
  };
};

export type AccessoryItem = {
  id: string;
  title: string;
  description: string;
  price: number;
  oldPrice?: number;
  discountBadge?: string;
  badge?: string;
  categoryTag?: string;
  icon?: string;
  isBundle?: boolean;
  bundleIcons?: string[];
  isOwned?: boolean;
};
