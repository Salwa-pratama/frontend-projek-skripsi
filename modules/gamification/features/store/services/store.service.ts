import { internalClient } from "@/lib/api-client";
import { getServerTimeRemaining, isServerDateActive } from "@/lib/server-date";
import type {
  CatalogResponse,
  InventoryResponse,
  PurchaseRequest,
  PurchaseResponse,
  EquipRequest,
  EquipResponse,
  UseRequest,
  UseResponse,
  UICatalogItem,
  UIInventoryItem,
  ItemEffect,
} from "../types/store.types";

function transformCatalog(data: CatalogResponse): {
  coins: number;
  items: UICatalogItem[];
} {
  const items: UICatalogItem[] = data.items.map((item) => {
    const isBooster = item.kind === "booster";
    const isOwned = item.owned;
    const isEquipped = item.equipped;
    const isXPBoost = item.effect === "xp_boost";

    let badgeLabel = "";
    if (isOwned) {
      if (isEquipped) badgeLabel = "DIPAKAI";
      else if (isBooster) badgeLabel = `${item.quantity}x`;
      else badgeLabel = "DIMILIKI";
    } else {
      badgeLabel = item.price.toLocaleString("id-ID") + " Koin";
    }

    return {
      ...item,
      badgeLabel,
      isOwned,
      isEquipped,
      canEquip: !isBooster && isOwned && !isEquipped,
      canUse: isBooster && isOwned && isXPBoost && item.quantity > 0,
    };
  });

  return { coins: data.coins, items };
}

function transformInventory(data: InventoryResponse): {
  coins: number;
  items: UIInventoryItem[];
} {
  const items: UIInventoryItem[] = data.items.map((item) => {
    const isActive = isServerDateActive(item.active_until);
    const timeRemaining = getServerTimeRemaining(item.active_until);

    // Derive effect from slug since backend doesn't return it in inventory
    const getEffectFromSlug = (slug: string): ItemEffect => {
      if (slug === "refill-hearts") return "hearts_refill";
      if (slug === "streak-freeze") return "streak_freeze";
      if (slug === "xp-boost") return "xp_boost";
      if (slug === "infinite-hearts") return "hearts_unlimited";
      return null;
    };

    return {
      ...item,
      isActive,
      timeRemaining,
      owned: item.quantity > 0,
      effect: getEffectFromSlug(item.slug),
    };
  });

  return { coins: data.coins, items };
}

export const storeService = {
  async getCatalog(): Promise<{ coins: number; items: UICatalogItem[] }> {
    const { data } =
      await internalClient.get<CatalogResponse>("/store/catalog");
    return transformCatalog(data);
  },

  async getInventory(): Promise<{ coins: number; items: UIInventoryItem[] }> {
    const { data } =
      await internalClient.get<InventoryResponse>("/store/inventory");
    return transformInventory(data);
  },

  async purchase(request: PurchaseRequest): Promise<PurchaseResponse> {
    const { data } = await internalClient.post<PurchaseResponse>(
      "/store/purchase",
      request,
    );
    return data;
  },

  async equip(request: EquipRequest): Promise<EquipResponse> {
    const { data } = await internalClient.post<EquipResponse>(
      "/store/equip",
      request,
    );
    return data;
  },

  async use(request: UseRequest): Promise<UseResponse> {
    const { data } = await internalClient.post<UseResponse>(
      "/store/use",
      request,
    );
    return data;
  },
};
