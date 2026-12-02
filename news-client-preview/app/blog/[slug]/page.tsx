import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import PreviewHeader from "../../news/preview-header";
import PreviewFooter from "../../news/preview-footer";
import { blogPosts, getBlogPost } from "../blog-data";
import ShareActions from "./share-actions";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = getBlogPost((await params).slug);
  if (!post) return { title: "Article not found | Mahjong Success" };
  return {
    title: `${post.title} | Mahjong Success Blog`,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [post.image] },
    robots: { index: false, follow: false },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const post = getBlogPost((await params).slug);
  if (!post) notFound();

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F5EF] text-[#071F1B]">
      <PreviewHeader />
      <main className="flex-1 px-6 pb-20 pt-32 sm:pt-36">
        <article className="mx-auto max-w-5xl">
          <div className="mx-auto mb-9 max-w-2xl"><Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-[#891A1A] hover:text-[#6E1515]"><ArrowLeft className="h-4 w-4" />Back to Blog</Link></div>
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#891A1A]">{post.category}</p>
            <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">{post.title}</h1>
            <p className="mt-5 flex items-center justify-center gap-2 text-sm text-[#071F1B]/55"><CalendarDays className="h-4 w-4 text-[#D4AF6A]" /><time dateTime={post.dateTime}>{post.date}</time></p>
          </div>

          <figure className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl border border-[#D4AF6A]/20 bg-[#EFE6D8] shadow-sm md:mt-12">
            <img src={post.image} alt={post.imageAlt} className="aspect-[16/10] w-full object-cover sm:aspect-[16/9]" />
          </figure>

          <div className="mx-auto mt-12 max-w-2xl space-y-7 text-[16px] leading-[1.85] text-[#071F1B]/80 sm:text-[17px]">
            <p className="text-lg font-medium leading-[1.8] text-[#071F1B] sm:text-xl">{post.intro}</p>
            <section aria-labelledby="first-section">
              <h2 id="first-section" className="mb-4 font-serif text-2xl font-bold leading-snug text-[#071F1B] sm:text-3xl">{post.firstSection.heading}</h2>
              <div className="space-y-6">{post.firstSection.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            </section>

            <figure className="py-3">
              <img src={post.inlineImage} alt={post.inlineImageAlt} loading="lazy" className="mx-auto h-auto max-h-[520px] w-full rounded-xl object-contain" />
              <figcaption className="mt-3 text-center text-xs text-[#071F1B]/45">From the Mahjong Success table</figcaption>
            </figure>

            <blockquote className="rounded-2xl border-l-4 border-[#D4AF6A] bg-[#EFE8DA] px-6 py-7 font-serif text-xl font-semibold leading-relaxed text-[#071F1B] sm:px-9 sm:py-9 sm:text-2xl">{post.quote}</blockquote>

            <section aria-labelledby="second-section">
              <h2 id="second-section" className="mb-4 font-serif text-2xl font-bold leading-snug text-[#071F1B] sm:text-3xl">{post.secondSection.heading}</h2>
              <div className="space-y-6">{post.secondSection.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            </section>
          </div>

          <div className="mx-auto mt-14 flex max-w-2xl flex-col gap-6 border-t border-[#D4AF6A]/35 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <img src={post.author.image} alt={`${post.author.name} profile`} className="h-12 w-12 rounded-full border border-[#D4AF6A]/25 object-cover" />
              <div><p className="text-sm font-semibold">{post.author.name}</p><p className="text-xs text-[#071F1B]/55">Published {post.date}</p></div>
            </div>
            <ShareActions title={post.title} url={`https://mahjong-news-preview.vercel.app/blog/${post.slug}`} />
          </div>
          <div className="mx-auto mt-10 max-w-2xl">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-[#891A1A] transition-colors hover:text-[#6E1515]"><ArrowLeft className="h-4 w-4" />Back to all blog articles</Link>
          </div>
        </article>
      </main>
      <PreviewFooter showNewsLink={false} />
    </div>
  );
}
