import { generatePageMetadata } from "@/lib/metadata";
export async function generateMetadata() {
  return generatePageMetadata("taiwan-mahjong", "Taiwan Mahjong");
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
