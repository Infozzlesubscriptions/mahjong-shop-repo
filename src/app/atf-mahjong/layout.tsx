import { generatePageMetadata } from "@/lib/metadata";
export async function generateMetadata() {
  return generatePageMetadata("atf-mahjong", "ATF Mahjong");
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
