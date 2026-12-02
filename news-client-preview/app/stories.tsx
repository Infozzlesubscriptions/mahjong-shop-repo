import { BookOpen, CalendarDays, Newspaper } from "lucide-react";
import Link from "next/link";
import PreviewHeader from "./news/preview-header";
import PreviewFooter from "./news/preview-footer";
import { blogPosts } from "./blog/blog-data";

function Ornament() {
  return <div className="flex items-center gap-3 text-[#D4AF6A]" aria-hidden="true"><span className="h-px w-10 bg-[#D4AF6A]/70" /><span className="text-xs">◆</span><span className="h-px w-10 bg-[#D4AF6A]/70" /></div>;
}

export default function StoriesPage() {
  const [featured, ...posts] = blogPosts;

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F5EF] text-[#071F1B]">
      <PreviewHeader />
      <main className="flex-1 pt-16">
        <section className="on-dark relative overflow-hidden px-6 py-20 text-center md:py-28">
          <div className="pointer-events-none absolute inset-0 select-none opacity-5" aria-hidden="true">
            {["萬", "筒", "條", "中", "發", "白", "東", "西", "南", "北"].map((tile, index) => (
              <span key={`${tile}-${index}`} className="absolute font-serif text-7xl font-bold text-[#891A1A]" style={{ left: `${(index * 11) % 95}%`, top: `${10 + ((index * 9) % 80)}%` }}>{tile}</span>
            ))}
          </div>
          <div className="container relative mx-auto max-w-3xl">
            <div className="mb-6 flex justify-center"><Ornament /></div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF6A]">Stories from our tables</p>
            <h1 className="mb-6 font-serif text-4xl font-bold leading-tight text-[#E6CFA0] md:text-6xl">Blog</h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#F8F5EF]/70 md:text-xl">Learning tips, game guides and ideas from the Mahjong Success community.</p>
          </div>
        </section>
        <section className="bg-[#F8F5EF] px-6 py-20">
          <div className="container mx-auto max-w-5xl">
            <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div><div className="mb-3 flex items-center gap-2"><Newspaper className="h-4 w-4 text-[#D4AF6A]" /><span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#D4AF6A]">Featured story</span></div>
                <h2 className="font-serif text-3xl font-bold text-[#071F1B] md:text-4xl">From the Mahjong Success community</h2>
              </div>
            </div>
            <article><Link href={`/blog/${featured.slug}`} className="group grid overflow-hidden rounded-3xl border border-[#D4AF6A]/25 bg-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#891A1A] md:grid-cols-[1.08fr_0.92fr]">
              <div className="aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[430px]"><img src={featured.image} alt="" className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" /></div>
              <div className="flex flex-col justify-center p-7 md:p-10">
                <div className="mb-5 flex flex-wrap items-center gap-4 text-xs text-[#071F1B]/50"><span className="font-bold uppercase tracking-widest text-[#891A1A]">{featured.category}</span><span className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 text-[#D4AF6A]" />{featured.date}</span></div>
                <h3 className="mb-5 font-serif text-3xl font-bold leading-tight text-[#071F1B] md:text-4xl">{featured.title}</h3>
                <p className="mb-6 leading-relaxed text-[#071F1B]/65">{featured.excerpt}</p>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#D4AF6A]"><BookOpen className="h-4 w-4" />Article preview</div>
              </div>
            </Link></article>
          </div>
        </section>
        <div className="flex items-center justify-center gap-3 bg-[#F8F5EF] text-[#D4AF6A]" aria-hidden="true"><span className="h-px w-16 bg-[#D4AF6A]/30" /><span className="text-sm">◆</span><span className="h-px w-16 bg-[#D4AF6A]/30" /></div>
        <section className="bg-[#F8F5EF] px-6 py-20">
          <div className="container mx-auto max-w-6xl">
            <div className="mx-auto mb-12 max-w-2xl text-center"><p className="mb-3 text-xs font-extrabold uppercase tracking-[0.22em] text-[#D4AF6A]">Latest articles</p><h2 className="mb-4 font-serif text-3xl font-bold text-[#071F1B] md:text-4xl">Ideas &amp; Inspiration</h2><p className="leading-relaxed text-[#071F1B]/60">Explore learning tips, game guides and fresh perspectives from around the Mahjong table.</p></div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article key={post.slug} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D4AF6A]/25 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF6A]/60 hover:shadow-lg">
                  <Link href={`/blog/${post.slug}`} className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#891A1A]" aria-label={`Read ${post.title}`}>
                    <div className="aspect-[16/10] overflow-hidden bg-[#EFE6D8]"><img src={post.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
                    <div className="flex flex-1 flex-col p-6"><div className="mb-4 flex items-center justify-between gap-3 text-xs"><span className="font-bold uppercase tracking-widest text-[#891A1A]">{post.category}</span><span className="text-[#071F1B]/45">{post.date}</span></div><h3 className="mb-3 font-serif text-xl font-bold leading-snug text-[#071F1B]">{post.title}</h3><p className="mb-6 flex-1 text-sm leading-relaxed text-[#071F1B]/60">{post.excerpt}</p></div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="on-dark px-6 py-20 text-center"><div className="container mx-auto max-w-3xl"><div className="mb-6 flex justify-center"><Ornament /></div><p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF6A]">Join the conversation</p><h2 className="mb-5 font-serif text-3xl font-bold text-[#E6CFA0] md:text-4xl">Have a Mahjong Story to Share?</h2><p className="mx-auto mb-8 max-w-xl leading-relaxed text-[#F8F5EF]/70">We would love to hear about your learning journey, favourite game or memorable moment around the table.</p><button type="button" className="inline-flex items-center gap-2 rounded-2xl bg-[#891A1A] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#6E1515]">Contact Us <span aria-hidden="true">→</span></button></div></section>
      </main>
      <PreviewFooter showNewsLink={false} />
    </div>
  );
}
