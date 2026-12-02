export type NewsStory = {
  slug: string;
  title: string;
  category: string;
  date: string;
  dateTime: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const featuredStory: NewsStory = {
  slug: "focus-confidence-and-connection",
  title: "What Mahjong Teaches Us About Focus, Confidence and Connection",
  category: "Community",
  date: "October 21, 2026",
  dateTime: "2026-10-21",
  image: "/news-featured-community-photo.png",
  imageAlt: "Players enjoying a game of Mahjong together around a green table",
  sections: [
    {
      heading: "Beyond a winning hand",
      paragraphs: [
        "Every Mahjong game offers more than a chance to complete a hand. Around the table, players practise paying attention, adapting to change and sharing a meaningful moment with the people beside them.",
        "It is a game of small decisions. A tile is drawn, the table shifts and a new possibility appears. Learning to pause and notice those changes helps players feel more present and more confident with every turn.",
      ],
    },
    {
      heading: "A little focus goes a long way",
      paragraphs: [
        "Mahjong invites you to observe the tiles in front of you while staying aware of the game as it unfolds. You might spot a pattern you missed a moment ago or rethink a plan when the next tile arrives. That gentle rhythm of attention makes each session a fresh learning experience.",
        "There is no need to know every answer at once. Taking your time, asking a question and trying a new approach are all part of becoming comfortable at the table.",
      ],
    },
    {
      heading: "Confidence grows together",
      paragraphs: [
        "The best learning moments often happen between turns: a helpful explanation, a shared laugh or the relief of finally recognising a familiar hand. Guided play gives everyone room to practise without pressure and to celebrate progress, however small.",
        "That is what makes a Mahjong table special. Alongside strategy and skill, it creates space for conversation, connection and friendships that last beyond the game.",
      ],
    },
  ],
};

export const relatedStories: NewsStory[] = [
  {
    slug: "little-rituals-that-make-game-day-special",
    title: "Little Rituals That Make Game Day Special",
    category: "Community",
    date: "October 12, 2026",
    dateTime: "2026-10-12",
    image: "/news-social-playday-photo.png",
    imageAlt: "Friends enjoying a social Mahjong game together",
    sections: [
      {
        heading: "A warm welcome to the table",
        paragraphs: [
          "A good game day begins before the first tile is drawn. Finding a comfortable seat, greeting the other players and taking a moment to settle in can make the table feel welcoming to everyone.",
          "Some groups enjoy tea and a little conversation before play. Others like to review the rules they will use. These small rituals set an easy pace for the game ahead.",
        ],
      },
      {
        heading: "Make each round enjoyable",
        paragraphs: [
          "A friendly explanation between turns or a moment to admire a clever hand can become part of the tradition. The game moves along, but no one needs to feel rushed.",
          "These simple habits help players leave the table looking forward to the next game.",
        ],
      },
    ],
  },
  {
    slug: "finding-your-mahjong-table",
    title: "Finding Your Mahjong Table",
    category: "Community",
    date: "September 20, 2026",
    dateTime: "2026-09-20",
    image: "/news-learning-together-photo.png",
    imageAlt: "A Mahjong table set for a friendly game with tea",
    sections: [
      {
        heading: "There is room for every player",
        paragraphs: [
          "A Mahjong table can bring together people with different backgrounds and levels of experience. Finding the right one often starts with a shared wish to play, learn and enjoy the company.",
          "For a new player, a welcoming group makes it easier to ask questions. For a returning player, a familiar table offers space to practise and reconnect.",
        ],
      },
      {
        heading: "Come back for the connection",
        paragraphs: [
          "A regular game turns familiar faces into friends. Stories are shared between turns, and everyone has a reason to celebrate small improvements.",
          "That sense of belonging is part of what makes a table feel like your own.",
        ],
      },
    ],
  },
  {
    slug: "beginner-mahjong-practice-checklist",
    title: "A Beginner’s Mahjong Practice Checklist",
    category: "Learning",
    date: "October 5, 2026",
    dateTime: "2026-10-05",
    image: "/news-guided-play-photo.png",
    imageAlt: "Players learning around a Mahjong table",
    sections: [
      {
        heading: "Start with the basics",
        paragraphs: [
          "A short practice session can be useful even when you do not have time for a full game. Sort the tiles into groups, name a few patterns and remind yourself how a turn flows.",
          "Keep the goal small enough to enjoy. Recognising one suit more quickly or remembering a new combination is already progress.",
        ],
      },
      {
        heading: "Bring your questions to the table",
        paragraphs: [
          "Write down anything that felt confusing during your last game. A question about a discard or a particular tile can become a helpful conversation at your next session.",
          "Practising a little at a time builds familiarity without taking away the fun of learning through play.",
        ],
      },
    ],
  },
  {
    slug: "what-mahjong-teaches-about-teamwork",
    title: "What Mahjong Can Teach About Teamwork",
    category: "Insights",
    date: "September 28, 2026",
    dateTime: "2026-09-28",
    image: "/news-strategic-thinking-photo.png",
    imageAlt: "A player choosing a tile during a Mahjong game",
    sections: [
      {
        heading: "Pay attention to the whole table",
        paragraphs: [
          "Mahjong asks players to think about their own hand while noticing what is happening around them. A decision is easier to understand when you listen, observe and stay open to new information.",
          "The same habits can make conversations with a team more thoughtful. Different perspectives help everyone see possibilities they might have missed alone.",
        ],
      },
      {
        heading: "Leave space for another approach",
        paragraphs: [
          "There is often more than one way to build a hand. At the table, sharing an idea or explaining a choice can open up a useful discussion.",
          "That spirit of curiosity makes both a game and a group stronger.",
        ],
      },
    ],
  },
  {
    slug: "symbols-behind-mahjong-tiles",
    title: "The Symbols Behind Mahjong Tiles",
    category: "Game Guides",
    date: "September 14, 2026",
    dateTime: "2026-09-14",
    image: "/news-taiwanese-mahjong-photo.png",
    imageAlt: "Mahjong tiles arranged on a green table",
    sections: [
      {
        heading: "Patterns you can recognise",
        paragraphs: [
          "Mahjong tiles are full of shapes, colours and symbols. Looking closely at the numbered suits is a simple way to begin recognising what each tile means.",
          "Start with one group, then move to the next. As the patterns become familiar, sorting and reading a hand becomes easier.",
        ],
      },
      {
        heading: "Learn through the game",
        paragraphs: [
          "A symbol is easier to remember when you see it used in a real hand. Watch how tiles are grouped and ask about any design you do not recognise.",
          "Little by little, the tiles begin to tell a story you can follow.",
        ],
      },
    ],
  },
  {
    slug: "making-the-most-of-a-mahjong-meetup",
    title: "Making the Most of a Mahjong Meetup",
    category: "For Beginners",
    date: "September 9, 2026",
    dateTime: "2026-09-09",
    image: "/news-first-session-photo.png",
    imageAlt: "A player showing a Mahjong tile during a friendly lesson",
    sections: [
      {
        heading: "Arrive ready to enjoy yourself",
        paragraphs: [
          "A Mahjong meetup is a chance to spend time with people who enjoy the game. You can come with a question, a goal for your next hand or simply an interest in meeting other players.",
          "If you are new, let the table know what you have learned so far. A little context helps everyone find a comfortable pace.",
        ],
      },
      {
        heading: "Take something away from every game",
        paragraphs: [
          "Between rounds, notice one decision you would like to try again. Asking about it can turn a small moment into a useful lesson.",
          "The people you meet and the ideas you exchange are as much a part of the day as the tiles themselves.",
        ],
      },
    ],
  },
];

export const compactStories: NewsStory[] = [
  {
    slug: "mahjong-table-traditions-around-the-world",
    title: "Mahjong Table Traditions Around the World",
    category: "Culture",
    date: "October 16, 2026",
    dateTime: "2026-10-16",
    image: "/news-taiwanese-mahjong-photo.png",
    imageAlt: "Friends sharing a Mahjong game around a table",
    sections: [
      {
        heading: "A game with many familiar rituals",
        paragraphs: [
          "Mahjong tables can feel different from one group to another. Some players begin with a quiet shuffle, while others start with conversation and a reminder of the rules they share.",
          "Those little rituals help set the tone for a welcoming game, whatever variation is being played.",
        ],
      },
      {
        heading: "Make the table your own",
        paragraphs: [
          "Agreeing on a style of play and making space for questions helps everyone settle in. The details may change, but the pleasure of spending time around the tiles remains.",
          "A shared tradition can be as simple as inviting someone new to take a seat.",
        ],
      },
    ],
  },
  {
    slug: "a-closer-look-at-mahjong-tile-designs",
    title: "A Closer Look at Mahjong Tile Designs",
    category: "Behind the Tiles",
    date: "October 9, 2026",
    dateTime: "2026-10-09",
    image: "/why-variety.jpg",
    imageAlt: "Close-up of Mahjong tiles showing different symbols",
    sections: [
      {
        heading: "More than a set of symbols",
        paragraphs: [
          "The patterns on Mahjong tiles invite a closer look. Colours, shapes and repeated motifs give each group of tiles its own character.",
          "For a beginner, noticing these visual details is a useful first step toward recognising a hand at a glance.",
        ],
      },
      {
        heading: "Let recognition grow through play",
        paragraphs: [
          "Sorting tiles and seeing them used in a game makes the designs easier to remember. A pattern that once felt unfamiliar can soon become a helpful clue.",
          "The more you handle the tiles, the more their distinctive details start to feel familiar.",
        ],
      },
    ],
  },
  {
    slug: "inside-a-friendly-mahjong-practice-circle",
    title: "Inside a Friendly Mahjong Practice Circle",
    category: "Community",
    date: "October 2, 2026",
    dateTime: "2026-10-02",
    image: "/news-guided-play-photo.png",
    imageAlt: "Players learning Mahjong together at a practice table",
    sections: [
      {
        heading: "Practice without pressure",
        paragraphs: [
          "A practice circle offers room to pause, ask a question and talk through a decision. Players can try a new idea without worrying about getting every move right.",
          "That relaxed atmosphere helps everyone notice a little more with each round.",
        ],
      },
      {
        heading: "Learn from the people around you",
        paragraphs: [
          "Watching another player build a hand can reveal an approach you had not considered. Explaining your own choice can be just as helpful.",
          "The best practice circles turn small discoveries into a shared experience.",
        ],
      },
    ],
  },
  {
    slug: "small-wins-at-the-mahjong-table",
    title: "Small Wins at the Mahjong Table",
    category: "Learning",
    date: "September 24, 2026",
    dateTime: "2026-09-24",
    image: "/news-first-session-photo.png",
    imageAlt: "Mahjong learners smiling around a game table",
    sections: [
      {
        heading: "Notice how far you have come",
        paragraphs: [
          "Not every satisfying moment comes from completing a hand. Recognising a tile quickly or understanding a choice you once found confusing is worth celebrating too.",
          "These small wins are easy to miss when you focus only on the final result.",
        ],
      },
      {
        heading: "Carry the lesson into your next game",
        paragraphs: [
          "After a session, think of one moment that made more sense than it did before. Bring that observation back to the table the next time you play.",
          "A collection of small improvements can become a confident, enjoyable way to play.",
        ],
      },
    ],
  },
  {
    slug: "a-fresh-perspective-on-mahjong-night",
    title: "A Fresh Perspective on Mahjong Night",
    category: "Social Play",
    date: "September 17, 2026",
    dateTime: "2026-09-17",
    image: "/news-social-playday-photo.png",
    imageAlt: "Friends enjoying an evening game of Mahjong",
    sections: [
      {
        heading: "Make room for something new",
        paragraphs: [
          "A Mahjong night can be more than another game on the calendar. Changing the mix of players or trying a different way to practise can make familiar tiles feel fresh again.",
          "A relaxed table gives everyone a chance to share ideas, ask questions and enjoy the company as much as the game.",
        ],
      },
      {
        heading: "Keep the spirit of play",
        paragraphs: [
          "Whether you are learning a new pattern or simply catching up between rounds, the best sessions leave space for curiosity and conversation.",
          "That easy balance of learning and connection is a good reason to look forward to the next Mahjong night.",
        ],
      },
    ],
  },
  {
    slug: "finding-joy-in-the-first-few-tiles",
    title: "Finding Joy in the First Few Tiles",
    category: "Learning",
    date: "September 12, 2026",
    dateTime: "2026-09-12",
    image: "/news-first-session-photo.png",
    imageAlt: "Players sharing a first Mahjong lesson",
    sections: [
      {
        heading: "Start with curiosity",
        paragraphs: [
          "A first game is full of small discoveries. Recognising one familiar tile or understanding a new pattern can make the whole table feel more inviting.",
          "There is no need to learn everything in a single sitting. The pleasure often comes from noticing what makes a little more sense than it did before.",
        ],
      },
      {
        heading: "Enjoy each new step",
        paragraphs: [
          "Ask a question, try a move and see where the next tile takes you. Every turn offers another chance to learn.",
          "Those first few moments can grow into a lasting enjoyment of the game.",
        ],
      },
    ],
  },
  {
    slug: "sharing-stories-between-mahjong-rounds",
    title: "Sharing Stories Between Mahjong Rounds",
    category: "Community",
    date: "September 7, 2026",
    dateTime: "2026-09-07",
    image: "/news-social-playday-photo.png",
    imageAlt: "Friends talking around a Mahjong table",
    sections: [
      {
        heading: "The conversation is part of the game",
        paragraphs: [
          "A Mahjong table brings people together for more than the tiles. Between rounds, a quick story or shared laugh can be just as memorable as a winning hand.",
          "Those conversations make it easier for new and familiar faces to feel at home together.",
        ],
      },
      {
        heading: "A reason to return",
        paragraphs: [
          "When people enjoy one another's company, a regular game becomes something to look forward to.",
          "The friendships built between rounds are part of what makes Mahjong a social tradition.",
        ],
      },
    ],
  },
  {
    slug: "an-afternoon-of-tiles-and-tea",
    title: "An Afternoon of Tiles and Tea",
    category: "Social Play",
    date: "August 31, 2026",
    dateTime: "2026-08-31",
    image: "/news-learning-together-photo.png",
    imageAlt: "Mahjong tiles and tea ready for a friendly gathering",
    sections: [
      {
        heading: "Settle in and play",
        paragraphs: [
          "A relaxed afternoon around the table gives players time to catch up and enjoy the rhythm of the game. A cup of tea, familiar tiles and good company can be all you need.",
          "Without a rush, there is room to notice a new idea or ask about an unfamiliar hand.",
        ],
      },
      {
        heading: "The little things stay with us",
        paragraphs: [
          "Some of the best Mahjong memories are made in ordinary moments: a kind explanation, a surprising tile or a shared laugh.",
          "Those small details can turn an afternoon game into a tradition worth keeping.",
        ],
      },
    ],
  },
  {
    slug: "fresh-ways-to-see-your-next-hand",
    title: "Fresh Ways to See Your Next Hand",
    category: "Strategy",
    date: "August 25, 2026",
    dateTime: "2026-08-25",
    image: "/news-strategic-thinking-photo.png",
    imageAlt: "A player taking a thoughtful look at a Mahjong tile",
    sections: [
      {
        heading: "Pause and look again",
        paragraphs: [
          "A hand can change direction with a single draw. Taking a moment to reconsider your options may reveal a pattern you had not noticed before.",
          "An open mind makes it easier to let go of a plan that no longer fits the tiles in front of you.",
        ],
      },
      {
        heading: "Learn from each choice",
        paragraphs: [
          "Whether a move works or not, it offers something to think about in the next round.",
          "The more often you practise noticing and adjusting, the more natural those decisions begin to feel.",
        ],
      },
    ],
  },
];

export function getNewsStory(slug: string) {
  return [featuredStory, ...compactStories, ...relatedStories].find(story => story.slug === slug);
}
