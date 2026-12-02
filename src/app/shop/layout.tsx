import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop | Mahjong Success",
  description: "Discover Mahjong Success tile sets, racks, rulers, tableware, accessories, scorecards and custom sets.",
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
