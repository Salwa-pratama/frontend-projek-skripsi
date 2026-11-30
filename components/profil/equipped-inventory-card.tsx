import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export type EquippedItem = {
  id: string;
  category: string;
  name: string;
  icon: string;
  tone: "primary" | "secondary" | "error" | "tertiary";
};

const defaultEquippedItems: EquippedItem[] = [
  {
    id: "theme",
    category: "Tema Editor",
    name: "Dracula Pro",
    icon: "palette",
    tone: "primary",
  },
  {
    id: "booster",
    category: "Booster Aktif",
    name: "Streak Freeze (1x)",
    icon: "shield",
    tone: "secondary",
  },
  {
    id: "accessory",
    category: "Aksesoris Maskot",
    name: "Cyber Snake",
    icon: "psychology",
    tone: "error",
  },
];

type EquippedInventoryCardProps = {
  items?: EquippedItem[];
};

export function EquippedInventoryCard({
  items = defaultEquippedItems,
}: EquippedInventoryCardProps) {
  const getIconColor = (tone: EquippedItem["tone"]) => {
    switch (tone) {
      case "primary":
        return "text-primary";
      case "secondary":
        return "text-secondary";
      case "error":
        return "text-error";
      case "tertiary":
        return "text-tertiary";
    }
  };

  const getCategoryColor = (tone: EquippedItem["tone"]) => {
    switch (tone) {
      case "primary":
        return "text-tertiary"; // per design: "font-label-badge text-[10px] text-tertiary uppercase"
      case "secondary":
        return "text-secondary";
      case "error":
        return "text-error";
      case "tertiary":
        return "text-tertiary";
    }
  };

  return (
    <div className="bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="backpack" className="text-secondary text-[22px]" />
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Inventori &amp; Kosmetik Aktif
          </h2>
        </div>
        <Link
          href="/home/toko"
          className="font-label-badge text-xs text-primary uppercase tracking-wider hover:underline"
        >
          Buka Toko
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-surface-container-low p-3.5 rounded-2xl flex items-center gap-3"
          >
            <div
              className={`w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center flex-shrink-0 ${getIconColor(
                item.tone,
              )}`}
            >
              <Icon name={item.icon} className="text-[20px]" />
            </div>
            <div className="min-w-0">
              <span
                className={`font-label-badge text-[10px] uppercase block ${getCategoryColor(
                  item.tone,
                )}`}
              >
                {item.category}
              </span>
              <p className="font-body-sm text-on-surface font-bold truncate">
                {item.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
