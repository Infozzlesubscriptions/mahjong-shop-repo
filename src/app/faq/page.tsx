"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useCms } from "@/hooks/use-cms";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
export default function FAQ() {
  const {
    data: cms
  } = useCms('faq');
  const router = useRouter();
  const navigate = (path: string) => router.push(path);
  
interface FAQItem {
  q: string;
  a: string | React.ReactNode;
}
interface FAQCategory {
  num: string;
  title: string;
  items: FAQItem[];
}
const FAQ_DATA: FAQCategory[] = [{
  num: "01",
  title: "Getting Started",
  items: [{
    q: "What is Mahjong?",
    a: "Mahjong is a timeless tile-based board game that combines strategy, skill, observation, and social interaction."
  }, {
    q: "Do I need any prior Mahjong experience?",
    a: "Not at all. Most of our students start as complete beginners. Our Foundation Level is specifically designed to teach you everything you need to know, step by step."
  }, {
    q: "What age groups do you teach?",
    a: <span>{cms['content']?.text_0_we_welcome_students_aged_10_ye || "We welcome students aged 10 years and above. Our programmes are suitable for children, teenagers, university students, adults, seniors, families, community groups, and corporate teams."}<span className="block mt-3">{cms['content']?.text_1_students_between_the_ages_of_1 || "Students between the ages of 10 and 18, must be accompanied by a participating parent, guardian, or responsible adult. As a result, bookings for students in this age group are made on a minimum two-person basis, with both the student and accompanying adult participating together."}</span>
          </span>
  }, {
    q: "Is Mahjong difficult to learn?",
    a: "Like any new skill, Mahjong takes practice. However, our structured training pathway simplifies the learning process, making it enjoyable, engaging, and easy to follow."
  }, {
    q: "Which Mahjong variants do you teach?",
    a: "We teach a variety of Mahjong variants, including International Goulash, American, Western Mahjong, Taiwanese Mahjong, and other specialised formats."
  }]
}, {
  num: "02",
  title: "Training & Learning Pathway",
  items: [{
    q: "How is the Mahjong Success programme structured?",
    a: "Mahjong Success is structured as a progressive learning journey from Foundation to Mastery. Each level introduces new concepts, strategies, and gameplay techniques, allowing players to build confidence, develop skills, and advance at their own pace towards becoming accomplished Mahjong players."
  }, {
    q: "What do I receive at each training level?",
    a: <span>{cms['content']?.text_2_each_level_includes || "Each level includes:"}<ul className="mt-3 space-y-1.5 list-none pl-0">
              {["Comprehensive trainer-led instruction", "Frequently asked questions and expert guidance", "Detailed understanding of tiles and their uses", "New concepts and strategies", "Guided learning games", "Practical application through gameplay", "Preparation for the next stage of learning"].map(item => <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#D4AF6A] shrink-0" />
                  {item}
                </li>)}
            </ul>
          </span>
  }, {
    q: "Do I have to complete all levels?",
    a: "No. You may progress at your own pace. Some levels also offer specialised modules that allow you to focus on specific skills and hand types."
  }, {
    q: "Can I learn privately?",
    a: "Yes. We offer one-to-one coaching, private group sessions, family training, and customised learning programmes."
  }, {
    q: "Can lessons be conducted at my location?",
    a: "Absolutely. Our travelling instructors can conduct lessons at your home, office, community centre, school, university campus or preferred venue."
  }]
}, {
  num: "03",
  title: "Guided Games",
  items: [{
    q: "What are Guided Games?",
    a: "Guided Games are supervised gameplay sessions where an experienced Mahjong trainer sits with players and provides coaching, strategy guidance, and gameplay support throughout the session."
  }, {
    q: "What is the difference between the 1 Hour Guided Play and 2 Hour Guided Play Sessions?",
    a: <span>
            <span className="block mb-3">
              <strong className="text-[#071F1B]">{cms['content']?.text_3_1_hour_guided_play_session || "1 Hour Guided Play Session"}</strong>{cms['content']?.text_4__includes_2_guided_games_ideal || "\u2014 Includes 2 Guided Games. Ideal for players who have recently completed a training level and want to strengthen their understanding of the concepts and games taught."}</span>
            <span className="block">
              <strong className="text-[#071F1B]">{cms['content']?.text_5_2_hours_guided_play_session || "2 Hours Guided Play Session"}</strong>{cms['content']?.text_6__includes_4_guided_games_ideal || "\u2014 Includes 4 Guided Games. Ideal for players who are comfortable with the concepts and want to build speed, improve strategy, gain more experience, and prepare for progression to the next level."}</span>
          </span>
  }, {
    q: "Do I need to be a Mahjong Success student to join Guided Games?",
    a: "No. Players who have learned Mahjong elsewhere are welcome, provided they are familiar with the relevant concepts and gameplay."
  }]
}, {
  num: "04",
  title: "Community & Events",
  items: [{
    q: "What is the Mahjong Success Circle?",
    a: "The Mahjong Success Circle is our community of players who gather regularly for social play, practice sessions, networking, and Mahjong activities."
  }, {
    q: "What is Mahjong Mania?",
    a: "Mahjong Mania is our events platform featuring socials, tournaments, friendly matches, birthday celebrations, family gatherings, corporate events, off-sites, and customised Mahjong experiences."
  }, {
    q: "Do you organise tournaments?",
    a: "Yes. We organise friendly tournaments, competitive events, and special Mahjong challenges throughout the year."
  }, {
    q: "Can I join if I'm a beginner?",
    a: "Absolutely. Players of all skill levels are welcome."
  }]
}, {
  num: "05",
  title: "Corporate & Educational Events",
  items: [{
    q: "What is The Thinking Table?",
    a: "The Thinking Table is our corporate events program for learning and development, that uses Mahjong to strengthen strategic thinking, communication, teamwork, problem-solving, leadership, and decision-making skills."
  }, {
    q: "Do you offer corporate team-building programmes?",
    a: "Yes. We offer customised corporate events-workshops, team-building sessions, employee engagement programmes, and learning experiences."
  }, {
    q: "Do you work with schools and universities?",
    a: "Yes. We conduct events for children- programmes for schools, educational institutions, universities, and student groups that focus on critical thinking, concentration, memory, and social interaction."
  }]
}, {
  num: "06",
  title: "Playing Mahjong",
  items: [{
    q: "Is Mahjong a game of luck or skill?",
    a: "While luck plays a role, successful Mahjong players rely heavily on strategy, observation, planning, adaptability, and decision-making."
  }, {
    q: "Does Mahjong improve cognitive skills?",
    a: "Mahjong exercises memory, concentration, pattern recognition, analytical thinking, and decision-making, making it an excellent mental workout."
  }, {
    q: "Is Mahjong good for older adults?",
    a: "Many people enjoy Mahjong throughout their lives because it provides mental stimulation, social interaction, and continuous learning opportunities."
  }, {
    q: "Can families learn and play together?",
    a: "Absolutely. Mahjong is one of the few games that can be enjoyed across generations, making it ideal for families, siblings, parents, and grandparents."
  }]
}, {
  num: "07",
  title: "Registration & Bookings",
  items: [{
    q: "How do I register for a training programme?",
    a: "Simply fill the booking form on our website www.mahjongsuccess.com."
  }, {
    q: "Can I book a private group session?",
    a: "Yes. We offer customised sessions for families, friends, community groups, schools, and corporate teams."
  }, {
    q: "How can I learn more?",
    a: "Contact us to discuss your learning goals, preferred Mahjong variant, group size, and training requirements."
  }, {
    q: "Do you offer any training packages or bundles?",
    a: <span>{cms['content']?.text_7_yes_mahjong_success_offers_a_r || "Yes. Mahjong Success offers a range of Fast Track Packages and Bundles designed to provide greater value and help players progress through their Mahjong journey more efficiently."}<span className="block mt-3">{cms['content']?.text_8_packages_are_available_at_diff || "Packages are available at different stages of the Mahjong Success pathway, including Foundation, Strategy, Advanced Hand Building, Partnership Play, Guided Games, and other specialised learning programmes."}</span>
            <span className="block mt-3">{cms['content']?.text_9_many_of_our_packages_include_s || "Many of our packages include special bundle pricing, allowing players to save compared to booking individual modules or sessions separately."}</span>
            <span className="block mt-3">{cms['content']?.text_10_for_more_information_please_vi || "For more information, please visit our Fast Track Packages page to explore the available bundles, pricing, and savings."}</span>
          </span>
  }, {
    q: "Do your packages offer any savings?",
    a: <span>{cms['content']?.text_11_yes_our_fast_track_packages_ar || "Yes. Our Fast Track Packages are designed to reward players who commit to their learning journey. Most packages include discounted bundle pricing, allowing participants to save compared to purchasing individual sessions or modules separately."}<span className="block mt-3">{cms['content']?.text_12_please_visit_our_fast_track_pa || "Please visit our Fast Track Packages page for details of current package offers and savings."}</span>
          </span>
  }]
}];
function AccordionItem({
  q,
  a
}: FAQItem) {
  const [open, setOpen] = useState(false);
  return <div className="border-b border-[#071F1B]/10 last:border-0">
      <button className="w-full flex items-center justify-between gap-4 py-5 text-left group" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span className="font-serif text-base font-semibold text-[#071F1B] group-hover:text-[#0E3128] leading-snug pr-2">
          {q}
        </span>
        <motion.span animate={{
        rotate: open ? 180 : 0
      }} transition={{
        duration: 0.22
      }} className="shrink-0 text-[#D4AF6A]">
          <ChevronDown className="w-5 h-5" strokeWidth={2} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && <motion.div key="answer" initial={{
        height: 0,
        opacity: 0
      }} animate={{
        height: "auto",
        opacity: 1
      }} exit={{
        height: 0,
        opacity: 0
      }} transition={{
        duration: 0.25
      }} className="overflow-hidden">
            <p className="text-[#071F1B]/65 text-[15px] leading-relaxed pb-5">
              {a}
            </p>
          </motion.div>}
      </AnimatePresence>
    </div>;
}
return <div className="min-h-screen flex flex-col">
      <SiteHeader />

      {/* Hero */}
      <section className="pt-36 pb-20 px-6 text-center on-dark relative overflow-hidden" style={{
      background: "linear-gradient(155deg, #071F1B 0%, #0E3128 55%, #071F1B 100%)"
    }}>
        <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(14,107,82,0.18) 0%, transparent 70%)"
      }} />
        <div className="container mx-auto max-w-3xl relative z-10">
          <motion.div initial={{
          opacity: 0,
          y: 24
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.55
        }}>
            <p className="text-[#D4AF6A] text-xs font-semibold uppercase tracking-[0.28em] mb-4">{cms['content']?.text_13_help_support || "Help & Support"}</p>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-[#E6CFA0] mb-5 leading-tight">{cms['content']?.text_14_frequently_asked_questions || "Frequently Asked Questions"}</h1>
            <div className="flex items-center justify-center gap-3 text-[#D4AF6A] mb-6">
              <span className="block h-px w-10 bg-[#D4AF6A]" />
              <span className="text-sm leading-none">◆</span>
              <span className="block h-px w-10 bg-[#D4AF6A]" />
            </div>
            <p className="text-[#E6CFA0]/70 text-lg leading-relaxed max-w-2xl mx-auto">{cms['content']?.text_15_everything_you_need_to_know_ab || "Everything you need to know about Mahjong Success \u2014 from learning Mahjong and choosing the right training level to guided games, community play, events, and corporate experiences."}</p>
          </motion.div>
        </div>
      </section>


      {/* FAQ categories */}
      <section className="py-16 px-6 flex-1" style={{
      backgroundColor: "#F8F5EF"
    }}>
        <div className="container mx-auto max-w-3xl space-y-12">
          {(cms['content']?.faqData || FAQ_DATA).map(({
          num,
          title,
          items
        }, ci) => <motion.div key={num} initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true,
          margin: "-40px"
        }} transition={{
          duration: 0.45,
          delay: ci * 0.04
        }}>
              {/* Category header */}
              <div className="flex items-center gap-4 mb-6">
                <span className="font-serif font-bold text-sm text-[#D4AF6A] w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{
              border: "1.5px solid #D4AF6A",
              background: "rgba(212,175,106,0.10)"
            }}>
                  {num}
                </span>
                <h2 className="font-serif text-xl font-bold text-[#071F1B]">{title}</h2>
              </div>

              {/* Accordion items */}
              <div className="rounded-2xl border border-[#071F1B]/10 bg-white px-6 overflow-hidden shadow-sm">
                {items.map(item => <AccordionItem key={item.q} {...item} />)}
              </div>
            </motion.div>)}
        </div>
      </section>

      {/* Ready to Start CTA */}
      <section className="py-20 px-6 on-dark text-center" style={{
      background: "linear-gradient(135deg, #071F1B 0%, #0E3128 50%, #071F1B 100%)"
    }}>
        <div className="container mx-auto max-w-xl">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#E6CFA0] mb-6">{cms['content']?.text_16_ready_to_start_your_journey || "Ready to Start Your Journey?"}</h2>
          <p className="text-[#E6CFA0]/70 text-base leading-relaxed mb-8">{cms['content']?.text_17_whether_you_re_looking_to_lear || "Whether you're looking to learn Mahjong, improve your skills, join a community, organise an event, or create a customised programme, Mahjong Success provides the pathway, support, and expertise to help you succeed."}</p>
          <Button size="lg" className="bg-[#891A1A] hover:bg-[#6E1515] text-white w-full sm:w-auto rounded-2xl px-10 py-4 md:h-14 md:py-0 text-base font-semibold" onClick={() => navigate("/book-session")}>{cms['content']?.text_18_master_mahjong_one_tile_at_a_t || "Master Mahjong One Tile at a Time."}</Button>
        </div>
      </section>

      <SiteFooter />
    </div>;
}