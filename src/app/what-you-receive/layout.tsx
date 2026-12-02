import { generatePageMetadata } from "@/lib/metadata";
export async function generateMetadata() {
  return generatePageMetadata("what-you-receive", "What You Receive");
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
