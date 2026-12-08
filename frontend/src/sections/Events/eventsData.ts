export interface FestEvent {
  id: string;
  number: string;
  name: string;
  category: string;
  categoryPill?: string;
  format: string;
  tagline: string;
  description: string;
  date: string;
  time: string;
  duration: string;
  venue: string;
  teamSize: string;
  fee: number | null;
  prizePool: string;
  registerUrl?: string;
  rulesUrl?: string;
  images: [string, string, string];
}

export const REGISTRATION_URL = "#register";
export const RULES_URL = "#rules";

export const EVENTS: FestEvent[] = [
  
  // TECHNICAL EVENTS
  

  {
    id: "escape-the-logic-timeline",
    number: "01",
    name: "Escape The Logic Timeline",
    category: "TECHNICAL",
    categoryPill: "TECHNICAL EVENT",
    format: "DUO · ESCAPE ROOM CHALLENGE",
    tagline: "Find the clues. Solve the puzzles. Beat the clock.",
    description:
      "An exciting escape room challenge where teams solve a series of clues, riddles, logical puzzles, and codes to unlock different levels and escape before time runs out. Teams progress through multiple stages by solving each challenge in sequence.",
    date: "15 Dec 2026 · Fiestron 2026",
    time: "12:30 PM – 2:30 PM",
    duration: "2 Hours",
    venue: "CS Lab (Hardware)",
    teamSize: "2 Participants",
    fee: 0,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/escape-the-logic-timeline/escape-1.webp",
      "/images/events/escape-the-logic-timeline/escape-2.jpg",
      "/images/events/escape-the-logic-timeline/escape-3.webp",
    ],
  },

  {
    id: "time-loop-hackathon",
    number: "02",
    name: "Time Loop Hackathon",
    category: "TECHNICAL",
    categoryPill: "TECHNICAL EVENT",
    format: "TEAM · 2-DAY HACKATHON",
    tagline: "Build innovative solutions. Turn ideas into reality.",
    description:
      "A two-day hackathon where participants work in teams to develop innovative and practical solutions to real-life problems. The theme will be revealed on Day 1. Teams select a track, develop their projects, and present their working solutions to the judges on Day 2. Projects are evaluated on creativity, innovation, problem-solving approach, and execution.",
    date: "15–16 Dec 2026 · Fiestron 2026",
    time: "Day 1 – Project Development · Day 2 – Presentations",
    duration: "2 Days",
    venue: "CS Lab (Inner)",
    teamSize: "Maximum 4 Members",
    fee: 100,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/time-loop-hackathon/banner.png",
      "/images/events/time-loop-hackathon/image1.jpg",
      "/images/events/time-loop-hackathon/image2.jpg",
    ],
  },

  {
    id: "ai-or-human",
    number: "03",
    name: "AI or Human?",
    category: "TECHNICAL",
    categoryPill: "TECHNICAL EVENT",
    format: "SOLO · AI IMAGE IDENTIFICATION",
    tagline: "Trust your eyes. Can you spot the difference?",
    description:
      "Put your observation skills to the test! Identify whether the images presented are AI-generated or human-made. Spot the fakes, trust your eyes, and score points. The participant with the highest number of correct answers wins.",
    date: "16 Dec 2026 · Fiestron 2026",
    time: "11:00 AM – 1:00 PM",
    duration: "2 Hours",
    venue: "CS Lab (Inner)",
    teamSize: "1 Participant",
    fee: 0,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/Ai-or-Human/aihuman1.jpg",
      "/images/events/Ai-or-Human/aihuman2.jpg",
      "/images/events/Ai-or-Human/aihuman3.jpg",
    ],
  },

  {
    id: "prompt-heist",
    number: "04",
    name: "Prompt Heist",
    category: "TECHNICAL",
    categoryPill: "TECHNICAL EVENT",
    format: "SOLO · AI PROMPT CHALLENGE",
    tagline: "Think creatively. Prompt precisely. Recreate the image.",
    description:
      "Put your creativity to the test! Participants are shown an AI-generated reference image and must write a prompt to recreate it as closely as possible. The competition consists of Beginner, Intermediate, and Hard rounds. Google Gemini will be used for all rounds. The highest score based on similarity, creativity, and accuracy wins.",
    date: "16 Dec 2026 · Fiestron 2026",
    time: "11:00 AM – 1:00 PM",
    duration: "2 Hours",
    venue: "CS Lab (Outer)",
    teamSize: "1 Participant",
    fee: 0,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/Prompt-Heist/Prompt Heist.jpg",
      "/images/events/Prompt-Heist/Prompt Heist1.jpg",
      "/images/events/Prompt-Heist/Prompt Heist2.jpg",
    ],
  },

  {
    id: "techverse",
    number: "05",
    name: "TechVerse",
    category: "TECHNICAL",
    categoryPill: "TECHNICAL EVENT",
    format: "PROJECT EXHIBITION · INDIVIDUAL OR TEAM",
    tagline: "Showcase innovation. Explore the future of technology.",
    description:
      "TechVerse is a dedicated technical exhibition and project competition organised by the Computer Science Department as part of Fiestron. It provides students across departments a platform to showcase innovative projects, AI models, websites, software applications, and hardware prototypes. The exhibition features interactive demonstrations, visitor participation, and expert evaluation.",
    date: "16 Dec 2026 · Fiestron 2026",
    time: "11:00 AM – 1:00 PM",
    duration: "TBD",
    venue: "Sports Room",
    teamSize: "Individual or Team · No Limit Specified",
    fee: 50,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/Tech-Verse/TechVerse1.png",
      "/images/events/Tech-Verse/TechVerse2.jpg",
      "/images/events/Tech-Verse/TechVerse3.jpg",
    ],
  },

  {
    id: "lensverse",
    number: "06",
    name: "LensVerse",
    category: "TECHNICAL",
    categoryPill: "TECHNICAL EVENT",
    format: "SOLO · SNAPCHAT AR CHALLENGE",
    tagline: "Create your world through augmented reality.",
    description:
      "Unleash your creativity with Snapchat AR! Create unique visual effects and interactive filters using text prompts on Snapchat Easy Lens. Round 1, Colour Your World, involves creating visual effects based on a given theme or colour palette. The top five participants advance to Round 2, Beyond the Lens, to create a tap-triggered AR filter based on a new theme.",
    date: "16 Dec 2026 · Fiestron 2026",
    time: "TBD · Schedule requires confirmation",
    duration: "TBD",
    venue: "CS Lab (Outer)",
    teamSize: "1 Participant",
    fee: 0,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/Lens-Verse/lensverse1.jpg",
      "/images/events/Lens-Verse/lensverse2.jpg",
      "/images/events/Lens-Verse/lensverse3.jpg",
    ],
  },

  
  // NON-TECHNICAL EVENTS
  

  {
    id: "memory-reboot",
    number: "07",
    name: "Memory Reboot",
    category: "NON-TECHNICAL",
    categoryPill: "NON-TECHNICAL EVENT",
    format: "SOLO · THREE ROUNDS",
    tagline: "Take a trip down memory lane!",
    description:
      "Relive nostalgic moments through music, pictures, and quick-fire questions in three exciting rounds that test memory, recognition, and general knowledge. The rounds include Guess the Song, Picture Flashback, and Rapid Recall. The participant with the highest total score across all three rounds wins.",
    date: "15 Dec 2026 · Fiestron 2026",
    time: "11:00 AM – 1:00 PM",
    duration: "2 Hours",
    venue: "CS Lab 1",
    teamSize: "1 Participant",
    fee: 0,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/Memory-Reboot/Memory Reboot1.jpg",
      "/images/events/Memory-Reboot/Memory Reboot2.jpg",
      "/images/events/Memory-Reboot/Memory Reboot3.jpg",
    ],
  },

  {
    id: "design-disaster",
    number: "08",
    name: "Design Disaster",
    category: "NON-TECHNICAL",
    categoryPill: "NON-TECHNICAL EVENT",
    format: "SOLO · CREATIVE DESIGN CHALLENGE",
    tagline: "Turn the absurd into amazing designs.",
    description:
      "A fun design challenge where participants turn absurd and unusual instructions into creative posters, logos, or advertisements, testing their creativity and design skills. Participants follow the given design instructions and create their designs within the allotted time. Judging is based on creativity, originality, and presentation.",
    date: "15 Dec 2026 · Fiestron 2026",
    time: "4:30 PM – 6:30 PM",
    duration: "2 Hours",
    venue: "CS Lab 2",
    teamSize: "1 Participant",
    fee: 0,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/Design-des/Design Disaster1.jpg",
      "/images/events/Design-des/Design Disaster2.jpg",
      "/images/events/Design-des/Design Disaster3.jpg",
    ],
  },

  {
    id: "rewind-the-scene",
    number: "09",
    name: "Rewind The Scene",
    category: "NON-TECHNICAL",
    categoryPill: "NON-TECHNICAL EVENT",
    format: "TEAM · ACTING CHALLENGE",
    tagline: "Turn the story backwards. Bring the scene to life.",
    description:
      "A team-based acting challenge where participants perform a random situation entirely in reverse order, creatively revealing how it began through dialogues and expressions. Teams receive a random situation, prepare a reverse-order act, and perform it before the judges.",
    date: "15 Dec 2026 · Fiestron 2026",
    time: "3:30 PM – 6:30 PM",
    duration: "3 Hours",
    venue: "Sports Room",
    teamSize: "Team · No Limit",
    fee: 0,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/Rewind-The-Scene/Rewind The Scene1.jpg",
      "/images/events/Rewind-The-Scene/Rewind The Scene2.jpg",
      "/images/events/Rewind-The-Scene/Rewind The Scene3.jpg",
    ],
  },

  {
    id: "fiestrons-got-latent",
    number: "10",
    name: "Fiestron's Got Latent",
    category: "NON-TECHNICAL",
    categoryPill: "NON-TECHNICAL EVENT",
    format: "SOLO OR DUO · DEBATE CHALLENGE",
    tagline: "Defend the absurd with humour and confidence.",
    description:
      "A fun debate challenge where participants defend absurd topics with humour, creativity, and confidence while handling unexpected questions from judges. Topics are assigned randomly. Participants get preparation time before presenting their arguments. Judging is based on humour, creativity, confidence, presentation, and convincing skills.",
    date: "16 Dec 2026 · Fiestron 2026",
    time: "TBD · Schedule requires confirmation",
    duration: "TBD",
    venue: "Sports Room",
    teamSize: "Maximum 2 Members",
    fee: 50,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/Fiestron's-Got-Latent/NON-TECHNICAL EVENT1.jpg",
      "/images/events/Fiestron's-Got-Latent/NON-TECHNICAL EVENT2.jpg",
      "/images/events/Fiestron's-Got-Latent/NON-TECHNICAL EVENT3.jpg",
    ],
  },

  {
    id: "reality-exe",
    number: "11",
    name: "Reality.exe",
    category: "NON-TECHNICAL",
    categoryPill: "NON-TECHNICAL EVENT",
    format: "TEAM · TREASURE HUNT",
    tagline: "Follow the clues. Unlock the hidden reality.",
    description:
      "A tech-themed treasure hunt where teams solve riddles, follow clues, scan hidden QR codes, and capture group photos at different locations. Teams receive a printed sheet with riddles, puzzles, and location clues. Points are awarded for every verified challenge completed within the given time.",
    date: "15 Dec 2026 · Fiestron 2026",
    time: "1:00 PM – 4:00 PM",
    duration: "3 Hours",
    venue: "College and Nearby Places",
    teamSize: "Maximum 4 Members",
    fee: 50,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/Reality.exe/Reality.exe1.jpg",
      "/images/events/Reality.exe/Reality.exe2.jpg",
      "/images/events/Reality.exe/Reality.exe3.jpg",
    ],
  },

  {
    id: "loop-the-beat",
    number: "12",
    name: "Loop the Beat",
    category: "NON-TECHNICAL",
    categoryPill: "NON-TECHNICAL EVENT",
    format: "SOLO OR CREW · STREET DANCE",
    tagline: "Feel the beat, own the floor.",
    description:
      "Feel the beat, own the floor! Whether solo or with your crew, showcase your moves, unleash your energy and dance your way to victory. One stage, endless moves!",
    date: "Fiestron 2026",
    time: "TBD",
    duration: "60–90s (Solo) · 2–3m (Crew)",
    venue: "Quadrangle",
    teamSize: "Solo or 2–6 Members",
    fee: 0,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/Loop the Beat/loop the beat1.jpg",
      "/images/events/Loop the Beat/loop the beat2.jpg",
      "/images/events/Loop the Beat/loop the beat3.jpeg",
    ],
  },

  {
    id: "fashion-show",
    number: "13",
    name: "Era Unleashed",
    category: "NON-TECHNICAL",
    categoryPill: "NON-TECHNICAL EVENT",
    format: "TEAM · RUNWAY & ERA SHOWCASE",
    tagline: "Walk through iconic eras—past, present, and future.",
    description:
      "A journey through different generations of fashion, bringing iconic styles from the past into the present and future. Each group showcases 4 to 6 distinguishable fashion themes within a 5–6 minute performance through outfits, music, choreography, and transitions.",
    date: "16 Dec 2026 · Fiestron 2026",
    time: "11:30 AM – 1:30 PM",
    duration: "2 Hours",
    venue: "Sports Room",
    teamSize: "4–6 Participants",
    fee: 0,
    prizePool: "TBD",
    registerUrl: "/register/fashion-show",
    rulesUrl: "/events/fashion-show",
    images: [
      "/images/events/fashion street/fashion1.jpg",
      "/images/events/fashion street/fashion2.jpeg",
      "/images/events/fashion street/fashion3.jpg",
    ],
  },

  
  // GAMING EVENTS
  

  {
    id: "bgmi",
    number: "14",
    name: "BGMI",
    category: "GAMING",
    categoryPill: "GAMING EVENT",
    format: "SQUAD · BATTLE ROYALE TOURNAMENT",
    tagline: "Strategise. Survive. Claim victory.",
    description:
      "An exciting team-based battle royale tournament where players compete through intense matches, strategic gameplay, and teamwork. Teams compete in online qualifiers, with the top 16 teams advancing to the on-campus LAN finals. The team with the highest cumulative points wins.",
    date: "16 Dec 2026 · Fiestron 2026",
    time: "11:30 AM Onwards",
    duration: "TBD",
    venue: "Classrooms 1 & 2",
    teamSize: "4 Players + 1 Optional Substitute",
    fee: 0,
    prizePool: "₹10,000",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/BGMI/BGMI1.jpg",
      "/images/events/BGMI/BGMI2.jpg",
      "/images/events/BGMI/BGMI3.jpg",
    ],
  },

  {
    id: "real-cricket",
    number: "15",
    name: "Real Cricket",
    category: "GAMING",
    categoryPill: "GAMING EVENT",
    format: "SOLO · 1V1 CRICKET TOURNAMENT",
    tagline: "Step into the virtual stadium and showcase your skills.",
    description:
      "An exciting 1v1 Real Cricket tournament where participants compete head-to-head in knockout matches, testing their batting skills and outplaying opponents. Day 1 features open rounds and the top eight players qualify for Day 2. The final day includes quarter-finals, semi-finals, a third-place match, and the grand final.",
    date: "15 Dec 2026 · Fiestron 2026",
    time: "11:30 AM Onwards",
    duration: "TBD",
    venue: "Classrooms 1 & 2",
    teamSize: "1 Participant",
    fee: 0,
    prizePool: "₹5,000",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/cricket/GAMING EVENT1.jpg",
      "/images/events/cricket/GAMING EVENT2.jpg",
      "/images/events/cricket/GAMING EVENT3.jpg",
    ],
  },

  {
    id: "fifa",
    number: "16",
    name: "FIFA",
    category: "GAMING",
    categoryPill: "GAMING EVENT",
    format: "SOLO · FOOTBALL GAMING TOURNAMENT",
    tagline: "Pick your team. Play your match. Win the tournament.",
    description:
      "A competitive FIFA tournament following a single or double elimination bracket. Matches use standard settings with six-minute halves or the console settings. Winners advance based on overall performance. Tie-breakers, if needed, follow official game rules.",
    date: "16 Dec 2026 · Fiestron 2026",
    time: "11:00 AM Onwards",
    duration: "TBD",
    venue: "CS Lab (Hardware)",
    teamSize: "1 Participant",
    fee: 50,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/FIFA/FIFA1.jpg",
      "/images/events/FIFA/FIFA2.jpg",
      "/images/events/FIFA/FIFA3.jpg",
    ],
  },

  
  // SPORTS EVENTS
  

  {
    id: "box-cricket",
    number: "17",
    name: "Box Cricket",
    category: "SPORTS",
    categoryPill: "SPORTS EVENT",
    format: "TEAM · T10 BOX CRICKET",
    tagline: "Teamwork, coordination, and cricketing action.",
    description:
      "A thrilling on-ground Box Cricket Tournament where teams showcase teamwork, coordination, and strategy in an energetic, fast-paced format. Matches are played in a standard box setup using a tennis ball, with five overs per game. The tournament follows a knockout or round-robin structure depending on the number of entries.",
    date: "15 Dec 2026 · Fiestron 2026",
    time: "11:30 AM Onwards",
    duration: "TBD",
    venue: "Quadrangle",
    teamSize: "6 Players + 1 Substitute",
    fee: 200,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/box-cricket/SPORTS EVENT1.jpg",
      "/images/events/box-cricket/SPORTS EVENT2.jpg",
      "/images/events/box-cricket/SPORTS EVENT3.jpg",
    ],
  },

  {
    id: "chess",
    number: "18",
    name: "Chess",
    category: "SPORTS",
    categoryPill: "SPORTS EVENT",
    format: "SOLO · CHESS TOURNAMENT",
    tagline: "Think ahead. Plan every move. Checkmate.",
    description:
      "A classic chess tournament where players compete in timed matches using standard tournament rules, testing strategic thinking, patience, and tactical skills. The format is Swiss system or single elimination depending on registration, with a rapid format of 10 minutes per player.",
    date: "15 Dec 2026 · Fiestron 2026",
    time: "11:00 AM – 3:00 PM",
    duration: "4 Hours",
    venue: "Sports Room (Half)",
    teamSize: "1 Participant",
    fee: 50,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/Chess/Chess1.jpg",
      "/images/events/Chess/Chess2.jpg",
      "/images/events/Chess/Chess3.jpg",
    ],
  },

  {
    id: "carrom",
    number: "19",
    name: "Carrom",
    category: "SPORTS",
    categoryPill: "SPORTS EVENT",
    format: "DUO · CARROM TOURNAMENT",
    tagline: "Precision, strategy, and skill decide the winner.",
    description:
      "A traditional board game competition following international carrom rules, where players use a striker to pocket carrom men, combining precision, strategy, and skill. Matches follow a best-of-three boards format with a 29-point board system. The tournament uses knockout or round-robin structure depending on entries.",
    date: "15 Dec 2026 · Fiestron 2026",
    time: "11:00 AM – 3:00 PM",
    duration: "4 Hours",
    venue: "Sports Room (Half)",
    teamSize: "2 Participants",
    fee: 50,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/carrom/Carrom1.jpg",
      "/images/events/carrom/Carrom2.jpg",
      "/images/events/carrom/Carrom3.jpg",
    ],
  },

  {
    id: "table-tennis",
    number: "20",
    name: "Table Tennis",
    category: "SPORTS",
    categoryPill: "SPORTS EVENT",
    format: "SOLO · TABLE TENNIS SINGLES",
    tagline: "Fast reflexes. Sharp precision. Competitive spirit.",
    description:
      "A fast-paced table tennis singles competition following standard rules, testing reflexes, precision, and competitive spirit. The tournament follows single elimination or round robin depending on the number of entries. Matches are played as best of three or best of five games using the standard 11-point scoring system.",
    date: "15 Dec 2026 · Fiestron 2026",
    time: "11:00 AM – 3:00 PM",
    duration: "4 Hours",
    venue: "Sports Room (Half)",
    teamSize: "1 Participant",
    fee: 50,
    prizePool: "TBD",
    registerUrl: REGISTRATION_URL,
    rulesUrl: RULES_URL,
    images: [
      "/images/events/table-tennis/Table Tennis1.jpg",
      "/images/events/table-tennis/Table Tennis2.jpg",
      "/images/events/table-tennis/Table Tennis3.jpg",
    ],
  },
  {
    id: "tug-of-war",
    number: "21",
    name: "Tug of War",
    category: "SPORTS",
    categoryPill: "SPORTS EVENT",
    format: "TEAM · ROPE PULL TOURNAMENT",
    tagline: "Strength, coordination, and teamwork decide who pulls ahead.",
    description:
      "A high-energy team competition where two teams battle it out by pulling opposite ends of a rope, testing strength, coordination, and teamwork.",
    date: "16 Dec 2026 · Fiestron 2026",
    time: "10:00am to 1:00pm",
    duration: "TBD",
    venue: "Quadrangle",
    teamSize: "Team",
    fee: null,
    prizePool: "TBD",
    registerUrl: "/register/tug-of-war",
    rulesUrl: "/events/tug-of-war",
    images: [
      "/images/events/Tug-of-War/tug-of-war1.jpg",
      "/images/events/Tug-of-War/tug-of-war2.jpg",
      "/images/events/Tug-of-War/tug-of-war3.jpg",
    ],
  },
];