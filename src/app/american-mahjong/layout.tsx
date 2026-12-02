import { generatePageMetadata } from "@/lib/metadata";
export async function generateMetadata() {
  return generatePageMetadata("american-mahjong", "American Mahjong");
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
