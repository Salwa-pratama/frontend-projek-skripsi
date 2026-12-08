/** Item kind enum matching backend. */
export type StoreItemKind = "theme" | "accessory" | "booster";

/** Effect enum for booster items. */
export type ItemEffect =
  | "streak_freeze"
  | "xp_boost"
  | "hearts_refill"
  | "hearts_unlimited"
  | null;

/** Catalog item from backend `/store/catalog`. */
export interface CatalogItemResponse {
  slug: string;
  kind: StoreItemKind;
  title: string;
  description: string;
  price: number;
  icon: string;
  sort_order: number;
  effect: ItemEffect;
  duration_minutes: number | null;
  owned: boolean;
  quantity: number;
  equipped: boolean;
  active_until: string | null;
}

/** API response wrapper for catalog. */
export interface CatalogResponse {
  coins: number;
  items: CatalogItemResponse[];
}

/** Inventory item from backend `/store/inventory`. */
export interface InventoryItemResponse {
  slug: string;
  kind: StoreItemKind;
  title: string;
  description: string;
  icon: string;
  quantity: number;
  equipped: boolean;
  active_until: string | null;
  acquired_at: string;
}

/** API response wrapper for inventory. */
export interface InventoryResponse {
  coins: number;
  items: InventoryItemResponse[];
}

/** Purchase request. */
export interface PurchaseRequest {
  item_slug: string;
  idempotency_key: string;
}

/** Purchase response. */
export interface PurchaseResponse {
  ok: boolean;
  coins: number;
  item: {
    slug: string;
    quantity: number;
  };
  applied: "hearts_full" | "hearts_unlimited" | null;
}

/** Equip request/response. */
export interface EquipRequest {
  item_slug: string;
}
export interface EquipResponse {
  ok: boolean;
  equipped: string;
}

/** Use request/response. */
export interface UseRequest {
  item_slug: string;
}
export interface UseResponse {
  ok: boolean;
  quantity: number;
  active_until: string;
}

/** UI-friendly catalog item. */
export interface UICatalogItem {
  slug: string;
  kind: StoreItemKind;
  title: string;
  description: string;
  price: number;
  icon: string;
  effect: ItemEffect;
  duration_minutes: number | null;
  owned: boolean;
  quantity: number;
  equipped: boolean;
  active_until: string | null;
  badgeLabel: string;
  isOwned: boolean;
  isEquipped: boolean;
  canEquip: boolean;
  canUse: boolean;
}

/** UI-friendly inventory item. */
export interface UIInventoryItem {
  slug: string;
  kind: StoreItemKind;
  title: string;
  description: string;
  icon: string;
  quantity: number;
  equipped: boolean;
  active_until: string | null;
  acquired_at: string;
  isActive: boolean;
  timeRemaining: number | null; // milliseconds until active_until
  /** Derived: true if quantity > 0 (owned) */
  owned: boolean;
  /** Effect type for boosters (e.g., "xp_boost", "streak_freeze", "hearts_refill", "hearts_unlimited") */
  effect: ItemEffect;
}

/** Category filter for shop UI. */
export type CategoryFilter = "all" | "booster" | "theme" | "accessory" | "bundle";

/** Toast notification type. */
export type ToastType = "success" | "error" | "info";

export interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
}