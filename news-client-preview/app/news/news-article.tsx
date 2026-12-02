"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ChevronLeft, ChevronRight, Facebook, Heart, Linkedin, Mail, MessageCircle, Send, Share2 } from "lucide-react";
import PreviewHeader from "./preview-header";
import PreviewFooter from "./preview-footer";
import { compactStories, featuredStory, getNewsStory, relatedStories, type NewsStory } from "./news-data";

const articleUrl = "https://mahjong-news-preview.vercel.app/news";

const mediaLogos = [
  { name: "BBC", src: "https://upload.wikimedia.org/wikipedia/commons/6/65/BBC_logo_%281997-2021%29.svg" },
  { name: "Gulf News", src: "https://images.assettype.com/gulfnews/2026-09-18/l3x0ukro/gn-logo-sonic-dark-blue.svg" },
  { name: "Khaleej Times", src: "https://upload.wikimedia.org/wikipedia/commons/0/09/Khaleej_Times_%282019-07-28%29.svg" },
  { name: "The National", src: "/media/the-national.svg" },
  { name: "WAM", src: "https://www.wam.ae/assets/images/logo/logo.png" },
  { name: "Dubai Media", src: "https://upload.wikimedia.org/wikipedia/commons/7/71/Dubai_Media_Logo.svg" },
  { name: "Arabian Business", src: "https://www.arabianbusiness.com/cloud/2026/09/18/spYtKf8d-Arabian-Business_2026_EN_black_logo.png" },
  { name: "Gulf Today", src: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Gulf_Today_logo.png" },
];

function StoryListCard({ item, onSelect, className = "" }: { item: NewsStory; onSelect: () => void; className?: string }) {
  return (
    <button type="button" onClick={onSelect} aria-label={`Read ${item.title}`} className={`group relative isolate overflow-hidden rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#891A1A] ${className}`}>
      <img src={item.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <span className="absolute inset-0 bg-gradient-to-t from-[#071F1B]/90 via-[#071F1B]/35 to-transparent" aria-hidden="true" />
      <span className="absolute inset-x-0 bottom-0 p-3">
        <span className="block text-[9px] font-bold uppercase tracking-wider text-[#E6CFA0]">{item.category}</span>
        <span className="mt-1 block text-xs font-semibold leading-snug text-white">{item.title}</span>
      </span>
    </button>
  );
}

export default function NewsArticle() {
  const [story, setStory] = useState<NewsStory>(featuredStory);
  const [liked, setLiked] = useState(false);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<string[]>([]);
  const [shareCount, setShareCount] = useState(0);
  const [shareStatus, setShareStatus] = useState("");
  const [heroSlide, setHeroSlide] = useState(0);

  useEffect(() => {
    const selected = getNewsStory(window.location.hash.slice(1));
    if (selected) setStory(selected);
  }, []);

  useEffect(() => {
    document.title = `${story.title} | Mahjong Success News`;
  }, [story.title]);

  function showStory(selected: NewsStory) {
    setStory(selected);
    setLiked(false);
    setComment("");
    setComments([]);
    setShareCount(0);
    setShareStatus("");
    window.history.replaceState(null, "", `/news#${selected.slug}`);
    document.getElementById("news-article")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function share(service: "linkedin" | "whatsapp" | "x" | "facebook" | "email" | "copy") {
    const storyUrl = `${articleUrl}#${story.slug}`;
    const url = encodeURIComponent(storyUrl);
    const title = encodeURIComponent(story.title);
    if (service === "copy") {
      void navigator.clipboard.writeText(storyUrl).then(() => setShareStatus("Link copied")).catch(() => setShareStatus("Unable to copy link"));
    } else if (service === "email") {
      window.location.href = `mailto:?subject=${title}&body=${url}`;
      setShareStatus("Email share opened");
    } else {
      const destinations = {
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
        whatsapp: `https://wa.me/?text=${title}%20${url}`,
        x: `https://twitter.com/intent/tweet?text=${title}&url=${url}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      };
      window.open(destinations[service], "_blank", "noopener,noreferrer");
      setShareStatus("Share window opened");
    }
    setShareCount(count => count + 1);
  }

  function addComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!comment.trim()) return;
    setComments(current => [...current, comment.trim()]);
    setComment("");
  }

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#071F1B]">
      <PreviewHeader />
      <main className="pt-24">
        <section className="on-dark relative overflow-hidden px-6 py-7 text-center" aria-label="News highlights carousel">
          <div className="pointer-events-none absolute inset-0 select-none opacity-5" aria-hidden="true">
            {["萬", "筒", "條", "中", "發", "白", "東", "西", "南", "北"].map((tile, index) => (
              <span key={`${tile}-${index}`} className="absolute font-serif text-7xl font-bold text-[#891A1A]" style={{ left: `${(index * 11) % 95}%`, top: `${10 + ((index * 9) % 80)}%` }}>{tile}</span>
            ))}
          </div>
          <div className="relative mx-auto max-w-7xl overflow-hidden">
            <div className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none" style={{ transform: `translateX(-${heroSlide * 100}%)` }}>
              <div className="w-full shrink-0" aria-hidden={heroSlide !== 0}>
                <div className="container mx-auto max-w-3xl">
                  <div className="mb-4 flex items-center justify-center gap-3 text-[#D4AF6A]" aria-hidden="true"><span className="h-px w-10 bg-[#D4AF6A]/70" /><span className="text-xs">◆</span><span className="h-px w-10 bg-[#D4AF6A]/70" /></div>
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF6A]">Stories from our tables</p>
                  <h1 id="news-title" className="mb-3 font-serif text-4xl font-bold leading-tight text-[#E6CFA0] md:text-6xl">News</h1>
                  <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#F8F5EF]/70 md:text-xl">Updates and stories from the growing Mahjong Success community.</p>
                </div>
              </div>
              <div className="flex w-full shrink-0 flex-col items-center justify-center" aria-hidden={heroSlide !== 1}>
                <div className="media-logo-marquee overflow-hidden" aria-label="Featured media publications">
                  <div className="media-logo-track">
                    {[0, 1].map(group => (
                      <div key={group} className="media-logo-group" aria-hidden={group === 1 ? "true" : undefined}>
                        {mediaLogos.map(logo => (
                          <div key={`${group}-${logo.name}`} className="media-logo-item">
                            <img src={logo.src} alt={group === 0 ? logo.name : ""} className="h-full w-full object-contain opacity-85 brightness-0 invert" />
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <button type="button" onClick={() => setHeroSlide(current => current === 0 ? 1 : 0)} className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#E6CFA0]/60 transition-colors hover:bg-white/5 hover:text-[#E6CFA0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6CFA0] sm:left-5" aria-label="Previous news highlight"><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" onClick={() => setHeroSlide(current => current === 0 ? 1 : 0)} className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#E6CFA0]/60 transition-colors hover:bg-white/5 hover:text-[#E6CFA0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6CFA0] sm:right-5" aria-label="Next news highlight"><ChevronRight className="h-5 w-5" /></button>
          <div className="absolute inset-x-0 bottom-2 z-10 flex justify-center gap-2" role="tablist" aria-label="Choose news highlight">
            {[0, 1].map(index => <button key={index} type="button" role="tab" aria-label={`Show slide ${index + 1}`} aria-selected={heroSlide === index} onClick={() => setHeroSlide(index)} className={`h-1.5 rounded-full transition-all duration-300 ${heroSlide === index ? "w-6 bg-[#D4AF6A]" : "w-1.5 bg-[#F8F5EF]/35 hover:bg-[#F8F5EF]/55"}`} />)}
          </div>
        </section>
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-0 xl:grid-cols-[minmax(0,1fr)_350px]">
            <article id="news-article" className="min-w-0 scroll-mt-28 lg:pr-10 xl:pr-12">
              {story.slug !== featuredStory.slug && <button type="button" onClick={() => showStory(featuredStory)} className="mb-4 text-sm font-semibold text-[#891A1A] hover:underline">← Back to featured story</button>}
              <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.65rem]">{story.title}</h2>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-medium text-[#071F1B]/60 sm:text-sm">
                <span className="flex items-center gap-2"><img src="/mahjong-success-logo.png" alt="" className="h-7 w-7 rounded-full object-cover" />Mahjong Success</span>
                <span aria-hidden="true">·</span><span>{story.category}</span><span aria-hidden="true">·</span><time dateTime={story.dateTime}>{story.date}</time>
              </div>
              <div className="mt-6 grid gap-3 lg:grid-cols-[minmax(0,1fr)_150px] xl:grid-cols-[minmax(0,1fr)_180px]">
                <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
                  <img src={story.image} alt={story.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071F1B]/90 via-[#071F1B]/20 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E6CFA0]">{story.category}</span>
                    <h3 className="mt-1 text-2xl font-bold leading-tight text-white">{story.title}</h3>
                  </div>
                </div>
                <div className="grid content-start gap-3 lg:h-full lg:grid-rows-3">
                  {compactStories.slice(0, 5).filter((_, index) => index % 2 === 0).map(item => <StoryListCard key={item.slug} item={item} onSelect={() => showStory(item)} className="aspect-[3/2] w-full lg:aspect-auto lg:h-full" />)}
                </div>
                <div className="col-span-full grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {compactStories.slice(5).map(item => <StoryListCard key={item.slug} item={item} onSelect={() => showStory(item)} className="aspect-[3/2] w-full" />)}
                </div>
              </div>

              <div className="mt-8 max-w-2xl space-y-7 text-[15px] leading-[1.8] text-[#071F1B]/80">
                {story.sections.map(({ heading, paragraphs }) => <section key={heading}><h3 className="mb-4 text-xl font-bold text-[#071F1B]">{heading}</h3><div className="space-y-5">{paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div></section>)}
              </div>

              {comments.length > 0 && <section className="mt-10 max-w-2xl border-t border-[#D4AF6A]/30 pt-6" aria-label="Comments"><h3 className="mb-4 font-serif text-xl font-bold">Comments</h3>{comments.map((text, index) => <p key={`${index}-${text}`} className="mb-3 rounded-lg bg-[#F8F5EF] p-4 text-sm">{text}</p>)}</section>}

              <div className="mt-10 flex max-w-2xl flex-wrap items-center gap-2 border-t border-[#D4AF6A]/30 bg-white py-5 text-sm">
                <button type="button" onClick={() => setLiked(value => !value)} aria-pressed={liked} className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-[#D4AF6A]/30 px-4 hover:bg-[#F8F5EF]"><Heart className={`h-4 w-4 ${liked ? "fill-[#891A1A] text-[#891A1A]" : ""}`} />{liked ? "1 Like" : "0 Likes"}</button>
                <span className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-[#D4AF6A]/30 px-4"><MessageCircle className="h-4 w-4" />{comments.length} Comments</span>
                <button type="button" onClick={() => share("copy")} className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-[#D4AF6A]/30 px-4 hover:bg-[#F8F5EF]"><Share2 className="h-4 w-4" />{shareCount} Shares</button>
                <form onSubmit={addComment} className="flex h-11 min-w-[180px] flex-1 items-center rounded-full border border-[#D4AF6A]/40 bg-[#F8F5EF] pl-4 pr-1">
                  <input aria-label="Write a comment" placeholder="Write a comment..." value={comment} onChange={event => setComment(event.target.value)} className="min-w-0 flex-1 bg-transparent py-2 outline-none" />
                  <button type="submit" aria-label="Post comment" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#071F1B] text-white hover:bg-[#0E3128]"><Send className="h-4 w-4" /></button>
                </form>
              </div>
              <div className="flex justify-center">
                <a href="https://mahjong-success-new-pages.vercel.app/why-mahjong-success" className="inline-flex -translate-x-[35%] rounded-full bg-[#891A1A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6E1515]">Why Mahjong Success</a>
              </div>
            </article>

            <aside className="min-w-0 self-start border-t border-[#D4AF6A]/30 pt-8 lg:sticky lg:top-28 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 xl:pl-10">
              <h2 className="text-lg font-bold">Share to</h2>
              <div className="mt-4 flex flex-wrap gap-2" aria-label="Share this article">
                {[
                  { name: "LinkedIn", service: "linkedin" as const, icon: <Linkedin className="h-4 w-4" /> },
                  { name: "WhatsApp", service: "whatsapp" as const, icon: <MessageCircle className="h-4 w-4" /> },
                  { name: "X", service: "x" as const, icon: <span className="text-base leading-none">𝕏</span> },
                  { name: "Facebook", service: "facebook" as const, icon: <Facebook className="h-4 w-4" /> },
                  { name: "Email", service: "email" as const, icon: <Mail className="h-4 w-4" /> },
                ].map(option => <button key={option.service} type="button" aria-label={`Share on ${option.name}`} onClick={() => share(option.service)} className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF6A]/35 text-[#071F1B] hover:border-[#891A1A] hover:text-[#891A1A]">{option.icon}</button>)}
              </div>
              <p role="status" className="mt-2 min-h-5 text-xs text-[#0E5B43]">{shareStatus}</p>

              <div className="mt-6 border-t border-[#D4AF6A]/30 pt-7">
                <h2 className="mb-5 text-lg font-bold">Related Articles</h2>
                <div className="space-y-4" aria-label="Related articles">
                  {relatedStories.map(item => <button key={item.slug} type="button" onClick={() => showStory(item)} aria-current={story.slug === item.slug ? "true" : undefined} className={`flex w-full gap-3 rounded-lg text-left transition-colors hover:bg-[#F8F5EF] focus-visible:outline-2 focus-visible:outline-[#891A1A] ${story.slug === item.slug ? "bg-[#F8F5EF]" : ""}`}><img src={item.image} alt="" loading="lazy" className="h-20 w-24 shrink-0 rounded-lg object-cover sm:h-[88px] sm:w-28" /><span className="min-w-0"><span className="block text-sm font-semibold leading-snug text-[#071F1B]">{item.title}</span><span className="mt-1 block text-xs text-[#071F1B]/55">{item.category}</span></span></button>)}
                </div>
                <a href="https://mahjong-success-new-pages.vercel.app/#variants" className="mx-auto mt-6 flex w-fit items-center justify-center rounded-full bg-[#891A1A] px-6 py-3 text-sm font-semibold text-white">Discover Different Paths</a>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <PreviewFooter />
    </div>
  );
}
