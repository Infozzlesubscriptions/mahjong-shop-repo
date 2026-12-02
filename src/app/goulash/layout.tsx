import { generatePageMetadata } from "@/lib/metadata";
export async function generateMetadata() {
  return generatePageMetadata("goulash", "Goulash Mahjong");
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
