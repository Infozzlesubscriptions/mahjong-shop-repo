import type { Metadata } from "next";
import NewsArticle from "./news-article";

export const metadata: Metadata = { title: "News | Mahjong Success" };

export default function NewsPage() {
  return <NewsArticle />;
}
