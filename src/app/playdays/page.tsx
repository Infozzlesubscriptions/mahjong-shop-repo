/* ── HERO ── */
/* ── PLAYDAY SECTIONS ── */
/* Image */
/* Decorative tile accent */
/* Text */
/* ── CLOSING CTA ── */
"use client";
import React from "react";
import { useRouter } from "next/navigation";

import {
    Coffee,
    Bus,
    UtensilsCrossed,
    Briefcase,
    CalendarHeart,
    Clock,
    Sparkles,
    ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { MotionDiv } from "@/components/ui/motion-primitives";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const fade = {
    hidden: {
        opacity: 0,
        y: 24
    },

    show: {
        opacity: 1,
        y: 0,

        transition: {
            duration: 0.5
        }
    }
};

function SectionLabel(
    {
        children
    }: {
        children: React.ReactNode;
    }
) {
    return (
        <div className="flex items-center gap-2 mb-3">
            <span
                className="text-sm font-extrabold text-[#D4AF6A] tracking-widest uppercase">
                {children}
            </span>
            <span className="block h-px flex-1 max-w-[40px] bg-[#D4AF6A]/40" />
        </div>
    );
}

function TimeBadge(
    {
        children
    }: {
        children: React.ReactNode;
    }
) {
    return (
        <span
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/40 bg-[#D4AF6A]/10 px-4 py-2 text-sm font-semibold text-[#071F1B]">
            <Clock className="h-3.5 w-3.5 text-[#891A1A]" />
            {children}
        </span>
    );
}

function DarkTimeBadge(
    {
        children
    }: {
        children: React.ReactNode;
    }
) {
    return (
        <span
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/40 bg-[#D4AF6A]/10 px-4 py-2 text-sm font-semibold text-[#E6CFA0]">
            <Clock className="h-3.5 w-3.5 text-[#D4AF6A]" />
            {children}
        </span>
    );
}

const PLAYDAYS = [{
    id: "breakfast",
    icon: Coffee,
    label: "Morning Playdays",
    heading: "Breakfast. Friends. Mahjong.",
    intro: "Start your day with good company and a great game.",

    paragraphs: [
        "Get your friends together, enjoy breakfast and <strong>Mahjong</strong>.",
        "Mahjong Success takes care of the organisation — the venue, tables, tiles and racks are set up and ready.",
        "You bring the friends. We bring the Mahjong."
    ],

    times: ["Breakfast Playdays: 10 AM – 12 NOON"],
    tagline: "Breakfast Mahjong → A great start to the day.",
    image: "/playdays/breakfast-friends-mahjong.png",
    imageAlt: "Friends gathered around a Mahjong table in a bright morning setting"
}, {
    id: "school-drop-off",
    icon: Bus,
    label: "Mid-Morning Playdays",
    heading: "Kids at School. Mums at Mahjong.",
    intro: "You organise their day. We organise your Playday.",

    paragraphs: [
        "Uniforms. School bags. Lunch boxes. Drop-offs. You spend your morning getting everyone else organised.",
        "Let Mahjong Success organise a well-deserved break for you! A couple of hours to unwind, meet your friends and enjoy some Mahjong before the next school pick-up.",
        "We organise. You play."
    ],

    times: ["10 AM – 12 PM", "12 PM – 2 PM"],
    tagline: "School Drop-Off → Mahjong → School Pick-Up",
    image: "/playdays/kids-at-school-mums-at-mahjong.png",
    imageAlt: "A relaxed group of friends enjoying Mahjong together"
}, {
    id: "lunch",
    icon: UtensilsCrossed,
    label: "Afternoon Playdays",
    heading: "Lunch. Laugh. Mahjong.",
    intro: "Good food. Good friends. Great games.",

    paragraphs: [
        "Enjoy lunch, conversation, laughter and a game with friends, all in one afternoon.",
        "You choose your friends. Mahjong Success takes care of the Playday. We organise the venue and have the tables, tiles and racks ready for you.",
        "You lunch. You laugh. You play."
    ],

    times: ["1 PM – 3 PM", "2 PM – 4 PM"],
    tagline: "We set up. You show up.",
    image: "/playdays/lunch-laugh-mahjong-v2.png",
    imageAlt: "A lively afternoon Mahjong gathering with friends"
}, {
    id: "coffee",
    icon: Coffee,
    label: "Late Afternoon Playdays",
    heading: "Coffee. Catch-Up. Mahjong.",
    intro: "Your coffee just got more interesting.",

    paragraphs: [
        "Meet your friends over coffee, catch up on everything you've missed, and enjoy a game of Mahjong together.",
        "We organise the Playday, you simply enjoy your coffee, your friends and play."
    ],

    times: ["4 PM – 6 PM"],
    tagline: "Coffee. Conversation. And a little Competition.",
    image: "/playdays/coffee-catch-up-mahjong.png",
    imageAlt: "Friends catching up over coffee and a game of Mahjong"
}, {
    id: "after-work",
    icon: Briefcase,
    label: "Evening Playdays",
    heading: "Work Done. Mahjong On.",
    intro: "You Handle the Workday. We'll Handle the Playday.",

    paragraphs: [
        "The meetings. The calls. The emails. The deadlines. Now close the laptop, step away from the phone and make some time for you.",
        "Let Mahjong Success organise your Playday. We arrange the venue and have the tables, tiles and racks ready and waiting.",
        "Come straight from work. Meet your Mahjong friends. Switch off. Unwind."
    ],

    times: ["3 PM – 5 PM", "4 PM – 6 PM", "6 PM – 8 PM"],
    tagline: "We set up. You show up.",
    image: "/playdays/work-done-mahjong-on-v2.png",
    imageAlt: "An evening Mahjong session to unwind after work"
}, {
    id: "saturday-social",
    icon: CalendarHeart,
    label: "Weekend Playdays",
    heading: "Saturday Social",
    intro: "Start the weekend around the Mahjong table.",

    paragraphs: [
        "No school runs. No meetings. No deadlines.",
        "It's Saturday, time to slow down, meet your friends and enjoy a relaxed morning of Mahjong.",
        "Mahjong Success takes care of the organisation. The venue is arranged, the tables are set and the tiles and racks are ready.",
        "You bring the friends. We set the table."
    ],

    times: ["Saturday | 10 AM – 12 PM"],
    tagline: "Your weekend. Your friends. Your game.",
    image: "/playdays/saturday-social-v2.png",
    imageAlt: "A cheerful weekend Mahjong social"
}];

export default function PlaydaysPage() {
    const router = useRouter();

    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground">
            <SiteHeader />
            <main className="flex-1 pt-16">
                {}
                <section className="on-dark relative overflow-hidden px-6 py-24 md:py-32">
                    <div
                        className="absolute inset-0 pointer-events-none select-none opacity-[0.08]">
                        {["萬", "筒", "條", "中", "發", "白", "東", "西", "南", "北"].map((ch, i) => (<span
                            key={i}
                            className="absolute font-serif text-7xl font-bold text-[#D4AF6A]"
                            style={{
                                top: `${10 + ((i * 9) % 80)}%`,
                                left: `${(i * 11) % 95}%`
                            }}>
                            {ch}
                        </span>))}
                    </div>
                    <div className="relative container mx-auto max-w-4xl text-center">
                        <MotionDiv initial="hidden" animate="show" variants={fade}>
                            <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-6">
                                <span className="block h-px w-10 bg-[#D4AF6A]" />
                                <Sparkles className="h-4 w-4" />
                                <span className="block h-px w-10 bg-[#D4AF6A]" />
                            </div>
                            <p
                                className="text-[#D4AF6A] text-xs font-semibold uppercase tracking-[0.28em] mb-4">PLAYDAYS by Mahjong Success
                                              </p>
                            <h1
                                                            className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-[#E6CFA0] mb-6 leading-tight">
                                                            Any Day. Any Time.<br />
                                                            Any Place.
                                                        </h1>
                        </MotionDiv>
                    </div>
                </section>
                {}
                {PLAYDAYS.map((playday, index) => {
                    const Icon = playday.icon;
                    const isDark = index % 2 === 1;
                    const imageOnLeft = index % 2 === 1;
                    const TimeComponent = isDark ? DarkTimeBadge : TimeBadge;

                    return (
                        <section
                            key={playday.id}
                            id={playday.id}
                            className={`px-6 py-20 md:py-28 ${isDark ? "on-dark" : ""}`}
                            style={isDark ? undefined : {
                                backgroundColor: "#F8F5EF"
                            }}>
                            <div className="container mx-auto max-w-6xl">
                                <MotionDiv
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{
                                        once: true,
                                        margin: "-80px"
                                    }}
                                    variants={fade}>
                                    <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
                                        {}
                                        <div className={`relative isolate ${imageOnLeft ? "md:order-1" : "md:order-2"}`}>
                                            <div
                                                className="rounded-3xl overflow-hidden shadow-xl border border-[#D4AF6A]/20 aspect-[4/3]">
                                                <img
                                                    src={playday.image}
                                                    alt={playday.imageAlt}
                                                    className="w-full h-full object-cover"
                                                    loading="lazy" />
                                            </div>
                                        </div>
                                        {}
                                        <div className={`${imageOnLeft ? "md:order-2" : "md:order-1"}`}>
                                            <SectionLabel>{playday.label}</SectionLabel>
                                            <div className="flex items-center gap-3 mb-5">
                                                <div
                                                    className="w-10 h-10 rounded-xl bg-[#891A1A]/10 flex items-center justify-center">
                                                    <Icon className="h-5 w-5 text-[#891A1A]" />
                                                </div>
                                                <h2
                                                                                                    className="font-serif text-[27px] md:text-[33px] lg:text-[37px] font-bold text-[#071F1B]">
                                                                                                    {playday.heading}
                                                                                                </h2>
                                            </div>
                                            <p
                                                className={`text-lg font-medium mb-6 ${isDark ? "text-[#E6CFA0]" : "text-[#891A1A]"}`}>
                                                {playday.intro}
                                            </p>
                                            <div className="space-y-4 mb-8">
                                                {playday.paragraphs.map((paragraph, pIndex) => (<p
                                                    key={pIndex}
                                                    className={`leading-relaxed ${isDark ? "text-[#F8F5EF]/80" : "text-[#071F1B]/70"}`}>
                                                    {paragraph}
                                                </p>))}
                                            </div>
                                            <div className="flex flex-wrap gap-3 mb-8">
                                                {playday.times.map(time => (<TimeComponent key={time}>{time}</TimeComponent>))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex justify-center mt-8">
                                                                            <div
                                                                                onClick={() => router.push('/contact')}
                                                                                className={`rounded-2xl px-5 py-3 font-serif text-base font-semibold ${isDark ? "bg-[#891A1A] text-white" : "bg-[#891A1A] text-white"} cursor-pointer hover:bg-[#6E1515]`}>
                                                                                {playday.tagline}
                                                                            </div>
                                                                        </div>
                                </MotionDiv>
                            </div>
                        </section>
                    );
                })}
                {}
                <section
                    className="py-24 px-6 relative overflow-hidden"
                    style={{
                        backgroundColor: "#F8F5EF"
                    }}>
                    <div
                        className="absolute inset-0 opacity-[0.06] pointer-events-none select-none">
                        {["萬", "筒", "中", "發"].map((ch, i) => (<span
                            key={i}
                            className="absolute font-serif text-[120px] font-bold text-[#D4AF6A]"
                            style={{
                                top: `${i * 25}%`,
                                left: `${(i * 27) % 90}%`
                            }}>
                            {ch}
                        </span>))}
                    </div>
                    <MotionDiv
                        initial="hidden"
                        whileInView="show"
                        viewport={{
                            once: true,
                            margin: "-80px"
                        }}
                        variants={fade}
                        className="relative container mx-auto max-w-3xl text-center">
                        <div className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-6">
                            <span className="block h-px w-10 bg-[#D4AF6A]" />
                            <span className="text-sm leading-none">◆</span>
                            <span className="block h-px w-10 bg-[#D4AF6A]" />
                        </div>
                        <h2
                            className="font-serif text-4xl md:text-5xl font-bold text-[#071F1B] mb-5 leading-tight">Ready to Plan Your Playday?
                                        </h2>
                        <p
                            className="text-[#071F1B]/65 text-lg mb-10 max-w-xl mx-auto leading-relaxed">Choose your occasion, gather your friends, and let Mahjong Success
                                          take care of the rest.
                                        </p>
                        <Button
                            size="lg"
                            className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold inline-flex items-center gap-2"
                            onClick={() => router.push("/book-session")}>Book a Playday
                                          <ArrowRight className="h-4 w-4" />
                        </Button>
                    </MotionDiv>
                </section>
            </main>
            <SiteFooter />
        </div>
    );
}