import type { Metadata } from "next";
import StoriesPage from "../stories";

export const metadata: Metadata = { title: "Blog | Mahjong Success" };

export default function BlogPage() {
  return <StoriesPage />;
}
