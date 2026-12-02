"use client";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Brain, Heart, Users, Shield, Smile, Globe, Home, Star, Monitor, Zap } from "lucide-react";
import SiteFooter from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import { useCms } from "@/hooks/use-cms";

const fade = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const DEFAULT_DEFAULT_AUDIENCE_BENEFITS = [
  {
    title: "Benefits for Children & Teenagers (10+)",
    desc: "Mahjong helps young players develop concentration, memory, patience, observation, and critical thinking skills. It encourages strategic planning, problem-solving, decision-making, and emotional discipline while teaching focus, resilience, and good sportsmanship.",
  },
  {
    title: "Benefits for Young Adults & Working Professionals",
    desc: "Mahjong strengthens analytical thinking, adaptability, planning, and decision-making. It helps players improve focus, manage stress, think strategically, and develop skills that are valuable in both personal and professional life.",
  },
  {
    title: "Benefits for Adults & Seniors",
    desc: "Mahjong provides ongoing mental stimulation that helps keep the mind active and engaged. Regular play encourages memory recall, concentration, pattern recognition, and strategic thinking, making it an enjoyable activity that supports lifelong learning.",
  },
];

const DEFAULT_DEFAULT_GENERAL_BENEFITS = [
  {
    icon: Brain,
    title: "Supports Cognitive Health",
    desc: "Mahjong is often described as a workout for the brain. Players constantly analyse information, recognise patterns, evaluate options, assess risks, and make decisions. These mental exercises help improve memory, attention, cognitive flexibility, and mental agility.",
  },
  {
    icon: Smile,
    title: "Encourages Emotional Wellbeing",
    desc: "Mahjong provides opportunities for relaxation, enjoyment, achievement, and social engagement. Participating in regular social activities and maintaining meaningful interactions can contribute to improved emotional wellbeing, reduced feelings of loneliness, and a greater sense of purpose and belonging.",
  },
  {
    icon: Users,
    title: "Reduces Social Isolation",
    desc: "In today's increasingly digital world, many people spend less time engaging in face-to-face interactions. Mahjong brings people together around a table, creating opportunities for conversation, friendship, laughter, and genuine human connection.",
  },
  {
    icon: Home,
    title: "Strengthening Families Across Generations",
    desc: "Mahjong is one of the few activities that can be enjoyed by grandparents, parents, children, and grandchildren together. It creates opportunities for meaningful conversations, shared experiences, and stronger family bonds while preserving traditions across generations.",
  },
  {
    icon: Globe,
    title: "Building Communities & Friendships",
    desc: "Mahjong creates communities. Through regular games, socials, tournaments, and gatherings, players build friendships, expand their social circles, meet like-minded individuals, and enjoy a sense of belonging within a welcoming and supportive environment.",
  },
  {
    icon: Monitor,
    title: "A Healthy Alternative to Screen Time",
    desc: "In a world increasingly dominated by mobile phones, laptops, social media, and online gaming, Mahjong offers a refreshing screen-free activity that encourages real conversations, active participation, and meaningful engagement.",
  },
];

export default function AboutMahjong() {
  const router = useRouter();
  const navigate = (path: string) => router.push(path);
  const { data: cms } = useCms('about-mahjong');
    const DEFAULT_AUDIENCE_BENEFITS = cms?.content?.DEFAULT_AUDIENCE_BENEFITS || DEFAULT_DEFAULT_AUDIENCE_BENEFITS;
    const DEFAULT_GENERAL_BENEFITS = cms?.content?.DEFAULT_GENERAL_BENEFITS || DEFAULT_DEFAULT_GENERAL_BENEFITS;

  const AUDIENCE_BENEFITS = cms['content']?.AUDIENCE_BENEFITS || DEFAULT_DEFAULT_AUDIENCE_BENEFITS;
  const GENERAL_BENEFITS = cms['content']?.GENERAL_BENEFITS || DEFAULT_DEFAULT_GENERAL_BENEFITS;


  useEffect(() => {
    // Handle postMessage from CMS Admin
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.action === 'scrollTo' && event.data?.id) {
        const el = document.getElementById(event.data.id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#F8F5EF" }}>
      <SiteHeader />
      <main className="flex-1 pt-20">

        {/* ── HERO ── */}
        <section
          id="hero"
          className="pt-36 pb-20 px-6 text-center on-dark relative overflow-hidden"
          style={{ background: "linear-gradient(155deg, #071F1B 0%, #0E3128 55%, #071F1B 100%)" }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(14,107,82,0.18) 0%, transparent 70%)" }}
          />
          <div className="absolute inset-0 pointer-events-none select-none opacity-5">
            {["萬","筒","條","中","發","白","東","西","南","北"].map((ch, i) => (
              <span key={i} className="absolute font-serif text-7xl font-bold text-[#D4AF6A]" style={{ top: `${10 + (i * 9) % 80}%`, left: `${(i * 11) % 95}%` }}>{ch}</span>
            ))}
          </div>
          <div className="relative container mx-auto max-w-3xl z-10">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
              <p className="text-[#D4AF6A] text-xs font-semibold uppercase tracking-[0.28em] mb-4">{cms['hero']?.subtitle || 'About Mahjong'}</p>
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-[#E6CFA0] leading-tight mb-5">
                {cms['hero']?.title || 'About Mahjong'}
              </h1>
              <div className="flex items-center justify-center gap-3 text-[#D4AF6A] mb-6">
                <span className="block h-px w-10 bg-[#D4AF6A]" />
                <span className="text-sm leading-none">◆</span>
                <span className="block h-px w-10 bg-[#D4AF6A]" />
              </div>
              <p className="text-[#E6CFA0]/70 text-lg leading-relaxed max-w-2xl mx-auto">
                {cms['hero']?.desc || 'A timeless tile-based board game that combines strategy, skill, observation, and social interaction — enjoyed by millions across Asia and around the world.'}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── ABOUT MAHJONG ── */}
        <section id="about" className="py-20 px-6" style={{ backgroundColor: "#F8F5EF" }}>
          <div className="container mx-auto max-w-5xl">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fade}>

              {/* Centered heading */}
              <div className="text-center mb-10">
                <p className="text-[13px] font-extrabold tracking-widest uppercase text-[#D4AF6A] mb-3">{cms['about']?.subtitle || 'The Game'}</p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#071F1B] leading-tight mb-5">
                  {cms['about']?.title || 'What is Mahjong?'}
                </h2>
                <div className="flex items-center justify-center gap-3 text-[#D4AF6A] mb-6">
                  <span className="block h-px w-10 bg-[#D4AF6A]" />
                  <span className="text-sm leading-none">◆</span>
                  <span className="block h-px w-10 bg-[#D4AF6A]" />
                </div>
                <p className="text-[#071F1B]/70 text-base max-w-2xl mx-auto leading-relaxed">
                  {cms['about']?.desc1 || 'Mahjong is a timeless tile-based board game that combines strategy, skill, observation, and social interaction. Originating in China during the 19th century, it has evolved into a beloved pastime enjoyed by millions across Asia and around the world.'}
                </p>
              </div>

              {/* Two-column body text */}
              <div className="grid md:grid-cols-2 gap-8 mb-14">
                <p className="text-[#071F1B]/65 text-sm leading-relaxed">
                  {cms['about']?.desc2 || 'Rich in history, culture, and tradition, Mahjong has been passed down through generations, bringing families, friends, and communities together around the table. While the game has many regional variations, its essence remains the same: strategic thinking, careful planning, adaptability, and the pursuit of a winning hand.'}
                </p>
                <p className="text-[#071F1B]/65 text-sm leading-relaxed">
                  {cms['about']?.desc3 || 'Beyond the tiles, Mahjong represents connection, heritage, and shared experiences — a game that encourages learning, conversation, and lifelong friendships. Today it continues to evolve through modern variants while preserving the vintage charm and traditions that make it one of the world\'s most enduring games.'}
                </p>
              </div>

              {/* Tile showcase — stacked on mobile, single row on desktop */}
              {/* Mobile: 3 labelled groups stacked */}
              <div className="flex flex-col gap-4 md:hidden">
                {[
                  { label: "Suits", tiles: [
                    { img: "/tile-bamboo.png",      name: "Bamboos"    },
                    { img: "/tile-characters.png",  name: "Characters" },
                    { img: "/tile-circles.png",     name: "Circles"    },
                  ]},
                  { label: "Honours", tiles: [
                    { img: "/tile-red-dragon.png",  name: "Red Dragon"   },
                    { img: "/tile-green-dragon.png",name: "Green Dragon" },
                    { img: "/tile-white-dragon.png",name: "White Dragon" },
                  ]},
                  { label: "Winds", tiles: [
                    { img: "/tile-east-wind.png",  name: "East"  },
                    { img: "/tile-south-wind.png", name: "South" },
                    { img: "/tile-west-wind.png",  name: "West"  },
                    { img: "/tile-north-wind.png", name: "North" },
                  ]},
                ].map(({ label, tiles }) => (
                  <div key={label}>
                    <p className="text-[12px] font-extrabold tracking-widest uppercase text-[#D4AF6A] mb-2 text-center">{label}</p>
                    <div className={`grid gap-2 ${tiles.length === 4 ? "grid-cols-4" : "grid-cols-3"}`}>
                      {tiles.map((t) => (
                        <div key={t.name} className="bg-white border border-[#D4AF6A]/25 rounded-xl p-1.5 flex flex-col items-center shadow-sm gap-1">
                          <img src={t.img} alt={t.name} className="w-full object-cover rounded-lg" style={{ aspectRatio: "3/4" }} loading="lazy" decoding="async" />
                          <span className="text-[9px] text-[#071F1B]/50 font-semibold text-center leading-tight tracking-wide">{t.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              {/* Desktop: single 10-col row */}
              <div className="hidden md:block space-y-2">
                <div className="grid grid-cols-10 gap-2">
                  <div className="col-span-3 text-center">
                    <p className="text-[12px] font-extrabold tracking-widest uppercase text-[#D4AF6A]">Suits</p>
                  </div>
                  <div className="col-span-3 text-center">
                    <p className="text-[12px] font-extrabold tracking-widest uppercase text-[#D4AF6A]">Honours</p>
                  </div>
                  <div className="col-span-4 text-center">
                    <p className="text-[12px] font-extrabold tracking-widest uppercase text-[#D4AF6A]">Winds</p>
                  </div>
                </div>
                <div className="grid grid-cols-10 gap-2">
                  {[
                    { img: "/tile-bamboo.png",      name: "Bamboos"      },
                    { img: "/tile-characters.png",  name: "Characters"   },
                    { img: "/tile-circles.png",     name: "Circles"      },
                    { img: "/tile-red-dragon.png",  name: "Red Dragon"   },
                    { img: "/tile-green-dragon.png",name: "Green Dragon" },
                    { img: "/tile-white-dragon.png",name: "White Dragon" },
                    { img: "/tile-east-wind.png",   name: "East"         },
                    { img: "/tile-south-wind.png",  name: "South"        },
                    { img: "/tile-west-wind.png",   name: "West"         },
                    { img: "/tile-north-wind.png",  name: "North"        },
                  ].map((t) => (
                    <div key={t.name} className="bg-white border border-[#D4AF6A]/25 rounded-xl p-1.5 flex flex-col items-center shadow-sm gap-1">
                      <img src={t.img} alt={t.name} className="w-full object-cover rounded-lg" style={{ aspectRatio: "3/4" }} loading="lazy" decoding="async" />
                      <span className="text-[7px] text-[#071F1B]/50 font-semibold text-center leading-tight tracking-wide">{t.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tagline CTA */}
              <div className="mt-14 text-center">
                <Button
                  size="lg"
                  className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-5 md:h-14 md:py-0 text-base font-semibold whitespace-normal leading-snug"
                  onClick={() => navigate("/book-session")}
                >A Game of Strategy. A Tradition of Connection. A Legacy That Endures.</Button>
              </div>

            </motion.div>
          </div>
        </section>

        {/* ── BENEFITS OF LEARNING MAHJONG ── */}
        <section
          className="py-20 px-6 on-dark relative overflow-hidden"
          style={{ background: "linear-gradient(155deg, #071F1B 0%, #0E3128 55%, #071F1B 100%)" }}
        >
          <div className="absolute inset-0 pointer-events-none opacity-5 select-none">
            {["萬","筒","中","發"].map((ch, i) => (
              <span key={i} className="absolute font-serif text-[120px] font-bold text-[#D4AF6A]" style={{ top: `${i * 25}%`, left: `${(i * 27) % 90}%` }}>{ch}</span>
            ))}
          </div>
          <div className="container mx-auto max-w-5xl relative z-10">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fade}>
              <div className="text-center mb-12">
                <p className="text-[#D4AF6A] text-xs font-semibold uppercase tracking-[0.28em] mb-3">{cms['benefits']?.subtitle || 'The Benefits'}</p>
                <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#E6CFA0] leading-tight mb-5">
                  {cms['benefits']?.title || 'Benefits of Learning Mahjong'}
                </h2>
                <div className="flex items-center justify-center gap-3 text-[#D4AF6A] mb-6">
                  <span className="block h-px w-10 bg-[#D4AF6A]" />
                  <span className="text-sm leading-none">◆</span>
                  <span className="block h-px w-10 bg-[#D4AF6A]" />
                </div>
                <p className="text-[#E6CFA0]/70 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                  {cms['benefits']?.desc1 || 'More Than a Game. A Better Mind, Stronger Connections, and a Healthier Life.'}
                </p>
                <p className="text-[#E6CFA0]/60 text-sm max-w-3xl mx-auto leading-relaxed mt-4">
                  {cms['benefits']?.desc2 || 'Mahjong is more than just a game — it is a lifelong activity that combines strategic thinking, social interaction, learning, and mental stimulation. For generations, people around the world have enjoyed Mahjong not only for its entertainment value but also for its many cognitive, emotional, and social benefits.'}
                </p>
              </div>

              {/* Audience Benefits */}
              <div className="grid sm:grid-cols-3 gap-5 mb-10">
                {AUDIENCE_BENEFITS.map(({ title, desc }) => (
                  <motion.div
                    key={title}
                    initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }} variants={fade}
                    className="rounded-2xl p-6 border border-[#D4AF6A]/25"
                    style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                  >
                    <h3 className="font-serif text-base font-bold text-[#E6CFA0] mb-3">{title}</h3>
                    <p className="text-[#E6CFA0]/65 text-sm leading-relaxed">{desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* General Benefits */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
                {GENERAL_BENEFITS.map(({ icon: Icon, title, desc }) => (
                  <motion.div
                    key={title}
                    initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }} variants={fade}
                    className="rounded-2xl p-6 border border-[#D4AF6A]/25 flex flex-col gap-3"
                    style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                  >
                    <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "rgba(212,175,106,0.15)" }}>
                      <Icon className="w-5 h-5 text-[#D4AF6A]" />
                    </div>
                    <h3 className="font-serif text-base font-bold text-[#E6CFA0]">{title}</h3>
                    <p className="text-[#E6CFA0]/65 text-sm leading-relaxed">{desc}</p>
                  </motion.div>
                ))}
              </div>

              <div className="text-center">
                <Button
                  size="lg"
                  className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold"
                  onClick={() => navigate("/book-session")}
                >Learn. Connect. Grow.</Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── CLOSING ── */}
        <section className="py-24 px-6" style={{ backgroundColor: "#F8F5EF" }}>
          <div className="container mx-auto max-w-3xl text-center">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fade}>
              <div className="flex items-center justify-center gap-3 text-[#D4AF6A] mb-10">
                <span className="block h-px w-10 bg-[#D4AF6A]" />
                <span className="text-sm leading-none">◆</span>
                <span className="block h-px w-10 bg-[#D4AF6A]" />
              </div>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#071F1B] leading-tight mb-6">
                Sharpen Your Mind. Strengthen Your Connections. Enrich Your Life.
              </h2>
              <p className="text-[#071F1B]/65 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                Whether you play for fun, friendship, family bonding, mental stimulation, personal development, or lifelong learning, Mahjong offers benefits that extend well beyond the game itself.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section
          className="py-24 px-6 relative overflow-hidden on-dark"
          style={{ background: "linear-gradient(135deg, #071F1B 0%, #0E3128 50%, #071F1B 100%)" }}
        >
          <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
            {["萬","筒","中","發"].map((ch, i) => (
              <span key={i} className="absolute font-serif text-[120px] font-bold text-[#D4AF6A]" style={{ top: `${i * 25}%`, left: `${(i * 27) % 90}%` }}>{ch}</span>
            ))}
          </div>
          <motion.div
            initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fade}
            className="relative container mx-auto max-w-3xl text-center"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#E6CFA0] mb-5 leading-tight">
              Ready to Sit Down at the Table?
            </h2>
            <p className="text-[#E6CFA0]/70 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Choose your level, pick a date, and book your first session. The tiles are waiting.
            </p>
            <div className="flex justify-center">
              <Button
                size="lg"
                className="bg-[#891A1A] text-white hover:bg-[#6E1515] w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold"
                onClick={() => navigate("/book-session")}
              >
                Book a Session
              </Button>
            </div>
          </motion.div>
        </section>

      </main>
      <SiteFooter />
    </div>
  );
}
