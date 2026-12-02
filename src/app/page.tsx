"use client";
import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { getImageUrl } from "@/lib/utils";
import { 
  BookOpen, 
  Users, 
  Compass, 
  HeartHandshake, 
  X,
  Facebook,
  Instagram,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Heart,
  Trophy,
  PartyPopper,
  Star,
  Route,
  GraduationCap,
  Gamepad2,
  Shuffle,
  Check,
  Sparkles,
  Clock,
  Target,
  ArrowRight,
  Zap,
  FileText,
  Layers,
  Crown,
  MessageSquare,
  TrendingUp,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";


import { useCms } from "@/hooks/use-cms";

export default function Home() {
  const router = useRouter();
  const navigate = (path) => router.push(path);
  const { data: cms } = useCms('home');

  const DIFFERENCE_CARDS = [
    { num: 1,  title: cms['diff_1_title'] || "Well-Trained & Well-Prepared",     desc: cms['diff_1_desc'] || "They have a clear understanding of the games they have learned, including the rules, concepts, strategies, and gameplay instructions.", img: cms['diff_1_img'] || "/diff-1-well-trained.jpg",   icon: BookOpen      },
    { num: 2,  title: cms['diff_2_title'] || "Strong Etiquette & Table Manners",  desc: cms['diff_2_desc'] || "They understand proper Mahjong etiquette, table conduct, sportsmanship, and respectful gameplay, contributing to a positive experience for everyone.", img: cms['diff_2_img'] || "/diff-2-etiquette.jpg",      icon: Users         },
    { num: 3,  title: cms['diff_3_title'] || "Strong Knowledge of the Rules",     desc: cms['diff_3_desc'] || "They understand the game mechanics and play confidently without uncertainty or confusion.", img: cms['diff_3_img'] || "/diff-3-rules.jpg",          icon: FileText      },
    { num: 4,  title: cms['diff_4_title'] || "Deep Understanding of Tiles",       desc: cms['diff_4_desc'] || "They know the value, purpose, and strategic use of different tiles and how they contribute to winning hands.", img: cms['diff_4_img'] || "/diff-4-tiles.jpg",          icon: Layers        },
    { num: 5,  title: cms['diff_5_title'] || "Joker Strategy Experts",            desc: cms['diff_5_desc'] || "They understand joker rules, joker exchanges, joker optimisation, and how to maximise the value of jokers across different games.", img: cms['diff_5_img'] || "/diff-5-joker.jpg",          icon: Crown         },
    { num: 6,  title: cms['diff_6_title'] || "Strategic Thinkers",                desc: cms['diff_6_desc'] || "They think ahead, evaluate options, manage risks, and make informed decisions during gameplay.", img: cms['diff_6_img'] || "/diff-6-strategic.jpg",      icon: Target        },
    { num: 7,  title: cms['diff_7_title'] || "Familiar with Multiple Variants",   desc: cms['diff_7_desc'] || "They are exposed to different Mahjong games and formats, making them adaptable and versatile players.", img: cms['diff_7_img'] || "/diff-7-variants.jpg",       icon: Shuffle       },
    { num: 8,  title: cms['diff_8_title'] || "Answers, Not Questions",            desc: cms['diff_8_desc'] || "Having completed structured training and FAQs, they spend less time asking basic questions and more time focusing on gameplay and strategy.", img: cms['diff_8_img'] || "/diff-8-answers.jpg",        icon: MessageSquare },
    { num: 9,  title: cms['diff_9_title'] || "Smooth & Efficient Gameplay",       desc: cms['diff_9_desc'] || "They understand game flow, avoid unnecessary delays, and help maintain an enjoyable pace of play.", img: cms['diff_9_img'] || "/diff-9-smooth.jpg",         icon: Zap           },
    { num: 10, title: cms['diff_10_title'] || "Confidence Through Practice",       desc: cms['diff_10_desc'] || "Through guided games and practical play, they build confidence, speed, consistency, and real-game experience.", img: cms['diff_10_img'] || "/diff-10-confidence.jpg",    icon: TrendingUp    },
  ] as const;

  useEffect(() => {
    // Handle initial hash
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const el = document.getElementById(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
      }
    }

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
  const [selectedLevel, setSelectedLevel] = useState<any>(null);

  const levels = [
    {
      id: "foundation",
      tag: "Learn",
      tagBg: "bg-secondary/10 text-secondary",
      name: "Level 1 – Foundation",
      tagline: "Start your Mahjong journey with confidence.",
      shortDesc: "Learn the essentials — tiles, suits, rules, and etiquette.",
      intro: "Foundation is designed to give new players a strong understanding of Mahjong in a friendly, supportive, and easy-to-follow environment. Whether you're completely new to the game or have watched others play and never felt confident enough to join in, this course provides the essential knowledge and skills needed to get started.",
      whatYoullLearn: [
        "Introduction to the Mahjong tiles",
        "Understanding the three suits: Characters, Bamboo, and Circles",
        "Honour tiles: Winds and Dragons",
        "Basic Mahjong terminology",
        "How a Mahjong game is played from start to finish",
        "Forming pungs, pairs, and simple winning hands",
        "Drawing, discarding, and calling tiles",
        "Mahjong etiquette and table manners",
        "Basic scoring concepts & playing your first complete game",
      ],
      whoIsItFor: [
        "Complete beginners with no Mahjong experience",
        "Players who have learned casually but need a stronger foundation",
        "Friends and family members wanting to learn together",
        "Returning players who would like a refresher on the fundamentals",
      ],
      outcome: "By the end of this course, you'll understand the fundamentals of Mahjong, feel comfortable at the table, and be ready to progress to more strategic levels of play.",
      closingLine: "Master Mahjong One Tile at a Time.",
    },
    {
      id: "joker-strategy",
      tag: "Think",
      tagBg: "bg-primary/10 text-primary",
      name: "Level 2 – Joker Strategy",
      tagline: "Turn Jokers into winning opportunities.",
      shortDesc: "Master Joker play, exchanges, and advanced Joker strategies.",
      intro: "Learn how to use Jokers effectively to strengthen your hand, increase your flexibility, and improve your chances of winning. This intermediate-level course focuses on the strategy behind Joker play, helping you move beyond the basics and make smarter decisions at the table.",
      whatYoullLearn: [
        "How Jokers can help complete winning hands",
        "Effective Joker management and timing",
        "Joker exchange and retrieval strategies",
        "Reading the table and identifying Joker opportunities",
        "Understanding different Joker rules and variations",
        "Building stronger hands through strategic Joker play",
      ],
      whoIsItFor: null,
      outcome: "Ideal for players who understand the fundamentals and want to take their Mahjong skills to the next level.",
      closingLine: null,
    },
    {
      id: "advanced-hand-building",
      tag: "Construct",
      tagBg: "bg-amber-100 text-amber-700",
      name: "Level 3 – Advanced Hand Building",
      tagline: "Expand your game with chows, mixed chows, and kongs.",
      shortDesc: "Master chows, kongs, and complex hand construction.",
      intro: "Having mastered the fundamentals and Joker strategy, it's time to explore more sophisticated ways of building winning hands. This level focuses on developing the skills needed to play with chows, mixed chows, and kongs, introducing new layers of planning, flexibility, and strategic thinking.",
      whatYoullLearn: [
        "How to build and complete chow-based hands",
        "Understanding and creating mixed chow combinations",
        "Kong rules, scoring, and strategic use",
        "Advanced hand planning and tile efficiency",
        "Adapting your strategy as the game develops",
        "Recognising opportunities for higher-value hands",
      ],
      whoIsItFor: null,
      outcome: "Designed for players who are ready to move beyond basic hand construction and develop a more versatile, strategic approach to Mahjong.",
      closingLine: "Think ahead. Build smarter. Play stronger.",
    },
    {
      id: "partnership-play",
      tag: "Collaborate",
      tagBg: "bg-blue-100 text-blue-700",
      name: "Level 4 – Partnership Play",
      tagline: "Learn to win together.",
      shortDesc: "Learn to think, play, and win as a team.",
      intro: "Partnership Mahjong introduces a completely new dimension to the game, where success depends not only on your own strategy but also on your ability to work effectively with a teammate. In this level, you'll learn how to communicate through your play, support your partner's strengths, and make decisions that benefit the team as a whole.",
      whatYoullLearn: [
        "The rules and dynamics of partnership Mahjong",
        "Team-based strategy and decision-making",
        "Supporting your partner through smart tile play",
        "Reading the table from a partnership perspective",
        "Coordinating offensive and defensive play",
        "Maximising your team's chances of success",
      ],
      whoIsItFor: null,
      outcome: "Ideal for players who want to experience a more social, strategic, and collaborative side of Mahjong.",
      closingLine: "Play together. Think together. Win together.",
    },
    {
      id: "concealed-hand-mastery",
      tag: "Achieve",
      tagBg: "bg-purple-100 text-purple-700",
      name: "Level 5 – Concealed Hand Mastery",
      tagline: "Master the art of winning without revealing your strategy.",
      shortDesc: "Master the highest level of planning and strategic play.",
      intro: "Concealed hands represent one of the most challenging and rewarding aspects of Mahjong. Unlike exposed hands, concealed hands require players to keep their tiles hidden while carefully building towards a winning combination. Success depends on patience, planning, observation, and the ability to adapt as the game unfolds.",
      whatYoullLearn: [
        "How to build and complete concealed hands",
        "Advanced planning and hand development",
        "Tile efficiency and strategic decision-making",
        "Reading the table while protecting your intentions",
        "Risk management and timing",
        "Maximising the rewards of concealed hand play",
      ],
      whoIsItFor: null,
      outcome: "The final stage of the Mahjong Success journey, designed for players who want to challenge themselves with higher-level strategy and a more sophisticated approach to the game.",
      closingLine: "Think deeper. Plan further. Win smarter.",
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {/* 1. HEADER */}
      <SiteHeader />
      <main className="pt-16">
        {/* 2. HERO SECTION */}
        <section id="hero" data-cms-section="hero" className="relative overflow-hidden">
          {/* Banner background */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${getImageUrl(cms['hero']?.bg || "/hero-banner.jpg")})` }}
          />
          {/* Readability overlay — #04130E */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#04130E] via-[#04130E]/85 to-[#04130E]/30 md:to-[#04130E]/10" />

          <div className="relative z-10 container mx-auto max-w-7xl w-full px-6 py-24 md:py-32 lg:py-40">
            <div className="max-w-2xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4 whitespace-nowrap text-[#E6CFA0]">
                {cms['hero']?.title || 'MAHJONG SUCCESS'}
              </h1>
              <p className="text-xl md:text-2xl font-serif italic text-[#D4AF6A] mb-9">
                {cms['hero']?.subtitle || 'A structured pathway to learning, playing, and succeeding at the board game Mahjong'}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="group bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-8 py-4 md:h-14 md:py-0 text-base font-semibold"
                  data-testid="button-get-started"
                  onClick={() => navigate("/book-session")}
                >
                  {cms['hero']?.button || 'Get Started'}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. THE JOURNEY */}
        <section id="journey" data-cms-section="journey" className="py-24 px-6" style={{ backgroundColor: "#F8F5EF" }}>
          <div className="container mx-auto max-w-4xl text-center">
            <p className="text-[#D4AF6A] text-[14px] font-bold uppercase tracking-[0.25em] mb-4">{cms['journey']?.subtitle || 'The Journey'}</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#071F1B] mb-4 leading-tight">
              {cms['journey']?.title || 'A structured pathway to learning, playing, and succeeding at Mahjong.'}
            </h2>
            <span className="block h-px w-12 bg-[#D4AF6A] mx-auto mb-8" />
            <div className="text-[#071F1B]/70 text-lg leading-relaxed mb-6 max-w-3xl mx-auto space-y-4">
              <p>{cms['journey']?.desc1 || "From beginner foundations to advanced gameplay, Mahjong Success combines expert instruction, guided games, practical experience, and a vibrant community to help players of all ages build confidence, develop strategy, and enjoy the game."}</p>
              <p>{cms['journey']?.desc2 || "Whether you're learning individually, with friends, or as a family, your journey to Mahjong success starts here."}</p>
            </div>
            <Button
              size="lg"
              className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-3 text-base font-semibold whitespace-normal leading-snug mx-auto block mt-8"
              onClick={() => navigate("/book-session")}
              data-testid="button-journey-cta"
            >
              {cms['journey']?.button || 'Learn. Play. Strategize. Speed. Succeed.'}
            </Button>
          </div>
        </section>

        {/* 4. MAHJONG VARIANTS */}
        <section id="variants" data-cms-section="variants" className="py-24 px-6 on-dark">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <p className="text-[#D4AF6A] text-[14px] font-bold uppercase tracking-[0.25em] mb-3">{cms['variants']?.subtitle || 'Mahjong Variants'}</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-5">{cms['variants']?.title || 'Discover Different Paths to Success'}</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-3">
                {cms['variants']?.desc1 || 'Mahjong is played in many different ways around the world, with each variant offering its own unique rules, strategies, challenges, and opportunities for success.'}
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {cms['variants']?.desc2 || 'At Mahjong Success, we introduce players to a variety of Mahjong formats, helping them understand the differences between each style while developing the skills and confidence to succeed in any game.'}
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(cms['variants']?.items || [
                {
                  id:    "goulash",
                  name:  "International Goulash",
                  badge: "Most Popular",
                  image: "/game-goulash.jpg",
                  tile:  "/tile-1.png",
                  desc:  "Learn through a structured six-level journey covering foundations, Joker strategy, advanced hand building, partnership play, concealed hands, and scoring mastery.",
                  path:  "/goulash",
                },
                {
                  id:    "american",
                  name:  "American Mahjong",
                  badge: null,
                  image: "/game-american.jpg",
                  tile:  "/tile-2.png",
                  desc:  "Master Charleston passing, Joker strategy, card-based gameplay, and winning hand development.",
                  path:  "/american-mahjong",
                },
                {
                  id:    "nml",
                  name:  "Western Mahjong",
                  badge: null,
                  image: "/game-nml.jpg",
                  tile:  "/tile-3.png",
                  desc:  "Play the official National Mahjong League card with its annually updated hands, strategic flexibility, and competitive standards.",
                  path:  "/atf-mahjong",
                },
                {
                  id:    "taiwan",
                  name:  "Taiwanese Mahjong",
                  badge: null,
                  image: "/game-taiwan.jpg",
                  tile:  "/tile-4.png",
                  desc:  "Learn traditional Taiwanese Mahjong with sixteen-tile hands, strategic hand building, scoring, and advanced gameplay techniques.",
                  path:  "/taiwan-mahjong",
                },
              ]).map((gameItem: any) => {
                const g = {
                  id: gameItem.id || gameItem.Id,
                  name: gameItem.name || gameItem.Name,
                  badge: gameItem.badge || gameItem.Badge,
                  image: gameItem.image || gameItem.Image || gameItem.img || gameItem.Img,
                  tile: gameItem.tile || gameItem.Tile,
                  desc: gameItem.desc || gameItem.Desc,
                  path: gameItem.path || gameItem.Path,
                };
                return (
                <div
                  key={g.id}
                  className="group relative flex flex-col rounded-3xl overflow-hidden bg-white/[0.04] border border-[#D4AF6A]/20 transition-all duration-300 hover:border-[#D4AF6A]/55 hover:shadow-2xl hover:shadow-black/30"
                >
                  {/* Photo header */}
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={getImageUrl(g.image)}
                      alt={g.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#071F1B]/10 via-transparent to-[#071F1B]" />
                    {g.badge && (
                      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-primary text-white shadow-lg">
                        <Star className="w-3 h-3 fill-current" />
                        {g.badge}
                      </span>
                    )}
                  </div>

                  {/* Overlapping tile emblem */}
                  <div className="relative flex justify-center -mt-9">
                    <div className="w-[68px] h-[68px] rounded-full bg-[#F8F5EF] border-2 border-[#D4AF6A] flex items-center justify-center shadow-xl overflow-hidden">
                      <img src={getImageUrl(g.tile)} alt="" loading="lazy" decoding="async" className="w-11 h-11 object-contain" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-1 px-6 pt-3 pb-7 text-center">
                    <h3 className="font-serif text-xl font-bold text-[#E6CFA0] mb-3">{g.name}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-6">
                      {g.desc}
                    </p>
                    <Button
                      className="rounded-2xl bg-[#891A1A] hover:bg-[#6E1515] text-white text-sm w-full font-semibold py-3"
                      onClick={() => navigate(g.path)}
                      data-testid={`button-explore-${g.id}`}
                    >
                      Explore Levels
                    </Button>
                  </div>
                </div>
              )})}
            </div>
          </div>
        </section>

        {/* 5. WHY MAHJONG SUCCESS */}
        <section id="why" data-cms-section="why" className="py-24 px-6" style={{ backgroundColor: "#F8F5EF" }}>
          <div className="container mx-auto max-w-6xl">
            {/* Section title + gold ornament */}
            <div className="text-center mb-14">
              <p className="text-[#D4AF6A] text-[14px] font-bold uppercase tracking-[0.25em] mb-3">{cms['why']?.subtitle || 'Why Mahjong Success?'}</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#071F1B] mb-4">{cms['why']?.title || 'Building Better Players, One Tile at a Time'}</h2>
              <div className="flex items-center justify-center gap-2 text-[#D4AF6A]">
                <span className="block h-px w-8 bg-[#D4AF6A]" />
                <span className="text-base leading-none">◆</span>
                <span className="block h-px w-8 bg-[#D4AF6A]" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { image: "/why-structured-path.jpg",    title: "A Structured Path to Success",            desc: "Follow a progressive learning journey designed to help you build confidence, skills, and understanding one level at a time.",          anchor: "structured-path" },
                { image: "/why-guided-instruction.jpg", title: "Learn Through Guided Instruction",         desc: "Learn from experienced trainers through structured lessons covering multiple Mahjong variants, strategies, and gameplay techniques.",  anchor: "guided-instruction" },
                { image: "/why-guided-play.jpg",        title: "Guided Play & Guided Games",               desc: "Reinforce your learning through coached gameplay sessions where trainers help you apply concepts, improve strategy, and build confidence at the table.", anchor: "guided-play" },
                { image: "/why-convenience.jpg",        title: "Learn at Your Convenience",                desc: "Enjoy flexible learning with travelling instructors who can conduct lessons at your home, office, community space, or preferred venue.", anchor: "convenience" },
                { image: "/why-variety.jpg",            title: "Experience a Variety of Mahjong Games",    desc: "Explore multiple Mahjong formats and game variations that develop adaptability, strategic thinking, and a deeper understanding of the game.", anchor: "variety" },
                { image: "/why-community.jpg",          title: "Join the Mahjong Success Community",       desc: "Become part of a friendly and supportive community that meets regularly to learn, play, network, and grow together.",                anchor: "community" },
                { image: "/why-events.jpg",             title: "Exclusive Events, Socials & Tournaments",  desc: "Participate in Mahjong socials, tournaments, meetups, matches, and community events designed to enhance your playing experience.",   anchor: "events" },
                { image: "/why-mind.jpg",               title: "Strengthen Your Mind & Enrich Your Life",  desc: "Mahjong helps improve memory, concentration, strategic thinking, decision-making, and social connection while supporting lifelong mental engagement.", anchor: "mind" },
              ].map(({ image, title, desc, anchor }) => (
                <div
                  key={title}
                  onClick={() => navigate(`/why-mahjong-success#${anchor}`)}
                  className="group relative aspect-[4/5] rounded-2xl overflow-hidden text-left shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[#D4AF6A]/30 cursor-pointer"
                >
                  {/* Background image */}
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-110"
                  />
                  {/* Brand emerald gradient overlay (resting) */}
                  <div
                    className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(1,53,46,0.92) 0%, rgba(2,68,58,0.70) 45%, rgba(2,68,58,0.30) 100%)",
                    }}
                  />
                  {/* Brand emerald gradient overlay (hover, deeper) */}
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(1,53,46,0.97) 0%, rgba(1,53,46,0.85) 55%, rgba(2,68,58,0.55) 100%)",
                    }}
                  />
                  {/* Content */}
                  <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col">
                    {/* Description — hidden, revealed above title on hover with fade-up */}
                    <p className="text-sm text-white/90 leading-relaxed max-h-0 opacity-0 translate-y-3 overflow-hidden transition-all duration-300 ease-out group-hover:max-h-44 group-hover:opacity-100 group-hover:translate-y-0 group-hover:mb-3">
                      {desc}
                    </p>
                    {/* Gold accent rule */}
                    <span className="block h-px w-8 bg-[#D4A95A] mb-3" />
                    <h3 className="font-serif text-base font-bold text-white leading-snug">{title}</h3>
                  </div>
                </div>
              ))}
            </div>
            {/* Closing line */}
            <div className="text-center mt-16 max-w-3xl mx-auto">
              <p className="text-[#071F1B]/65 text-lg leading-relaxed mb-3">
                {cms['why']?.closing1 || 'Whether you want to learn, improve, compete, connect, or simply enjoy the game, Mahjong Success provides the pathway, support, and opportunities to help you succeed.'}
              </p>
              <p className="font-serif italic text-[#D4AF6A] text-lg mb-8">{cms['why']?.closing2 || 'Master Mahjong One Tile at a Time.'}</p>
              <Button
                size="lg"
                className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-3 text-base font-semibold whitespace-normal leading-snug"
                onClick={() => navigate("/book-session")}
                data-testid="button-why-cta"
              >
                {cms['why']?.button || 'Your Journey. Your Community. Your Success.'}
              </Button>
            </div>
          </div>
        </section>

        {/* 5. WHO IS IT FOR */}
        <section id="who" data-cms-section="who" className="py-24 px-6 on-dark">
          <div className="container mx-auto max-w-6xl">

            {/* Centred header */}
            <div className="text-center mb-14 max-w-3xl mx-auto">
              <p className="text-[#D4AF6A] text-[14px] font-bold uppercase tracking-[0.25em] mb-4">{cms['who']?.subtitle || 'Who Is It For?'}</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#E6CFA0] mb-4 leading-tight">{cms['who']?.title || 'A Seat for Everyone.'}</h2>
              <p className="font-serif italic text-[#D4AF6A] text-lg mb-5">{cms['who']?.italic || 'For Every Player. At Every Level.'}</p>
              <span className="block h-px w-10 bg-[#D4AF6A] mx-auto mb-6" />
              <p className="text-[#E6CFA0]/65 text-lg leading-relaxed">
                {cms['who']?.desc || "Whether you're discovering Mahjong for the first time or looking to deepen your skills, Mahjong Success welcomes players from all backgrounds, age groups, and experience levels."}
              </p>
            </div>

            {/* Two-column: image + icon list */}
            <div className="grid md:grid-cols-2 gap-12 items-start mb-14">
              {/* Left: image */}
              <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3] w-full border border-[#D4AF6A]/20">
                <img src={getImageUrl(cms['who']?.img || "/seat-everyone.jpg")} alt="Players of all ages enjoying Mahjong together" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>

              {/* Right: icon list */}
              <div>
                <p className="text-[#D4AF6A] text-[14px] font-bold uppercase tracking-[0.25em] mb-6">Who It's For</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3.5 mb-8">
                  {[
                    "Complete beginners",
                    "Casual players",
                    "Experienced Mahjong enthusiasts",
                    "Social players",
                    "Students (10+) and Teens",
                    "Young adults and working professionals",
                    "Seniors and lifelong learners",
                    "Families and friends",
                    "Community groups",
                    "Social clubs and associations",
                    "Schools & Educational Institutions",
                    "Universities and Colleges",
                    "Corporate teams",
                    "Event organisers",
                    "Anyone seeking a unique social, learning, or team-building experience",
                  ].map((who) => (
                    <li key={who} className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full bg-[#D4AF6A]/20 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 text-[#D4AF6A]" strokeWidth={2.5} />
                      </span>
                      <span className="text-[#E6CFA0]/80 text-sm leading-snug">{who}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <Button
                size="lg"
                className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-3 text-base font-semibold whitespace-normal leading-snug"
                onClick={() => navigate("/book-session")}
                data-testid="button-who-cta"
              >{cms['who']?.button || 'Your Seat. Your Game. Your Mahjong Success.'}</Button>
            </div>

          </div>
        </section>

        {/* WHAT YOU RECEIVE */}
        <section id="receive" data-cms-section="receive" className="py-24 px-6" style={{ backgroundColor: "#F8F5EF" }}>
          <div className="container mx-auto max-w-3xl text-center mb-12">
            <p className="text-[#D4AF6A] text-[14px] font-bold uppercase tracking-[0.25em] mb-3">{cms['receive']?.subtitle || 'The Mahjong Success Experience'}</p>
            <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-4">
              <span className="block h-px w-8 bg-[#D4AF6A]" />
              <span className="text-base leading-none">◆</span>
              <span className="block h-px w-8 bg-[#D4AF6A]" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#071F1B] mb-5 leading-tight">{cms['receive']?.title || 'What You Receive at Each Training Level'}</h2>
            <p className="text-[#071F1B]/60 text-base leading-relaxed max-w-xl mx-auto">
              {cms['receive']?.desc || 'Every Mahjong Success training level is designed to provide a structured, engaging, and practical learning experience that combines instruction, strategy, and gameplay.'}
            </p>
          </div>

          <div className="container mx-auto max-w-4xl">
            {/* Banner image 1 */}
            <div className="rounded-2xl overflow-hidden mb-10 shadow-md" style={{ height: "260px" }}>
              <img src={getImageUrl(cms['receive']?.img1 || "/receive-banner-1.jpg")} alt="Mahjong learning materials" loading="lazy" decoding="async" className="w-full h-full object-cover" />
            </div>

            {/* Cards row 1 — items 1–3 */}
            <div className="grid sm:grid-cols-3 gap-6 mb-10">
              {[
                { icon: BookOpen,    title: "Comprehensive Training & Instruction",          desc: "Learn through a detailed trainer-led presentation that covers the concepts, rules, strategies, techniques, and gameplay principles relevant to that level." },
                { icon: HelpCircle, title: "Frequently Asked Questions & Expert Guidance",   desc: "Gain clarity through detailed explanations and answers to commonly asked questions, helping you better understand the game and avoid common mistakes." },
                { icon: Layers,     title: "Understand the Tiles & Their Uses",              desc: "Learn about the tiles used at each level, their significance, how they interact within different hands, and how to maximise their value during gameplay." },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4 shrink-0" style={{ background: "rgba(212,175,106,0.12)", border: "1.5px solid rgba(212,175,106,0.35)" }}>
                    <Icon className="w-6 h-6 text-[#D4AF6A]" strokeWidth={1.5} />
                  </div>
                  <span className="block w-8 h-px bg-[#D4AF6A] mb-4" />
                  <h3 className="font-serif text-base font-bold text-[#071F1B] mb-3 leading-snug">{title}</h3>
                  <p className="text-[#071F1B]/60 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            {/* Banner image 2 */}
            <div className="rounded-2xl overflow-hidden mb-10 shadow-md" style={{ height: "260px" }}>
              <img src={getImageUrl(cms['receive']?.img2 || "/receive-banner-2.jpg")} alt="Mahjong gameplay in session" loading="lazy" decoding="async" className="w-full h-full object-cover" />
            </div>

            {/* Cards row 2 — items 4–6 */}
            <div className="grid sm:grid-cols-3 gap-6 mb-14">
              {[
                { icon: Target,       title: "Learn New Concepts & Strategies",        desc: "Master the key concepts, hand-building techniques, strategic approaches, and decision-making skills introduced at that level." },
                { icon: GraduationCap, title: "Guided Learning Games",                 desc: "Play carefully selected Mahjong games designed to reinforce the concepts taught during training. Each game includes detailed explanations, practical examples, and strategic insights to accelerate learning." },
                { icon: Users,        title: "Apply Learning Through Practical Play",  desc: "Put theory into practice by applying newly learned concepts, tile knowledge, and strategies during gameplay, helping you build experience and confidence." },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4 shrink-0" style={{ background: "rgba(212,175,106,0.12)", border: "1.5px solid rgba(212,175,106,0.35)" }}>
                    <Icon className="w-6 h-6 text-[#D4AF6A]" strokeWidth={1.5} />
                  </div>
                  <span className="block w-8 h-px bg-[#D4AF6A] mb-4" />
                  <h3 className="font-serif text-base font-bold text-[#071F1B] mb-3 leading-snug">{title}</h3>
                  <p className="text-[#071F1B]/60 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Button
                size="lg"
                className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-3 text-base font-semibold whitespace-normal leading-snug"
                onClick={() => navigate("/book-session")}
                data-testid="button-receive-cta"
              >
                {cms['receive']?.button || 'Learn. Play. Apply. Succeed.'}
              </Button>
            </div>
          </div>
        </section>

        {/* FAST TRACK BUNDLES */}
        <section id="bundles" data-cms-section="bundles" className="py-24 px-6 on-dark" style={{ background: "linear-gradient(135deg, #071F1B 0%, #0E3128 50%, #071F1B 100%)" }}>
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-14">
              <p className="text-[#D4AF6A] text-sm font-semibold uppercase tracking-[0.25em] mb-3">{cms['bundles']?.subtitle || 'Accelerate Your Progress'}</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#E6CFA0] mb-4 leading-tight">{cms['bundles']?.title || 'Mahjong Success Fast Track Bundles'}</h2>
              <div className="flex items-center justify-center gap-2 text-[#D4AF6A]">
                <span className="block h-px w-8 bg-[#D4AF6A]" />
                <span className="text-base leading-none">◆</span>
                <span className="block h-px w-8 bg-[#D4AF6A]" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-14">
              {/* Bundle 1 — Launchpad */}
              <div
                className="rounded-3xl p-8 flex flex-col"
                style={{
                  background: "rgba(8,36,28,0.60)",
                  backdropFilter: "blur(14px)",
                  border: "1px solid rgba(212,175,106,0.28)",
                  boxShadow: "0 4px 32px rgba(0,0,0,0.35)",
                }}
              >
                <div className="text-4xl mb-4">🚀</div>
                <p className="text-[#D4AF6A] text-[14px] font-bold uppercase tracking-[0.22em] mb-1">Beginners to Players</p>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#E6CFA0] mb-2 leading-tight">Mahjong Success Launchpad</h3>
                <span className="block h-px w-10 bg-[#D4AF6A] mb-5" />
                <p className="text-[#E6CFA0]/55 text-sm font-semibold uppercase tracking-widest mb-4">The quickest path from beginner to player.</p>
                <p className="text-[#E6CFA0]/70 text-base leading-relaxed mb-4 flex-1">
                  Designed for new and developing players, the Launchpad Bundle combines the essential foundations, strategies, and hand-building skills needed to play confidently and successfully. Build a strong understanding of the game while developing the knowledge, confidence, and strategic thinking required to progress to the next level.
                </p>
                <Button
                  size="lg"
                  className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-8 h-12 text-base font-semibold mt-auto"
                  onClick={() => { window.location.href = "/fast-track-bundles#launchpad"; }}
                  data-testid="button-launchpad-cta"
                >
                  Learn. Think. Construct.
                </Button>
              </div>

              {/* Bundle 2 — Masterclass */}
              <div
                className="rounded-3xl p-8 flex flex-col"
                style={{
                  background: "rgba(8,36,28,0.60)",
                  backdropFilter: "blur(14px)",
                  border: "1px solid rgba(212,175,106,0.28)",
                  boxShadow: "0 4px 32px rgba(0,0,0,0.35)",
                }}
              >
                <div className="text-4xl mb-4">🀄</div>
                <p className="text-[#D4AF6A] text-[14px] font-bold uppercase tracking-[0.22em] mb-1">Advanced Hand Building</p>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#E6CFA0] mb-2 leading-tight">Mahjong Success Masterclass</h3>
                <span className="block h-px w-10 bg-[#D4AF6A] mb-5" />
                <p className="text-[#E6CFA0]/55 text-sm font-semibold uppercase tracking-widest mb-4">Take your Mahjong skills beyond the basics.</p>
                <p className="text-[#E6CFA0]/70 text-base leading-relaxed mb-4 flex-1">
                  Learn the art of building stronger, smarter, and more strategic hands. The Hand Mastery Series helps players develop advanced hand-building techniques, improve decision-making, and gain the confidence needed to recognise and pursue a wider range of winning opportunities.
                </p>
                <p className="text-[#E6CFA0]/70 text-base leading-relaxed mb-4">
                  Perfect for players looking to elevate their game and become more versatile at the Mahjong table.
                </p>
                <Button
                  size="lg"
                  className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-8 h-12 text-base font-semibold mt-auto"
                  onClick={() => { window.location.href = "/fast-track-bundles#masterclass"; }}
                  data-testid="button-masterclass-cta"
                >
                  Construct. Strategize. Succeed.
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* PREMIUM MAHJONG EXPERIENCES */}
        <section id="premium" data-cms-section="premium" className="py-11 px-6 relative"
          style={{
            backgroundImage: `url('${getImageUrl(cms['premium']?.bg || "/premium-floral-bg.jpg")}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "local",
          }}
        >
          {/* Dark overlay */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(135deg, rgba(7,31,27,0.88) 0%, rgba(14,49,40,0.82) 100%)" }} />

          <div className="container mx-auto max-w-6xl relative z-10">
            {/* Single gold-bordered card */}
            <div
              className="rounded-3xl p-6 md:p-8 transition-shadow duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.55),0_0_30px_rgba(212,175,106,0.18)]"
              style={{
                border: "2px solid #D4AF6A",
                background: "rgba(7,31,27,0.72)",
                backdropFilter: "blur(16px)",
                boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
              }}
            >
              {/* Header */}
              <div className="text-center mb-4">
                <p className="text-[#D4AF6A] text-[14px] font-bold uppercase tracking-[0.25em] mb-2">{cms['premium']?.subtitle || 'Premium Mahjong Experiences'}</p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#E6CFA0] mb-3 leading-tight">{cms['premium']?.title || 'Your Venue. Your Schedule. Your Mahjong Success.'}</h2>
                <div className="flex items-center justify-center gap-2 text-[#D4AF6A]">
                  <span className="block h-px w-8 bg-[#D4AF6A]" />
                  <span className="text-base leading-none">◆</span>
                  <span className="block h-px w-8 bg-[#D4AF6A]" />
                </div>
              </div>

              {/* Body text */}
              <div className="max-w-3xl mx-auto text-center mb-4">
                <p className="text-[#E6CFA0]/70 text-base leading-relaxed mb-4">
                  At Mahjong Success, we understand that not everyone can learn or play according to a fixed schedule or location. That's why we offer flexible premium options that bring Mahjong directly to you.
                </p>
                <p className="text-[#E6CFA0]/70 text-base leading-relaxed mb-4">
                  Whether you prefer a tutor at your home, office, or community venue, or would like to arrange a private training or guided play session at a time that suits your group, our Premium Mahjong Experiences are designed around your convenience.
                </p>
                <p className="text-[#E6CFA0]/70 text-base leading-relaxed mb-4">
                  Ideal for families, friends, community groups, corporate teams, and private gatherings, these customised experiences provide the flexibility to learn, practise, and enjoy Mahjong in a setting that works best for you.
                </p>
                <p className="text-[#D4AF6A]/70 text-[14px] font-bold uppercase tracking-widest">
                  A minimum group size of four players is required for all Premium Mahjong Experience options.
                </p>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-4 mb-5">
                <span className="flex-1 h-px bg-[#D4AF6A]/30" />
                <p className="text-[#D4AF6A] text-[14px] font-bold uppercase tracking-[0.25em]">Available Options</p>
                <span className="flex-1 h-px bg-[#D4AF6A]/30" />
              </div>

              {/* Option cards */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Option 1 — Travelling Tutor */}
                <div
                  className="rounded-2xl p-5 flex flex-col transition-all duration-300 hover:shadow-lg"
                  style={{ background: "rgba(14,49,40,0.7)", border: "1px solid rgba(212,175,106,0.25)" }}
                >
                  <div className="text-4xl mb-3">📍</div>
                  <h3 className="font-serif text-xl font-bold text-[#E6CFA0] mb-2 leading-tight">Travelling Tutor</h3>
                  <span className="block h-px w-10 bg-[#D4AF6A] mb-2" />
                  <p className="text-[#D4AF6A]/70 text-sm font-semibold uppercase tracking-widest mb-4">We Bring Mahjong to You</p>
                  <Button
                    size="lg"
                    className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full rounded-2xl px-8 h-11 text-sm font-semibold mt-auto"
                    onClick={() => { window.location.href = "/premium-experiences#travelling-tutor"; }}
                    data-testid="button-travelling-tutor-cta"
                  >Book Now</Button>
                </div>

                {/* Option 2 — Play at Your Convenience */}
                <div
                  className="rounded-2xl p-5 flex flex-col transition-all duration-300 hover:shadow-lg"
                  style={{ background: "rgba(14,49,40,0.7)", border: "1px solid rgba(212,175,106,0.25)" }}
                >
                  <div className="text-4xl mb-3">🕒</div>
                  <h3 className="font-serif text-xl font-bold text-[#E6CFA0] mb-2 leading-tight">Play at Your Convenience</h3>
                  <span className="block h-px w-10 bg-[#D4AF6A] mb-2" />
                  <p className="text-[#D4AF6A]/70 text-sm font-semibold uppercase tracking-widest mb-4">Your Group. Your Time. Your Table.</p>
                  <Button
                    size="lg"
                    className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full rounded-2xl px-8 h-11 text-sm font-semibold mt-auto"
                    onClick={() => { window.location.href = "/premium-experiences#play-at-your-convenience"; }}
                    data-testid="button-convenience-cta"
                  >Book Now</Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. GUIDED GAMES */}
        <section id="guided-games" data-cms-section="guided_games" className="py-24 px-6 on-dark">
          <div className="container mx-auto max-w-6xl">
            {/* Header */}
            <div className="text-center mb-12">
              <p className="text-[#D4AF6A] text-[14px] font-bold uppercase tracking-[0.25em] mb-3">Guided Games</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#E6CFA0] mb-4 leading-tight">Practice Builds Confidence. Confidence Builds Success.</h2>
              <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-6">
                <span className="block h-px w-8 bg-[#D4AF6A]" />
                <span className="text-base leading-none">◆</span>
                <span className="block h-px w-8 bg-[#D4AF6A]" />
              </div>
              <p className="text-[#E6CFA0]/65 text-lg leading-relaxed max-w-3xl mx-auto">
                🀄 Put your learning into practice with structured, tutor-led gameplay designed to build confidence, improve decision-making, and reinforce Mahjong concepts and strategies.
              </p>
            </div>

            {/* Session option cards */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* 1-Hour */}
              <div className="rounded-2xl border border-[#D4AF6A]/30 bg-white p-8 shadow-sm transition-all duration-300 hover:border-[#D4AF6A]/60 hover:shadow-md flex flex-col">
                <div className="text-3xl mb-4">🎯</div>
                <h3 className="font-serif text-2xl font-bold text-[#E6CFA0] mb-1 leading-tight">1-Hour Guided Play</h3>
                <p className="text-[#D4AF6A] text-sm font-semibold uppercase tracking-widest mb-1">2 Guided Games</p>
                <span className="block h-px w-10 bg-[#D4AF6A] mb-4" />
                <p className="text-[#E6CFA0]/65 text-base leading-relaxed mb-6">
                  Perfect for players looking to practise specific concepts, strengthen their understanding, and gain confidence through guided gameplay.
                </p>
                <p className="text-xs font-bold uppercase tracking-widest text-[#E6CFA0]/40 mb-3">Includes</p>
                <ul className="space-y-2 mt-auto">
                  {[
                    "2 Guided Learning Games",
                    "Tutor Support & Guidance",
                    "Practical Application of Concepts",
                    "Strategy Reinforcement",
                    "Question & Answer Opportunities",
                  ].map(item => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#E6CFA0]/70">
                      <div className="w-4 h-4 rounded-full bg-[#D4AF6A]/20 flex items-center justify-center shrink-0 mt-0.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF6A]" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 2-Hour */}
              <div className="rounded-2xl border border-[#D4AF6A]/30 bg-white p-8 shadow-sm transition-all duration-300 hover:border-[#D4AF6A]/60 hover:shadow-md flex flex-col">
                <div className="text-3xl mb-4">🎯</div>
                <h3 className="font-serif text-2xl font-bold text-[#E6CFA0] mb-1 leading-tight">2-Hour Guided Play</h3>
                <p className="text-[#D4AF6A] text-sm font-semibold uppercase tracking-widest mb-1">4 Guided Games</p>
                <span className="block h-px w-10 bg-[#D4AF6A] mb-4" />
                <p className="text-[#E6CFA0]/65 text-base leading-relaxed mb-6">
                  Ideal for players seeking extended practice, deeper learning, and greater exposure to different game situations and strategies.
                </p>
                <p className="text-xs font-bold uppercase tracking-widest text-[#E6CFA0]/40 mb-3">Includes</p>
                <ul className="space-y-2 mt-auto">
                  {[
                    "4 Guided Learning Games",
                    "Tutor Support & Guidance",
                    "Practical Application of Concepts",
                    "Strategy Reinforcement",
                    "Real-Time Feedback & Coaching",
                    "Increased Gameplay Experience",
                  ].map(item => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#E6CFA0]/70">
                      <div className="w-4 h-4 rounded-full bg-[#D4AF6A]/20 flex items-center justify-center shrink-0 mt-0.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF6A]" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Outcome */}
            <div className="max-w-3xl mx-auto rounded-2xl border border-[#D4AF6A]/25 p-6 mb-10 text-center" style={{ backgroundColor: "rgba(14,49,40,0.7)" }}>
              <p className="text-xs font-bold uppercase tracking-widest text-[#E6CFA0]/40 mb-2">Outcome</p>
              <p className="text-[#E6CFA0]/70 text-base leading-relaxed">
                Players develop greater confidence, improve game awareness, strengthen strategic thinking, and gain practical experience applying Mahjong concepts in a supportive learning environment.
              </p>
            </div>

            {/* CTA */}
            <div className="text-center">
              <Button
                size="lg"
                className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold"
                onClick={() => navigate("/guided-games")}
                data-testid="button-guided-games-cta"
              >
                Learn. Practise. Speed. Succeed.
              </Button>
            </div>
          </div>
        </section>

        {/* 6. WHAT MAKES A PLAYER DIFFERENT — PREMIUM */}
        <section id="difference" data-cms-section="difference" className="py-28 px-6 relative overflow-hidden"
          style={{ backgroundColor: "#F8F5EF" }}
        >
          {/* Ambient glow spots */}
          <div className="absolute top-[15%] left-[10%] w-[500px] h-[500px] rounded-full pointer-events-none"
  style={{ background: "radial-gradient(circle, rgba(14,107,82,0.18) 0%, transparent 70%)" }} />
          <div className="absolute bottom-[10%] right-[8%] w-[400px] h-[400px] rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(14,107,82,0.14) 0%, transparent 70%)" }} />

          <div className="container mx-auto max-w-6xl relative z-10">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16 max-w-3xl mx-auto"
            >
              <p className="text-[#D4AF6A] text-[14px] font-bold uppercase tracking-[0.28em] mb-4">The Mahjong Success Difference</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#071F1B] mb-5 leading-tight">
                What Makes a Mahjong Success<br className="hidden md:block" /> Player Different?
              </h2>
              <div className="flex items-center justify-center gap-3 text-[#D4AF6A] mb-5">
                <span className="block h-px w-10 bg-[#D4AF6A]" />
                <span className="text-sm leading-none">◆</span>
                <span className="block h-px w-10 bg-[#D4AF6A]" />
              </div>
              <p className="text-[#071F1B]/60 text-base">10 qualities that set successful players apart.</p>
            </motion.div>

            {/* Cards grid */}
            <div className="grid md:grid-cols-2 gap-4">
              {DIFFERENCE_CARDS.map(({ num, title, desc, img, icon: Icon }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
                  className="group relative flex rounded-[20px] overflow-hidden cursor-default"
                  style={{
                    background: "#0E3128",
                    border: "1px solid rgba(212,175,55,0.22)",
                    height: "200px",
                    boxShadow: "0 4px 28px rgba(0,0,0,0.35), inset 0 1px 0 rgba(212,175,55,0.07)",
                    transition: "transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease",
                  }}
                  whileHover={{
                    y: -6,
                    scale: 1.018,
                    transition: { duration: 0.22 },
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(212,175,55,0.6)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(0,0,0,0.45), 0 0 20px rgba(14,107,82,0.2), inset 0 1px 0 rgba(212,175,55,0.12)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(212,175,55,0.22)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 28px rgba(0,0,0,0.35), inset 0 1px 0 rgba(212,175,55,0.07)";
                  }}
                >
                  {/* Left image — 35% */}
                  <div className="relative shrink-0 overflow-hidden" style={{ width: "35%" }}>
                    <img
                      src={img}
                      alt={title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Gradient overlay on image */}
                    <div className="absolute inset-0 pointer-events-none"
                      style={{ background: "linear-gradient(to right, rgba(5,38,66,0.45) 0%, rgba(5,38,66,0.08) 100%)" }} />
                  </div>

                  {/* Right content — 65% */}
                  <div className="flex-1 p-5 flex flex-col justify-center relative min-w-0">
                    {/* Number badge + title */}
                    <div className="flex items-start gap-3 mb-2.5">
                      <div
                        className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-0.5"
                        style={{
                          border: "1.5px solid #D4AF37",
                          background: "rgba(212,175,55,0.1)",
                        }}
                      >
                        <span className="font-serif font-bold text-[13px] text-[#D4AF6A]">
                          {String(num).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="font-serif text-[15px] font-bold text-[#E6CFA0] leading-snug pt-1 pr-6">{title}</h3>
                    </div>
                    <p className="text-[#B8C9C1]/80 text-[13px] leading-relaxed" style={{ paddingLeft: "48px" }}>
                      {desc}
                    </p>

                    {/* Small icon — top right */}
                    <div className="absolute top-4 right-4 transition-colors duration-300"
                      style={{ color: "rgba(212,175,55,0.35)" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "rgba(212,175,55,0.75)"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(212,175,55,0.35)"; }}
                    >
                      <Icon className="w-[15px] h-[15px]" strokeWidth={1.4} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Closing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center mt-16 max-w-3xl mx-auto"
            >
              <p className="text-[#071F1B]/65 text-lg leading-relaxed mb-8">
                A Mahjong Success player is recognised by their preparation, respected for their etiquette, admired for their knowledge and strategy, and valued for the positive experience they bring to every table.
              </p>
              <Button
                size="lg"
                className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-9 py-4 md:h-14 md:py-0 text-base font-semibold"
                data-testid="button-difference-cta"
                onClick={() => navigate("/book-session")}
              >
                Learn. Play. Succeed.
              </Button>
            </motion.div>
          </div>
        </section>

        {/* 9. COMMUNITY / JOIN A CIRCLE */}
        <section id="community" data-cms-section="community" className="py-24 px-6 on-dark">
          <div className="container mx-auto max-w-5xl">
            {/* Centred header */}
            <div className="text-center mb-12">
              <p className="text-[#D4AF6A] text-[14px] font-bold uppercase tracking-[0.25em] mb-3">Community</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#E6CFA0] mb-3 leading-tight">
                Join the Mahjong Success Circle
              </h2>
              <p className="font-serif italic text-[#D4AF6A] text-lg mb-5">Learn Together. Play Together. Succeed Together.</p>
              <span className="block h-px w-10 bg-[#D4AF6A] mx-auto mb-6" />
              <p className="text-[#E6CFA0]/65 text-base leading-relaxed max-w-2xl mx-auto">
                Whether you're a beginner, social player, or experienced enthusiast, you'll find a welcoming environment where you can improve your game, meet like-minded people, and enjoy the culture and camaraderie of Mahjong.
              </p>
            </div>

            {/* Two-column: Photo left | What to Expect right */}
            <div className="grid md:grid-cols-2 gap-14 items-start">
              {/* Photo */}
              <div className="rounded-3xl overflow-hidden aspect-[4/3] w-full border border-[#D4AF6A]/20 shadow-xl">
                <img src="/community-circle.jpg" alt="A welcoming Mahjong circle gathered around the table" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>

              {/* What to Expect */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#E6CFA0]/40 mb-4">What to Expect</p>
                <ul className="space-y-3 mb-8">
                  {[
                    { icon: CalendarDays, label: "Mahjong social and networking opportunities" },
                    { icon: Users,        label: "Players of all skill levels welcome" },
                    { icon: Heart,        label: "Friendly and supportive community" },
                    { icon: Trophy,       label: "Social events, matches, and tournaments" },
                  ].map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-3.5">
                      <div className="w-8 h-8 rounded-full bg-[#D4AF6A]/15 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#D4AF6A]" strokeWidth={1.75} />
                      </div>
                      <span className="text-[#E6CFA0]/75 text-sm">{label}</span>
                    </li>
                  ))}
                </ul>

                <p className="font-serif italic text-[#D4AF6A] text-base mb-6">Your Community. Your Table. Your Mahjong Success.</p>

                <Button
                  size="lg"
                  className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-9 py-4 md:h-14 md:py-0 text-base font-semibold"
                  data-testid="button-join-circle"
                  onClick={() => navigate("/join-circle")}
                >
                  Join the Mahjong Success Circle
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 10. MAHJONG MANIA */}
        <section id="mahjong-mania" data-cms-section="mahjong_mania" className="py-24 px-6" style={{ backgroundColor: "#F8F5EF" }}>
          <div className="container mx-auto max-w-5xl">
            <div className="grid md:grid-cols-2 gap-14 items-center">
              {/* Photo */}
              <div className="rounded-3xl overflow-hidden aspect-[4/3] w-full border border-[#D4AF6A]/20 shadow-xl">
                <img src={getImageUrl(cms['mahjong_mania']?.img || "/mahjong-mania.jpg")} alt="Mahjong Mania — vibrant community gameplay" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
              {/* Content */}
              <div>
                <p className="text-[#D4AF6A] text-[14px] font-bold uppercase tracking-[0.25em] mb-4">{cms['mahjong_mania']?.tagline || 'More Ways to Play'}</p>
                <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#071F1B] mb-5 leading-tight">{cms['mahjong_mania']?.title || 'Mahjong Mania'}</h2>
                <span className="block h-px w-10 bg-[#D4AF6A] mb-6" />
                <p className="text-[#071F1B]/70 text-base leading-relaxed mb-4">
                  {cms['mahjong_mania']?.desc1 || 'From socials, casual game nights, and friendly matches to tournaments, birthday celebrations, family gatherings, corporate events, and special occasions, Mahjong Mania creates memorable experiences for players of all skill levels.'}
                </p>
                <p className="text-[#071F1B]/70 text-base leading-relaxed mb-6">
                  {cms['mahjong_mania']?.desc2 || 'Whether you\'re looking to meet new players, enjoy a fun Mahjong outing, or organise a customised Mahjong event, Mahjong Mania offers the perfect blend of learning, competition, networking, and social connection.'}
                </p>
                <Button
                  size="lg"
                  className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-9 h-12 text-base font-semibold"
                  onClick={() => navigate("/mahjong-mania")}
                  data-testid="button-mahjong-mania-tagline"
                >
                  {cms['mahjong_mania']?.btn || 'Play. Connect. Celebrate.'}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 11. THE THINKING TABLE */}
        <section id="thinking-table" data-cms-section="thinking_table" className="py-24 px-6 on-dark">
          <div className="container mx-auto max-w-5xl">
            <div className="grid md:grid-cols-2 gap-14 items-center">
              {/* Content */}
              <div>
                <p className="text-[#D4AF6A] text-[14px] font-bold uppercase tracking-[0.25em] mb-4">{cms['thinking_table']?.tagline || 'Corporate Learning & Development'}</p>
                <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#E6CFA0] mb-5 leading-tight">{cms['thinking_table']?.title || 'The Thinking Table'}</h2>
                <span className="block h-px w-10 bg-[#D4AF6A] mb-6" />
                <p className="text-[#E6CFA0]/65 text-base leading-relaxed mb-4">
                  {cms['thinking_table']?.desc1 || 'The Thinking Table is Mahjong Success\'s corporate learning and development experience, designed to strengthen strategic thinking, decision-making, problem-solving, communication, and teamwork through the game of Mahjong.'}
                </p>
                <p className="text-[#E6CFA0]/65 text-base leading-relaxed mb-4">
                  {cms['thinking_table']?.desc2 || 'By combining structured gameplay with practical learning, participants develop analytical skills, adaptability, planning, and collaboration in a fun, engaging, and interactive environment.'}
                </p>
                <p className="text-[#E6CFA0]/65 text-base leading-relaxed mb-6">
                  {cms['thinking_table']?.desc3 || 'Ideal for organisations seeking innovative team-building, leadership development, employee engagement, and learning experiences, The Thinking Table transforms Mahjong into a powerful platform for thinking, learning, and growth.'}
                </p>
                <Button
                  size="lg"
                  className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-9 py-3 text-base font-semibold whitespace-normal leading-snug text-center"
                  onClick={() => navigate("/thinking-table")}
                  data-testid="button-thinking-table-tagline"
                >
                  {cms['thinking_table']?.btn || 'Think Better. Work Better. Succeed Together.'}
                </Button>
              </div>
              {/* Photo */}
              <div className="rounded-3xl overflow-hidden aspect-[4/3] w-full border border-[#D4AF6A]/20 shadow-xl">
                <img src={getImageUrl(cms['thinking_table']?.img || "/thinking-table.jpg")} alt="The Thinking Table — corporate Mahjong learning experience" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* 10. FINAL CTA SECTION */}
        <section id="final-cta" className="py-24 px-6 relative overflow-hidden" style={{ backgroundColor: "#F8F5EF" }}>
          <div className="container mx-auto max-w-4xl relative z-10 text-center">
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-[#071F1B]">Ready to Begin Your Mahjong Journey?</h2>
            <p className="text-xl text-[#071F1B]/65 mb-10 max-w-2xl mx-auto">
              Whether you're holding a tile for the first time or looking to master complex scoring, we have a seat waiting for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base" onClick={() => navigate("/book-session")} data-testid="button-final-book-now">
                Book Now
              </Button>
              <Button size="lg" variant="outline" className="w-full md:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base border-[#D4AF6A] hover:bg-[#D4AF6A]/10 text-[#071F1B]" onClick={() => navigate("/contact")} data-testid="button-final-contact-us">
                Contact Us
              </Button>
            </div>
          </div>
        </section>
      </main>
      {/* 11. FOOTER */}
      <SiteFooter />
      {/* 6. LEVEL POPUP MODAL */}
      <AnimatePresence>
        {selectedLevel && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLevel(null)}
              className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
              data-testid="modal-backdrop"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl flex flex-col max-h-[90vh]"
              data-testid="modal-content"
            >
              {/* Header */}
              <div className="px-8 pt-8 pb-5 border-b border-border shrink-0">
                <button 
                  onClick={() => setSelectedLevel(null)}
                  className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full hover:bg-muted"
                  data-testid="button-close-modal"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
                <span className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 ${selectedLevel.tagBg}`}>
                  {selectedLevel.tag}
                </span>
                <h3 className="font-serif text-2xl font-bold pr-8 mb-1">{selectedLevel.name}</h3>
                <p className="text-sm font-medium text-primary">{selectedLevel.tagline}</p>
              </div>

              {/* Scrollable body */}
              <div className="overflow-y-auto px-8 py-6 space-y-6 flex-1">
                <p className="text-sm text-muted-foreground leading-relaxed">{selectedLevel.intro}</p>

                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-foreground/50 mb-3">What You'll Learn</p>
                  <ul className="space-y-2">
                    {selectedLevel.whatYoullLearn.map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/80">
                        <div className="w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedLevel.whoIsItFor && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-foreground/50 mb-3">Who Is This Level For?</p>
                    <ul className="space-y-2">
                      {selectedLevel.whoIsItFor.map((item: string, i: number) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/80">
                          <div className="w-4 h-4 rounded-full bg-secondary/10 flex items-center justify-center shrink-0 mt-0.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                          </div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="bg-muted/40 rounded-2xl p-4 border border-border/50">
                  <p className="text-xs font-bold uppercase tracking-widest text-foreground/50 mb-2">Outcome</p>
                  <p className="text-sm text-foreground/80 leading-relaxed">{selectedLevel.outcome}</p>
                </div>

                {selectedLevel.closingLine && (
                  <p className="text-sm font-semibold text-primary italic">{selectedLevel.closingLine}</p>
                )}
              </div>

              {/* Footer actions */}
              <div className="px-8 py-5 border-t border-border shrink-0">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    className="flex-1 bg-[#891A1A] hover:bg-[#6E1515] text-white rounded-2xl h-11 text-sm"
                    onClick={() => { setSelectedLevel(null); navigate("/book-session"); }}
                    data-testid="button-modal-book-now"
                  >
                    Book This Level
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 rounded-2xl h-11 text-sm border-border"
                    onClick={() => setSelectedLevel(null)}
                    data-testid="button-modal-learn-more"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}