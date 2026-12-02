import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getShopProduct, shopProducts } from "@/lib/shop-catalog";
import ProductPageClient from "./product-page-client";

export function generateStaticParams() {
  return shopProducts.map(product => ({ slug: product.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getShopProduct(slug);
  if (!product) return { title: "Product Not Found | Mahjong Success" };
  return {
    title: `${product.name} | Mahjong Success Shop`,
    description: product.summary,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getShopProduct(slug);
  if (!product) notFound();

  const relatedProducts = shopProducts
    .filter(item => item.id !== product.id && (item.category === product.category || item.collection === product.collection))
    .slice(0, 4);

  return <ProductPageClient product={product} relatedProducts={relatedProducts} />;
}
