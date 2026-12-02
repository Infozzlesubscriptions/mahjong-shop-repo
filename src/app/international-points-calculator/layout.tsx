import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata("international-points-calculator", "International Mahjong Points Calculator");
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}