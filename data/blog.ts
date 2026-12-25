import type { FaqItem } from "@/types";
import type { Caption } from "@/lib/caption-styles";

export interface BlogImage {
  /** Path under /public. */
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface BlogPost {
  slug: string;
  /** Title tag without the brand suffix (the layout template adds it). */
  title: string;
  description: string;
  h1: string;
  /** ISO dates (YYYY-MM-DD). */
  datePublished: string;
  dateModified: string;
  /** Author slug from data/authors.ts. */
  author: string;
  image: BlogImage;
  /** Short summary shown on the blog index. */
  excerpt: string;
  faqs: FaqItem[];
}

export interface CaptionGroup {
  id: string;
  heading: string;
  intro?: string;
  captions: Caption[];
}

/**
 * Caption lists for /blog/instagram-captions. Kept as data so tests can check the
 * headline count ("150") against the real number of captions.
 */
export const instagramCaptionGroups: CaptionGroup[] = [
  {
    id: "short",
    heading: "Short Instagram captions",
    intro: "For when the photo does the talking.",
    captions: [
      "Just vibing.",
      "Mood: unbothered.",
      "Plot twist: I'm happy.",
      "Today was a good day.",
      "Main character energy.",
      "No caption needed.",
      "Soft launch of my weekend.",
      "Here for a good time.",
      "Sunday reset.",
      "Living, not just existing.",
      "Off the grid.",
      "Small moments, big feelings.",
      "Pov: you're happy.",
      "Out of office.",
      "This is the sign.",
    ],
  },
  {
    id: "aesthetic",
    heading: "Aesthetic Instagram captions",
    intro: "Calm, dreamy lines that pair well with cursive or small caps fonts.",
    captions: [
      { text: "golden hour thoughts", style: "bold-script" },
      "collecting moments, not things",
      "☾ soft light, slow days ☽",
      "a little bit of magic in the ordinary",
      { text: "less noise, more peace", style: "tiny-caps" },
      "painting my days in pastel",
      "where the sky meets my daydreams",
      { text: "slow mornings are my favorite", style: "italic-sans" },
      "the sun always knows how to find me",
      "soft heart, clear mind",
      "quiet places, loud thoughts",
      "✧ chasing light ✧",
      "clouds in my coffee, stars in my eyes",
      "blooming in my own season",
      "some days feel like a film",
    ],
  },
  {
    id: "selfies",
    heading: "Instagram captions for selfies",
    captions: [
      "Felt cute, might not delete.",
      "Me, myself and good lighting.",
      "Just me being me.",
      "Confidence level: selfie with no filter.",
      "Serving looks and good vibes.",
      "Caught myself smiling again.",
      "Self-love looks good on me.",
      "Hi, it's me again.",
      "Smile, it's free.",
      "Main character, side angle.",
      "Glow on, worries off.",
      "Not a phase, just my face.",
      "Wearing my favorite accessory: a smile.",
      "Proof I left the house.",
      "Rare sighting: me, ready on time.",
    ],
  },
  {
    id: "cute",
    heading: "Cute Instagram captions",
    captions: [
      "♡ sweet like strawberry milk ♡",
      "Sprinkling kindness everywhere I go.",
      "Happiness looks good on everyone.",
      "Cuteness overload, sorry not sorry.",
      "Teddy bear hugs only.",
      "My heart is full and so is my camera roll.",
      "Life's better with sprinkles on top.",
      "Little things, big smiles.",
      "Sunshine in human form.",
      "Warm hugs and happy thoughts.",
      "Cotton candy skies and good days.",
      "Pinky promise this is a good one.",
      "Bubbly by nature.",
      { text: "stay sweet", style: "circled" },
      "Soft, sweet and a little bit extra.",
    ],
  },
  {
    id: "funny",
    heading: "Funny Instagram captions",
    captions: [
      "I'm not lazy, I'm on energy-saving mode.",
      "My bed and I are in a committed relationship.",
      "I came, I saw, I forgot why I came.",
      "Running on caffeine and chaos.",
      "If you're reading this, it's too late. You've seen my photo.",
      "Professional overthinker, amateur everything else.",
      "I'd agree with you, but then we'd both be wrong.",
      "Adulting is just Googling things all day.",
      "I put the \"pro\" in procrastinate.",
      "My hobbies include eating and napping. Sometimes both.",
      "Mentally I'm already on vacation.",
      "I followed my heart and it led me to the fridge.",
      "Weekend loading... please wait.",
      "Doing my best, which is honestly not much.",
      "Me pretending to have my life together.",
    ],
  },
  {
    id: "friends",
    heading: "Instagram captions for friends",
    captions: [
      "Friends who slay together, stay together.",
      "My favorite people in one frame.",
      "Real ones only.",
      "We don't need a reason, just a camera.",
      "Partners in crime, minus the crime.",
      "Same chaos, different day.",
      "Good times and crazy friends make the best memories.",
      "The group chat, but make it real life.",
      "Thanks for being my unpaid therapists.",
      "Laughing until it hurts, as usual.",
      "Life's better with these weirdos.",
      "Proof we actually made plans and kept them.",
      "Squad goals, achieved.",
      "Old friends, new memories.",
      "Tag the friend who'd join me for this.",
    ],
  },
  {
    id: "travel",
    heading: "Travel captions for Instagram",
    captions: [
      "✈︎ Out of office, into the world.",
      "Collecting passport stamps and sunsets.",
      "Wander often, wonder always.",
      "New city, same me, better views.",
      "Lost in the right direction.",
      "Salt in the air, sand in my hair.",
      "Mountains are calling and I picked up.",
      "Take only memories, leave only footprints.",
      "Jet lag is worth it.",
      "Adventure looks good on me.",
      "This view never gets old.",
      { text: "Home is wherever I'm happy", style: "italic-sans" },
      "Running away for the weekend.",
      "Road trip playlist: loading.",
      "Postcards from somewhere beautiful.",
    ],
  },
  {
    id: "food",
    heading: "Food captions for Instagram",
    captions: [
      "First we eat, then we do everything else.",
      "Calories don't count on weekends.",
      "Brunch is my love language.",
      "This plate deserved a photoshoot.",
      "Good food, good mood.",
      "Life happens, coffee helps.",
      "Pizza is always the answer.",
      "Eat well, travel often.",
      "Dessert first, questions later.",
      "I'm into fitness: fitness whole pizza in my mouth.",
      "Foodie by heart, chef by accident.",
      "Taste the moment.",
      "Fueled by tacos and good intentions.",
      "Sharing is caring, but not this one.",
      "Phone eats first.",
    ],
  },
  {
    id: "confident",
    heading: "Confident and bold Instagram captions",
    captions: [
      { text: "Bet on yourself.", style: "bold-sans" },
      "Built different.",
      "Doing it for me.",
      "Not perfect, just unstoppable.",
      "Watch me glow up.",
      "Quiet grind, loud results.",
      "My vibe speaks for itself.",
      "Proving myself right.",
      "Less talk, more action.",
      "I am my own competition.",
      "Confidence is my best outfit.",
      "Started from scratch, still building.",
      "Know your worth, then add tax.",
      "Not lucky, just prepared.",
      "Making moves in silence.",
    ],
  },
  {
    id: "birthday",
    heading: "Birthday captions for Instagram",
    captions: [
      "Another trip around the sun ☀︎",
      "Level up: unlocked.",
      "Birthday mood: grateful and full of cake.",
      "Officially a year wiser. Allegedly.",
      "Born to celebrate.",
      "Make a wish and eat the cake.",
      "🎂 My day, my rules, my cake.",
      "New age, same energy.",
      "Cheers to me and another great year.",
      "Older, wiser and still the life of the party.",
      "Growing up is optional. Cake is not.",
      "Thank you for all the birthday love.",
      "Starting this year with a smile.",
      "Birthday girl, behaving accordingly.",
      "Birthday boy, cake supervisor.",
    ],
  },
];

export const instagramCaptionCount = instagramCaptionGroups.reduce((n, g) => n + g.captions.length, 0);

/**
 * Bio lists for /blog/instagram-bio-fonts. Kept as data so tests can check the headline count
 * against the real number of bios and that every bio fits Instagram's 150-character limit.
 */
export const instagramBioGroups: CaptionGroup[] = [
  {
    id: "short-bios",
    heading: "Short Instagram bios",
    intro: "A few words that say a lot. They leave room for a link or a line about what you do.",
    captions: [
      "Living, learning, growing.",
      "Coffee first, then the world.",
      "Probably outside.",
      "Making memories, one day at a time.",
      "Here for the good stuff.",
      "Simple, but significant.",
      "Work in progress.",
      "Not for everyone, and that's okay.",
      "Collecting sunsets and stories.",
      "Dreamer with a to-do list.",
      "Kind heart, fierce mind.",
      "Less perfection, more authenticity.",
    ],
  },
  {
    id: "aesthetic-bios",
    heading: "Aesthetic Instagram bios",
    intro: "Soft, dreamy lines that look lovely in cursive or small caps.",
    captions: [
      "✧ chasing golden hours ✧",
      { text: "soft soul, wild heart", style: "bold-script" },
      "☾ moon child ☽",
      "lost in daydreams & coffee shops",
      { text: "slow living, deep breathing", style: "tiny-caps" },
      "made of stardust and late-night thoughts",
      "⋆ calm mind, warm heart ⋆",
      "❀ blooming quietly ❀",
      "vintage soul in a modern world",
      { text: "dreaming in film photos", style: "italic-sans" },
      "sea breeze & soft playlists",
      "finding beauty in ordinary days",
    ],
  },
  {
    id: "cute-bios",
    heading: "Cute Instagram bios",
    captions: [
      "♡ spreading good vibes only ♡",
      "Sweeter than cotton candy.",
      "Powered by snacks and smiles.",
      "Small human, big heart.",
      "Professional hugger.",
      "Collector of cute mugs.",
      "Sunshine mixed with a little hurricane.",
      { text: "little miss sunshine", style: "circled" },
      "Cats, coffee and cozy blankets.",
      "Bubble tea enthusiast.",
      "Happy heart, happy life.",
      "Smiling is my favorite exercise.",
    ],
  },
  {
    id: "funny-bios",
    heading: "Funny Instagram bios",
    captions: [
      "Professional nap taker.",
      "I followed my dreams. They led me back to bed.",
      "Fluent in sarcasm and memes.",
      "Here to pet your dog.",
      "My diet starts tomorrow. Every day.",
      "Probably thinking about food.",
      "Just a human who needs more sleep.",
      "Instagram is my diary, but with filters.",
      "Out of order until coffee.",
      "Expert at starting things.",
      "Running late since birth.",
      "Part-time genius, full-time snacker.",
    ],
  },
  {
    id: "attitude-bios",
    heading: "Attitude and confident Instagram bios",
    captions: [
      { text: "Born to stand out.", style: "bold-sans" },
      "I'm not for everyone.",
      "Quiet, but deadly focused.",
      "Self-made and still making.",
      "Hustle in silence.",
      "My life, my rules.",
      "Too busy building my dreams.",
      "Allergic to average.",
      "Writing my own story.",
      "Proof that hard work pays.",
      "Kindness is my strength, not my weakness.",
      "Leveling up quietly.",
    ],
  },
  {
    id: "girls-bios",
    heading: "Instagram bios for girls",
    captions: [
      "Girl with a vision and a plan.",
      "She believed she could, so she did.",
      "Pretty in pink, powerful in mind.",
      "Princess by day, boss by night.",
      "Lipstick, laughter and lots of coffee.",
      { text: "queen of my own world", style: "bold-script" },
      "Brave, bold and a little bit wild.",
      "Small-town girl with big-city dreams.",
      "Strong women lift each other up.",
      "Sugar, spice and everything nice.",
      "Glitter on my heart, fire in my soul.",
      "Living my fairytale, one chapter at a time.",
    ],
  },
  {
    id: "boys-bios",
    heading: "Instagram bios for boys",
    captions: [
      "Gym. Grind. Repeat.",
      { text: "Born to win.", style: "bold-fraktur" },
      "Gamer by night, dreamer by day.",
      "Football, friends and family.",
      "Chasing goals, not people.",
      "Car lover and coffee addict.",
      "Built from struggles.",
      "Calm mind, strong heart.",
      "Living life one level at a time.",
      "King of my own story.",
      "Too focused to fall behind.",
      "Simple guy, big dreams.",
    ],
  },
  {
    id: "travel-bios",
    heading: "Travel Instagram bios",
    captions: [
      "Passport full, heart fuller.",
      "Exploring one city at a time.",
      "Wanderlust and city dust.",
      "Next stop: everywhere.",
      "Living out of a suitcase.",
      "Mountains over malls.",
      "Beach hair, don't care.",
      "Born to travel, forced to work.",
      "Collecting stamps, not things.",
      "Sunsets around the world.",
      "Catch flights, not feelings.",
      "Home is where my backpack is.",
    ],
  },
  {
    id: "business-bios",
    heading: "Instagram bios for creators and small businesses",
    intro: "Say what you do and what people should do next. Keep the words people search for in plain text.",
    captions: [
      "Handmade with love | DM to order",
      "Content creator | Coffee lover | Dreamer",
      "Helping you look and feel your best",
      "Photographer capturing real moments",
      "Baking happiness daily | Orders open",
      "Fitness coach | Your progress is my goal",
      "Small business, big heart",
      "Turning ideas into art",
      "New drops every Friday",
      "Makeup artist | Bookings in DM",
      "Digital creator sharing daily tips",
      "Shop the link below ⇣",
    ],
  },
  {
    id: "quote-bios",
    heading: "Meaningful quote bios for Instagram",
    captions: [
      "Be the energy you want to attract.",
      "Every day is a second chance.",
      "Progress over perfection.",
      "Do what makes your soul shine.",
      "Stars can't shine without darkness.",
      "Choose kindness, always.",
      "The best is yet to come.",
      "Dream big, start small.",
      "Inhale courage, exhale fear.",
      "Bloom where you are planted.",
      "Happiness is homemade.",
      "Fall seven times, stand up eight.",
    ],
  },
];

export const instagramBioCount = instagramBioGroups.reduce((n, g) => n + g.captions.length, 0);

/**
 * Name lists for /blog/pubg-names. Kept as data so tests can check the headline count and that
 * every name stays within PUBG Mobile's name length (14 characters at the time of writing).
 */
export const pubgNameGroups: CaptionGroup[] = [
  {
    id: "cool-names",
    heading: "Cool PUBG names",
    intro: "Strong, simple names that look great in bold or gothic letters.",
    captions: [
      { text: "Shadow Hunter", style: "bold-fraktur" },
      "Night Wolf",
      "Ghost Walker",
      "Dark Falcon",
      "Iron Storm",
      "Blaze Runner",
      "Frost Bite",
      "Toxic Strike",
      "Thunder Fang",
      "Rogue Spirit",
    ],
  },
  {
    id: "symbol-names",
    heading: "Stylish PUBG names with symbols",
    intro: "Symbols like ꧁꧂, 亗 and ☠ frame your name. Test them in the rename box, since not every symbol is accepted.",
    captions: [
      { text: "꧁Ghost꧂", style: "bold-script" },
      "亗Rex亗",
      "×͜×Savage",
      "么Sniper么",
      "꧁༺Legend༻꧂",
      "☠Reaper☠",
      "★Phantom★",
      "彡Storm彡",
      "『Hunter』",
      "⚔Warrior⚔",
    ],
  },
  {
    id: "boys-names",
    heading: "PUBG names for boys",
    captions: [
      "King Slayer",
      "Alpha Boy",
      "Lone Wolf",
      "Mr Savage",
      "Beast Mode",
      "Captain Rush",
      "Boss Hunter",
      "Bad Boy",
      "Rocky Rider",
      "Danger Boy",
    ],
  },
  {
    id: "girls-names",
    heading: "PUBG names for girls",
    captions: [
      "Queen Bee",
      "Pink Sniper",
      "Angel Rush",
      "Miss Deadly",
      "Lady Ghost",
      { text: "Bullet Queen", style: "bold-script" },
      "Cherry Bomb",
      "Princess Ace",
      "Wild Rose",
      "Sweet Venom",
    ],
  },
  {
    id: "pro-names",
    heading: "Pro PUBG names",
    intro: "For players who drop hot and play for the win.",
    captions: [
      "Headshot King",
      "One Tap",
      "Clutch Master",
      "Rush Gamer",
      "Zone Hunter",
      "Silent Killer",
      "Final Circle",
      "No Mercy",
      "Chicken Hunter",
      "Pro Looter",
    ],
  },
  {
    id: "funny-names",
    heading: "Funny PUBG names",
    captions: [
      "Noob Master",
      "Pan Warrior",
      "Lag Master",
      "Camper Uncle",
      "Loot Goblin",
      "Bush Ninja",
      "Frying Pan",
      "Ping 999",
      "Bot Slayer",
      "Lucky Noob",
    ],
  },
  {
    id: "clan-names",
    heading: "PUBG clan and squad names",
    intro: "Names for your clan or squad chat. Clan names have their own limits, so check the length in game.",
    captions: [
      "Death Squad",
      "Night Raiders",
      "Royal Snipers",
      "Alpha Legion",
      "Toxic Gang",
      "Ghost Army",
      "Iron Wolves",
      "Black Hawks",
      "Red Devils",
      "Storm Riders",
    ],
  },
  {
    id: "short-names",
    heading: "Short PUBG names",
    intro: "Short names leave room for symbols and are easy for teammates to call out.",
    captions: [
      { text: "Ace", style: "circled" },
      "Zed",
      "Fury",
      "Nova",
      "Hex",
      "Jinx",
      "Kai",
      "Blitz",
      "Onyx",
      "Zero",
    ],
  },
  {
    id: "attitude-names",
    heading: "Attitude PUBG names",
    captions: [
      { text: "Born To Win", style: "bold-sans" },
      "Never Quit",
      "Fear Me",
      "Not Your Bot",
      "Too Good",
      "Unstoppable",
      "Rule Breaker",
      "Stay Dead",
      "Respect Me",
      "Game Over",
    ],
  },
  {
    id: "aesthetic-names",
    heading: "Aesthetic and cute PUBG names",
    captions: [
      "Moon Light",
      "Star Dust",
      { text: "Soft Bullet", style: "tiny-caps" },
      "Cotton Candy",
      "Velvet Sky",
      "Neon Dream",
      "Lunar Ace",
      "Pixel Heart",
      "Blue Moon",
      "Honey Shot",
    ],
  },
];

export const pubgNameCount = pubgNameGroups.reduce((n, g) => n + g.captions.length, 0);

export const blogPosts: BlogPost[] = [
  {
    slug: "instagram-captions",
    title: "150 Instagram Captions to Copy and Paste (Short, Cute & Aesthetic)",
    description:
      "Short, aesthetic, funny and cute Instagram captions for selfies, friends, travel and more. Copy one, style it with a fancy font, and post.",
    h1: "150 Instagram Captions to Copy and Paste",
    datePublished: "2026-11-12",
    dateModified: "2026-11-12",
    author: "david",
    image: {
      src: "/blog/instagram-captions.png",
      width: 1734,
      height: 907,
      alt: "Instagram captions: short, cute and aesthetic, copy and paste. A phone showing an Instagram post surrounded by caption bubbles reading Good Vibes, Just Me, Aesthetic and Mood.",
    },
    excerpt:
      "Short one-liners, aesthetic quotes and captions for selfies, friends, travel, food and birthdays. Copy any of them with one tap.",
    faqs: [
      {
        question: "What is a good caption for Instagram?",
        answer:
          "A good caption fits the mood of your photo and sounds like you. Short lines like \"Small moments, big feelings\" work for most posts, and a question at the end can get people commenting.",
      },
      {
        question: "How long should an Instagram caption be?",
        answer:
          "Instagram allows up to 2,200 characters, but short captions of one line or a few words are often the most effective. Put the most important part first, since longer captions get cut off.",
      },
      {
        question: "Can I change the font of my Instagram caption?",
        answer:
          "Instagram has no font setting for captions. You can type your caption into a font generator like CopyFontStyle, copy a styled version, and paste it into Instagram.",
      },
      {
        question: "Are these captions free to use?",
        answer: "Yes. Every caption on this page is free to copy and use on your posts.",
      },
      {
        question: "Should I use fancy fonts in hashtags?",
        answer:
          "No. Styled letters are different characters from normal ones, so a fancy hashtag won't match the regular tag in search. Keep hashtags plain.",
      },
      {
        question: "What's a good caption for a selfie?",
        answer:
          "Try something light and confident, like \"Felt cute, might not delete\" or \"Glow on, worries off.\" You'll find more ideas in the selfie section above.",
      },
    ],
  },
  {
    slug: "copy-and-paste-fonts-iphone-android-pc",
    title: "How to Copy and Paste Fonts on iPhone, Android and PC",
    description:
      "Copy and paste fancy fonts on iPhone, Android, Windows and Mac in seconds. Easy steps, plus fixes when fonts show as boxes or question marks.",
    h1: "How to Copy and Paste Fonts on iPhone, Android and PC",
    datePublished: "2026-11-14",
    dateModified: "2026-11-14",
    author: "david",
    image: {
      src: "/blog/copy-and-paste-fonts-iphone-android-pc.png",
      width: 1672,
      height: 941,
      alt: "Copy and paste fonts on iPhone, Android and PC: a laptop font generator with Copy buttons, an iPhone chat in cursive text and an Android bio in aesthetic fonts.",
    },
    excerpt:
      "Step-by-step instructions for iPhone, Android, Windows and Mac, plus what to do when fancy text shows up as boxes.",
    faqs: [
      {
        question: "Do I need to download an app to copy and paste fonts?",
        answer: "No. A web generator works in any browser on iPhone, Android, Windows and Mac. Nothing to install.",
      },
      {
        question: "Why can't I change the font on Instagram itself?",
        answer:
          "Instagram only lets you pick fonts in Stories and Reels text. For bios, captions and comments, you paste Unicode letters from a generator.",
      },
      {
        question: "Can other people see my fancy text?",
        answer: "Yes, on most modern phones and computers. A few very old devices may show boxes instead.",
      },
      {
        question: "Is it safe to copy and paste fonts?",
        answer: "Yes. You're only copying text characters. No files or apps get installed.",
      },
      {
        question: "Can I copy and paste fonts in my Instagram or TikTok username?",
        answer:
          "Not usually. Usernames only allow normal letters, numbers, periods and underscores. Use fancy text in your display name and bio instead.",
      },
      {
        question: "Why does my fancy text look different on another phone?",
        answer:
          "Each phone draws Unicode symbols with its own system font. The style stays the same, but small details can look a little different.",
      },
    ],
  },
  {
    slug: "instagram-bio-fonts",
    title: "Instagram Bio Fonts: 120 Bio Ideas to Copy and Paste",
    description:
      "120 Instagram bio ideas in fancy fonts, ready to copy and paste. Aesthetic, cute, funny and attitude bios, plus how to change the font in your Instagram bio.",
    h1: "Instagram Bio Fonts: 120 Bio Ideas to Copy and Paste",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    author: "david",
    image: {
      src: "/blog/instagram-bio-fonts.png",
      width: 1672,
      height: 941,
      alt: "120 Instagram bio fonts to copy and paste: a phone showing an Instagram profile with a cursive name and bio lines in different fonts, surrounded by bubbles reading Cute, Funny, Aesthetic and Bold.",
    },
    excerpt:
      "Aesthetic, cute, funny, attitude and business bios, each shown in a fancy font you can copy with one tap.",
    faqs: [
      {
        question: "How do I change the font in my Instagram bio?",
        answer:
          "Instagram has no font setting for bios. Type your bio into a font generator like CopyFontStyle, copy the style you like, then go to Edit Profile and paste it into the Bio field.",
      },
      {
        question: "What is the best font for an Instagram bio?",
        answer:
          "Bold sans and small caps are the easiest to read at Instagram's small bio size. Cursive looks great for one short line or your name, but a whole bio in thin script can be hard to read.",
      },
      {
        question: "How many characters can an Instagram bio have?",
        answer:
          "At the time of writing, Instagram bios allow 150 characters. Fancy letters and symbols can count as more than one character, so paste your bio and check Instagram's counter before saving.",
      },
      {
        question: "Why do some fonts show as boxes in my bio?",
        answer:
          "The phone viewing your profile doesn't have a symbol for that character. Bold, italic, small caps and cursive work on almost every device; rarer styles are more likely to show as boxes.",
      },
      {
        question: "Can I use fancy fonts in my Instagram username?",
        answer:
          "No. Usernames only allow normal letters, numbers, periods and underscores. You can use fancy fonts in your Name field and your bio instead.",
      },
      {
        question: "Will fancy fonts hurt how people find me on Instagram?",
        answer:
          "They can. Search matches plain letters, so a styled word may not be found. Keep your real name, your niche and your city in plain text, and style only the decorative parts.",
      },
    ],
  },
  {
    slug: "pubg-names",
    title: "100 Stylish PUBG Names and Fonts to Copy and Paste",
    description:
      "100 stylish PUBG names in fancy fonts, ready to copy and paste. Cool, pro, funny, girls, boys and clan names, plus symbols and how to change your PUBG name.",
    h1: "100 Stylish PUBG Names and Fonts to Copy and Paste",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    author: "david",
    image: {
      src: "/blog/pubg-names.png",
      width: 1672,
      height: 941,
      alt: "100 stylish PUBG names and fonts to copy and paste: a phone showing a list of player names in gothic, cursive, bold and symbol styles, surrounded by bubbles reading Cool, Pro, Funny and Stylish.",
    },
    excerpt:
      "Cool, pro, funny and clan names for PUBG Mobile, each shown in a fancy font or with symbols you can copy with one tap.",
    faqs: [
      {
        question: "How do I get a stylish name in PUBG Mobile?",
        answer:
          "Copy a styled name from this page, or type your own into the CopyFontStyle generator and copy a style. Then use a Rename Card in PUBG Mobile and paste the name into the box.",
      },
      {
        question: "How many characters can a PUBG Mobile name have?",
        answer:
          "At the time of writing, PUBG Mobile names can be up to 14 characters. Symbols and some fancy letters may count as more than one, so paste your name and check whether the game accepts it.",
      },
      {
        question: "Why won't PUBG accept my fancy name?",
        answer:
          "The game blocks some Unicode characters, and names that are too long. Try a different style, remove a symbol, or use a shorter name. Bold, small caps and simple symbols like ★ are the most likely to work.",
      },
      {
        question: "How do I change my name in PUBG Mobile?",
        answer:
          "You need a Rename Card. Open your Inventory, find the Rename Card, tap Use, paste your new name and confirm. Rename Cards come from events, the shop and some rewards.",
      },
      {
        question: "Can I use fancy fonts in PUBG: BATTLEGROUNDS on PC?",
        answer:
          "Usually not. The PC version has much stricter rules for names and generally accepts only plain letters, numbers and a few symbols. Fancy fonts work best in PUBG Mobile names, clan names and chat.",
      },
      {
        question: "Can I use these names in other games?",
        answer:
          "Yes. Free Fire, Call of Duty Mobile and many other games accept some Unicode names too, but each game has its own rules. Paste the name and check whether it's accepted before you spend a rename item.",
      },
    ],
  },
];

const bySlug = new Map(blogPosts.map((p) => [p.slug, p]));

export function getPost(slug: string): BlogPost | undefined {
  return bySlug.get(slug);
}

/** "2026-11-12" -> "November 12, 2026" (fixed to UTC so it never shifts by a day). */
export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", dateStyle: "long" });
}
