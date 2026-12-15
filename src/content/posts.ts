import type { Post } from "./types";

// Sample content. The people, places and events are made up.
export const posts: Post[] = [
  {
    slug: "the-long-way-to-the-bakery",
    title: "The long way to the bakery",
    excerpt:
      "The shop is six minutes from my door. For a month I refused to get there in under forty.",
    topic: "walking",
    author: "Marta Lind",
    date: "2026-12-03",
    body: [
      {
        type: "paragraph",
        text: "The bakery is six minutes from my front door if I turn left, cross at the lights and keep my head down. I had walked that line so often that I could no longer tell you what was on it. So in November I made one rule: I could still buy bread every morning, but I could not arrive in less than forty minutes.",
      },
      {
        type: "paragraph",
        text: "The first week was mostly a lesson in how few streets I knew. I kept running out of ideas at around the twenty-minute mark and circling the same park. By the second week I had started turning down anything that looked like a dead end, because about half of them were not.",
      },
      { type: "heading", text: "Dead ends are usually footpaths" },
      {
        type: "paragraph",
        text: "A street that ends for cars often carries on for people. Behind the garages on Orchard Row there is a gap in the wall just wide enough for a bicycle, and beyond it a set of steps I had lived beside for nine years. They come out next to a stream. I did not know we had a stream.",
      },
      {
        type: "paragraph",
        text: "I began to keep a list of the gaps. None of them were on the map on my phone, which is drawn for someone in a hurry and is quite right to leave them out.",
      },
      { type: "heading", text: "What changed after a month" },
      {
        type: "list",
        items: [
          "I know eleven ways to the bakery, and three of them avoid every main road.",
          "I have met four dogs and, less reliably, their owners.",
          "The bread is warm less often. It has been worth it.",
        ],
      },
      {
        type: "paragraph",
        text: "I have gone back to six minutes on weekdays. But I now choose the six minutes, which feels different from having no other idea of how to get there.",
      },
    ],
  },
  {
    slug: "draw-your-street-from-memory",
    title: "Draw your street from memory",
    excerpt:
      "All you need is a sheet of paper and ten minutes. The mistakes are the interesting part.",
    topic: "mapmaking",
    author: "Tomas Reyer",
    date: "2026-11-19",
    body: [
      {
        type: "paragraph",
        text: "Sit down somewhere you cannot see your street and draw it. Give yourself ten minutes and do not look anything up. Put in whatever comes to mind, in whatever order it comes.",
      },
      {
        type: "paragraph",
        text: "I have run this exercise with a dozen friends now. Nobody draws the same kind of map, and nobody draws an accurate one. That is why I like it.",
      },
      { type: "heading", text: "Read the mistakes" },
      {
        type: "paragraph",
        text: "When you are done, walk the street with the drawing in your hand. Mark what is missing, what is too big and what has moved. The things you drew too large tend to be the ones you care about. One friend gave a single plum tree as much room as a block of flats.",
      },
      {
        type: "paragraph",
        text: "The blanks are just as useful. Mine was a whole row of houses on the north side, which I pass every day while looking at the bus stop opposite.",
      },
      { type: "heading", text: "Then draw it again" },
      {
        type: "paragraph",
        text: "Make the second drawing the same evening. It will be more accurate and a little duller. Keep both of them: the second tells you about the street, and the first tells you about the person who lives there.",
      },
      {
        type: "list",
        items: [
          "Use a pen, so that you cannot tidy up as you go.",
          "Start from your own door and work outwards.",
          "Write names for things, even if you have to invent them.",
        ],
      },
    ],
  },
  {
    slug: "a-compass-is-enough",
    title: "A compass is enough, most days",
    excerpt:
      "I left my phone in the car and walked a ridge I half knew. Here is what I missed and what I didn’t.",
    topic: "field-kit",
    author: "Marta Lind",
    date: "2026-10-28",
    body: [
      {
        type: "paragraph",
        text: "The plan was modest. It was a ridge I had walked twice before, in clear weather, with a friend waiting at the far end who knew when to expect me. I took a paper map and a compass and left my phone in the glovebox.",
      },
      {
        type: "paragraph",
        text: "For the first hour I reached for my pocket at every junction. It took a while to notice that I was not lost at any of them. I only wanted to be told that I was right.",
      },
      { type: "heading", text: "Small checks, often" },
      {
        type: "paragraph",
        text: "Without a blue dot you have to ask better questions. Is the ground rising when the map says it should? Is the stream on my left? If I am where I think I am, what should I see in five minutes? Each answer is minor, but together they keep you on the line.",
      },
      {
        type: "pullQuote",
        text: "If I am where I think I am, what should I see in five minutes?",
      },
      { type: "heading", text: "When I would not do it" },
      {
        type: "paragraph",
        text: "I would not try this alone in fog, on ground I had never seen, or without someone knowing my route. A phone is a good safety tool, and mine goes back in the bag for anything serious. It just lives at the bottom of the bag now, switched off, under the sandwiches.",
      },
    ],
  },
  {
    slug: "what-to-leave-off-a-map",
    title: "What to leave off a map",
    excerpt:
      "My first map of the valley showed everything and helped no one. The fourth had nine things on it.",
    topic: "mapmaking",
    author: "Tomas Reyer",
    date: "2026-10-07",
    body: [
      {
        type: "paragraph",
        text: "The village hall asked for a map of the valley to pin up by the door, for visitors who wanted an afternoon walk. I spent three weekends on it and included every wall, barn, gate and spring that I could find.",
      },
      {
        type: "paragraph",
        text: "It was handsome, and it failed within the hour. I watched a couple study it for several minutes, then turn round and ask the caretaker which way the river was.",
      },
      { type: "heading", text: "Start with the question" },
      {
        type: "paragraph",
        text: "Visitors had one question: where can I walk and be back by four? Once I wrote that at the top of the page, most of my drawing had no reason to be there. The barns went first. The springs hurt more.",
      },
      { type: "heading", text: "Nine things" },
      {
        type: "paragraph",
        text: "The version on the wall today shows the hall, the river, two bridges, the church, three paths and the pub. Each path has a time written next to it instead of a distance, because nobody had ever asked me how many metres it was.",
      },
      {
        type: "list",
        items: [
          "Write down the one question the map should answer.",
          "Remove anything that does not help to answer it.",
          "Hand it to a stranger and say nothing.",
        ],
      },
      {
        type: "paragraph",
        text: "I still have the first version. It hangs in my kitchen, where the only visitor is me and the question is different.",
      },
    ],
  },
  {
    slug: "walking-in-the-rain-on-purpose",
    title: "Walking in the rain, on purpose",
    excerpt:
      "Everyone else goes home, the colours come up, and the paths show you where the water wants to go.",
    topic: "walking",
    author: "Marta Lind",
    date: "2026-09-15",
    body: [
      {
        type: "paragraph",
        text: "I used to check the forecast to find out when I could go out. Now, if the rain is steady and there is no thunder about, I check it to find out when everyone else will stay in.",
      },
      {
        type: "paragraph",
        text: "A wet wood is a different place. Bark that looked grey on Sunday turns out to be green and rust. Sounds close in. You can smell the path before you see it.",
      },
      {
        type: "pullQuote",
        text: "Whoever made it had wet feet and paid attention.",
      },
      { type: "heading", text: "Follow the water" },
      {
        type: "paragraph",
        text: "Rain is also the best surveyor I know. Ground that looked flat reveals its slopes as soon as water begins to move across it. After an hour you can see why the old track bends where it does: whoever made it had wet feet and paid attention.",
      },
      { type: "heading", text: "Being comfortable enough" },
      {
        type: "paragraph",
        text: "You will get wet, so plan for being warm and not for being dry. I bring a wool layer, a flask and a spare pair of socks in a bag that really does close. I turn back while I am still enjoying myself, which is always earlier than I would like.",
      },
    ],
  },
  {
    slug: "the-notebook-that-survived",
    title: "The notebook that survived",
    excerpt:
      "Two seasons and one river later, some notes on keeping notes outdoors.",
    topic: "field-kit",
    author: "Tomas Reyer",
    date: "2026-08-22",
    body: [
      {
        type: "paragraph",
        text: "I have ruined five notebooks outdoors. Two drowned, one was eaten by a goat, and two were so nice that I never dared to write in them. The sixth has lasted two seasons, so I have earned an opinion.",
      },
      { type: "heading", text: "Small, plain and stitched" },
      {
        type: "paragraph",
        text: "It fits in a chest pocket, so it is at hand when something happens. The pages are blank, because half of what I put down is drawings. They are stitched in, because glue gives up in the cold. It cost less than lunch, and I think that matters most: I am not careful with it.",
      },
      { type: "heading", text: "Pencil, always" },
      {
        type: "paragraph",
        text: "Ink runs, and pens stop when they are cold or upside down. A short pencil does neither. When the notebook went into the river with me in April, I dried it on a radiator and every word was still there, including the one I had written just before I slipped.",
      },
      { type: "heading", text: "What I write down" },
      {
        type: "list",
        items: [
          "The time and the place, at the top of every page.",
          "One thing I can hear.",
          "Anything I would have photographed, drawn badly instead.",
        ],
      },
      {
        type: "paragraph",
        text: "I rarely read the notes again. Writing them is what makes me stop and look, and the walk is better for it.",
      },
    ],
  },
];
