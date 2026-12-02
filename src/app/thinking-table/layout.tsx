import { generatePageMetadata } from "@/lib/metadata";
export async function generateMetadata() {
  return generatePageMetadata("thinking-table", "Thinking Table");
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
