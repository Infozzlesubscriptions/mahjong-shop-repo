export type BlogPost = {
  slug: string;
  category: string;
  date: string;
  dateTime: string;
  title: string;
  author: { name: string; image: string };
  excerpt: string;
  image: string;
  imageAlt: string;
  intro: string;
  firstSection: { heading: string; paragraphs: string[] };
  inlineImage: string;
  inlineImageAlt: string;
  quote: string;
  secondSection: { heading: string; paragraphs: string[] };
};

const editorialAuthor = { name: "Mahjong Success Editorial", image: "/mahjong-success-logo.png" };

export const blogPosts: BlogPost[] = [
  {
    slug: "five-ways-guided-play-builds-confidence",
    category: "Learning",
    date: "October 18, 2026",
    dateTime: "2026-10-18",
    title: "Five Ways Guided Play Builds Confidence at the Table",
    author: editorialAuthor,
    excerpt: "Discover how supported gameplay helps new and experienced players turn knowledge into confident decisions.",
    image: "/news-guided-play-photo.png",
    imageAlt: "Mahjong players learning together around a table",
    intro: "Knowing the rules is one thing; feeling comfortable using them in a real game is another. Guided play gives you the chance to turn what you have learned into decisions that feel natural, one tile at a time.",
    firstSection: {
      heading: "A supportive way to learn by doing",
      paragraphs: [
        "At a guided table, questions are welcome. You can pause to talk through a hand, understand why a tile matters and see how a small choice changes the possibilities ahead. That immediate feedback helps ideas settle more deeply than memorising a list of rules.",
        "Playing with others also makes it easier to notice patterns. Watching different approaches and hearing a thought process out loud can reveal options you might not have spotted on your own.",
      ],
    },
    inlineImage: "/why-guided-play.jpg",
    inlineImageAlt: "Players arranging Mahjong tiles during a guided game",
    quote: "Confidence grows when you can try, ask, adjust and try again — all in the same welcoming game.",
    secondSection: {
      heading: "Small moments build lasting confidence",
      paragraphs: [
        "Guided play brings together five helpful habits: asking questions, recognising tile patterns, practising decisions, learning from others and celebrating progress. None of them requires a perfect hand. Each one helps you feel a little more at home at the table.",
        "The more often you put those habits into practice, the more familiar the rhythm of the game becomes. Before long, you are not just following along; you are playing with curiosity and confidence of your own.",
      ],
    },
  },
  {
    slug: "strategic-thinking-beyond-the-mahjong-table",
    category: "Corporate",
    date: "October 5, 2026",
    dateTime: "2026-10-05",
    title: "Strategic Thinking Beyond the Mahjong Table",
    author: editorialAuthor,
    excerpt: "How observation, adaptability and decision-making through Mahjong can create stronger workplace conversations.",
    image: "/news-strategic-thinking-photo.png",
    imageAlt: "A player considering the next Mahjong tile to play",
    intro: "Mahjong gives players an inviting way to practise thinking ahead while staying open to change. Those habits feel familiar in the workplace, where good decisions often begin with careful observation and a willingness to adapt.",
    firstSection: {
      heading: "Notice what is changing",
      paragraphs: [
        "Every turn brings new information. A tile appears, a possibility closes and another opens. Instead of holding on to a plan at any cost, players learn to reassess what is in front of them.",
        "That same approach can make team conversations more productive. Listening closely, asking what has changed and leaving room for different perspectives helps a group move forward together.",
      ],
    },
    inlineImage: "/why-variety.jpg",
    inlineImageAlt: "A close view of different Mahjong tiles and patterns",
    quote: "A good strategy is not a fixed answer; it is a thoughtful response to what the table reveals.",
    secondSection: {
      heading: "Make space for better decisions",
      paragraphs: [
        "Mahjong rewards patience as well as action. Taking a moment to weigh choices can prevent a rushed move and make the next step clearer.",
        "At a shared table, that process also creates conversation. Players explain ideas, discover different approaches and build the confidence to decide even when the outcome is uncertain.",
      ],
    },
  },
  {
    slug: "getting-to-know-taiwanese-mahjong",
    category: "Game Guides",
    date: "September 28, 2026",
    dateTime: "2026-09-28",
    title: "Getting to Know Taiwanese Mahjong",
    author: editorialAuthor,
    excerpt: "An approachable introduction to the rhythm, structure and distinctive features of Taiwanese Mahjong.",
    image: "/news-taiwanese-mahjong-photo.png",
    imageAlt: "Friends playing Mahjong together at a green table",
    intro: "Taiwanese Mahjong has its own lively rhythm. If you have played another style before, some tiles will look familiar, while the shape of a winning hand and the flow of play may offer something new to discover.",
    firstSection: {
      heading: "Start with the familiar tiles",
      paragraphs: [
        "The numbered suits and honour tiles offer a useful starting point. Begin by identifying the tiles you recognise, then pay attention to how players collect sets and build their hands over the course of a round.",
        "Different groups may have their own house rules, so agree on the version you are playing before the game begins. A clear explanation at the table makes the experience friendlier for everyone.",
      ],
    },
    inlineImage: "/news-first-session-photo.png",
    inlineImageAlt: "A Mahjong player showing a tile to others at the table",
    quote: "The easiest way to learn a new Mahjong variation is one turn, one question and one shared game at a time.",
    secondSection: {
      heading: "Let the rhythm make sense through play",
      paragraphs: [
        "Watch how tiles are drawn and discarded, and give yourself time to see how a hand develops. Noticing the rhythm is often more helpful than trying to memorise every detail before your first game.",
        "A guided session can help you connect the rules to the decisions you actually make. As the patterns become familiar, the distinctive character of Taiwanese Mahjong starts to shine through.",
      ],
    },
  },
  {
    slug: "what-to-expect-from-your-first-mahjong-session",
    category: "For Beginners",
    date: "September 14, 2026",
    dateTime: "2026-09-14",
    title: "What to Expect from Your First Mahjong Session",
    author: editorialAuthor,
    excerpt: "A simple guide to the tiles, table and supportive learning experience awaiting first-time players.",
    image: "/news-first-session-photo.png",
    imageAlt: "A friendly Mahjong lesson with players gathered around the table",
    intro: "Your first Mahjong session is a chance to explore, not a test to pass. You will meet the tiles, learn the basic flow of a turn and start to see why so many people enjoy learning together.",
    firstSection: {
      heading: "Meet the table and the tiles",
      paragraphs: [
        "A session usually begins with the basics: the different tile groups, how a hand is arranged and the simple rhythm of drawing and discarding. You do not need to recognise every tile immediately.",
        "The most useful thing to bring is curiosity. Ask when something is unclear, watch how others approach a choice and give yourself permission to learn gradually.",
      ],
    },
    inlineImage: "/news-guided-play-photo.png",
    inlineImageAlt: "Mahjong learners enjoying a guided game together",
    quote: "You do not have to know the whole game to enjoy your first seat at the table.",
    secondSection: {
      heading: "Learn at your own pace",
      paragraphs: [
        "As you begin playing, the tiles become less abstract. A sequence you talked about earlier appears in your hand, and the reason behind a discard starts to make sense.",
        "Some turns will feel easy and others will raise new questions. Both are part of the learning experience. By the end of the session, you will have a clearer picture of the game and a few new ideas to take into your next one.",
      ],
    },
  },
  {
    slug: "how-to-read-the-table-and-plan-your-next-move",
    category: "Learning",
    date: "September 9, 2026",
    dateTime: "2026-09-09",
    title: "How to Read the Table and Plan Your Next Move",
    author: editorialAuthor,
    excerpt: "Learn to spot useful tiles, watch the changing table and make your next decision with confidence.",
    image: "/why-guided-play.jpg",
    imageAlt: "Players considering tiles during a Mahjong game",
    intro: "A Mahjong hand can look different after every turn. Learning to read the table is less about guessing what will happen next and more about noticing the useful clues already in front of you.",
    firstSection: {
      heading: "Look beyond your own hand",
      paragraphs: [
        "Start by checking the tiles you hold and the sets you might be building. Then look up: what has been discarded, and which tiles are still helping your plan? These simple observations can narrow down the choices that matter.",
        "You do not need to track everything at once. Choose one pattern to watch during a round and add more detail as your confidence grows.",
      ],
    },
    inlineImage: "/news-strategic-thinking-photo.png",
    inlineImageAlt: "A Mahjong player examining the tiles before the next move",
    quote: "The next move becomes clearer when you pause to notice what has changed.",
    secondSection: {
      heading: "Keep your plan flexible",
      paragraphs: [
        "A useful tile may arrive when you least expect it. Being willing to adjust your plan helps you make the most of a changing hand instead of waiting for only one perfect outcome.",
        "Over time, reading the table becomes a natural part of play. Each round gives you another chance to observe, decide and understand why a choice worked.",
      ],
    },
  },
  {
    slug: "a-beginners-guide-to-the-mahjong-tiles",
    category: "For Beginners",
    date: "September 3, 2026",
    dateTime: "2026-09-03",
    title: "A Beginner’s Guide to the Mahjong Tiles",
    author: editorialAuthor,
    excerpt: "Get familiar with the suits and special tiles before your first game begins.",
    image: "/why-variety.jpg",
    imageAlt: "A collection of Mahjong tiles showing different suits",
    intro: "The tiles are the first thing most new players notice. Their symbols might seem unfamiliar at first, but a little time spent recognising the main groups makes the rest of the game much more approachable.",
    firstSection: {
      heading: "Learn the groups one at a time",
      paragraphs: [
        "Begin with the numbered suits. Look for the patterns that distinguish one suit from another, then practise noticing the numbers within each group. You will also encounter honour tiles, which play a different role in the hand.",
        "There is no need to memorise every possible combination before you sit down. Recognising a few tiles quickly is already a helpful step toward following the game.",
      ],
    },
    inlineImage: "/news-taiwanese-mahjong-photo.png",
    inlineImageAlt: "Mahjong tiles set out during a friendly game",
    quote: "A tile that feels unfamiliar today can become an old friend after a few rounds.",
    secondSection: {
      heading: "Turn recognition into understanding",
      paragraphs: [
        "Once the tile groups start to feel familiar, notice how they work together in a hand. Watching a player build a set can make the meaning of a symbol much easier to remember.",
        "Keep asking questions, practise sorting a few tiles and enjoy the process. The more often you see the patterns in play, the more naturally you will read them.",
      ],
    },
  },
  {
    slug: "mahjong-etiquette-that-makes-every-game-better",
    category: "At the Table",
    date: "August 27, 2026",
    dateTime: "2026-08-27",
    title: "Mahjong Etiquette That Makes Every Game Better",
    author: editorialAuthor,
    excerpt: "A few thoughtful table habits can make each session more welcoming and enjoyable for everyone.",
    image: "/diff-2-etiquette.jpg",
    imageAlt: "Players taking turns during a Mahjong game",
    intro: "A welcoming Mahjong table is shaped by more than the rules. Small habits — giving others time, keeping the game moving and being considerate when someone is learning — can make every session better.",
    firstSection: {
      heading: "Make room for everyone to learn",
      paragraphs: [
        "Players arrive with different levels of experience. A patient explanation or a friendly reminder can help someone feel comfortable without slowing the enjoyment of the group.",
        "Listen when a question comes up, and agree on the rules you are using before play begins. Shared expectations prevent confusion and let everyone focus on the game.",
      ],
    },
    inlineImage: "/news-learning-together-photo.png",
    inlineImageAlt: "Mahjong tiles and tea set out for a relaxed game",
    quote: "The best table is one where everyone feels welcome to play another round.",
    secondSection: {
      heading: "Keep the atmosphere enjoyable",
      paragraphs: [
        "Take your turn with care, be mindful of other players and celebrate a good hand graciously — whether it is yours or someone else’s. A little courtesy goes a long way in a social game.",
        "Most importantly, remember why you gathered around the table. The shared experience, the conversations and the chance to learn together are all part of the pleasure of Mahjong.",
      ],
    },
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find(post => post.slug === slug);
}
