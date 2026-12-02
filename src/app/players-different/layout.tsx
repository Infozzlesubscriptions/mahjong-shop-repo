import { generatePageMetadata } from "@/lib/metadata";
export async function generateMetadata() {
  return generatePageMetadata("players-different", "Players Different");
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
