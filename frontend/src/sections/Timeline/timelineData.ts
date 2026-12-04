export type EventCategory =
  | "Technical"
  | "Non-Technical"
  | "Gaming & Sports";

export type EventCategoryFilter = "All" | EventCategory;

export type EventDate = "15 DEC" | "16 DEC";

export type EventDayFilter = "BOTH DAYS" | EventDate;

export type TimelineItemKind =
  | "event"
  | "milestone"
  | "day-marker";

export interface TimelineEvent {
  id: string;
  name: string;
  kind: TimelineItemKind;
  category?: EventCategory;
  date: EventDate;
  time?: string;
  venue?: string;
  cardDesign?: string;
  description?: string;
  rulesUrl?: string;
  registerUrl?: string;
}

export const timelineDays: EventDayFilter[] = [
  "BOTH DAYS",
  "15 DEC",
  "16 DEC",
];

export const timelineCategories: EventCategoryFilter[] = [
  "All",
  "Technical",
  "Non-Technical",
  "Gaming & Sports",
];

// Listed in schedule order. "BOTH DAYS" shows this list exactly as written.
export const timelineEvents: TimelineEvent[] = [
  
  // DAY 1 — 15 DECEMBER
  
  {
    id: "day-1-inauguration",
    name: "Inauguration",
    kind: "milestone",
    date: "15 DEC",
    description:
      "The loop begins. FIESTRON 2026 opens with the official inauguration, setting the stage for two days of tech, play and performance.",
  },
  {
    id: "15-dec-box-cricket",
    name: "Box Cricket",
    kind: "event",
    category: "Gaming & Sports",
    date: "15 DEC",
    time: "11:00 AM onwards",
    venue: "Quadrangle",
    description:
      "Fast, loud and fiercely competitive. Pick your squad and settle the score in a compact box-cricket showdown.",
    cardDesign: "default",
    rulesUrl: "/events/box-cricket",
    registerUrl: "/events/box-cricket#register",
  },
  {
    id: "15-dec-rewind-the-scene",
    name: "Rewind the Scene",
    kind: "event",
    category: "Non-Technical",
    date: "15 DEC",
    time: "11:00 AM – 1:00 PM",
    venue: "Sports Room",
    description:
      "Some scenes are worth watching twice. Recreate them, relive them and see who plays the moment best.",
    cardDesign: "default",
    rulesUrl: "/events/rewind-the-scene",
    registerUrl: "/events/rewind-the-scene#register",
  },
  {
    id: "15-dec-chess",
    name: "Chess",
    kind: "event",
    category: "Gaming & Sports",
    date: "15 DEC",
    time: "11:00 AM – 3:00 PM",
    venue: "Sports Room",
    description:
      "A battle of strategy, patience and precision. Outthink your opponent move by move on the sixty-four squares.",
    cardDesign: "default",
    rulesUrl: "/events/chess",
    registerUrl: "/events/chess#register",
  },
  {
    id: "15-dec-carrom",
    name: "Carrom",
    kind: "event",
    category: "Gaming & Sports",
    date: "15 DEC",
    time: "11:00 AM – 3:00 PM",
    venue: "Sports Room",
    description:
      "Steady aim and clean angles. Line up your shots, pocket the queen and clear the board before your rival.",
    cardDesign: "default",
    rulesUrl: "/events/carrom",
    registerUrl: "/events/carrom#register",
  },
  {
    id: "15-dec-table-tennis",
    name: "Table Tennis",
    kind: "event",
    category: "Gaming & Sports",
    date: "15 DEC",
    time: "11:00 AM – 3:00 PM",
    venue: "Sports Room",
    description:
      "Quick reflexes, sharper spin. Step up to the table and rally your way past every challenger.",
    cardDesign: "default",
    rulesUrl: "/events/table-tennis",
    registerUrl: "/events/table-tennis#register",
  },
  {
    id: "15-dec-real-cricket",
    name: "Real Cricket",
    kind: "event",
    category: "Gaming & Sports",
    date: "15 DEC",
    time: "11:30 AM onwards",
    venue: "Classroom 1 & 2",
    description:
      "Take cricket to the screen. Step into Real Cricket and chase the highest score in a digital showdown.",
    cardDesign: "default",
    rulesUrl: "/events/real-cricket",
    registerUrl: "/events/real-cricket#register",
  },
  {
    id: "15-dec-memory-reboot",
    name: "Memory Reboot",
    kind: "event",
    category: "Non-Technical",
    date: "15 DEC",
    time: "11:30 AM – 1:30 PM",
    venue: "CS Lab (Outer)",
    description:
      "Your memory, on the clock. Observe, recall and reboot under pressure in a test of focus and sharp recall.",
    cardDesign: "default",
    rulesUrl: "/events/memory-reboot",
    registerUrl: "/events/memory-reboot#register",
  },
  {
    id: "15-dec-escape-logic-timeline",
    name: "Escape the Logic Timeline",
    kind: "event",
    category: "Technical",
    date: "15 DEC",
    time: "12:30 PM – 2:30 PM",
    venue: "CS Lab (Hardware)",
    description:
      "Every lock is a logic puzzle and every second counts. Decode the clues, break the sequence and escape the timeline.",
    cardDesign: "default",
    rulesUrl: "/events/escape-the-logic-timeline",
    registerUrl: "/events/escape-the-logic-timeline#register",
  },
  {
    id: "15-dec-reality-exe",
    name: "Reality.exe",
    kind: "event",
    category: "Non-Technical",
    date: "15 DEC",
    time: "1:00 PM – 4:00 PM",
    venue: "College & Nearby Places",
    description:
      "A treasure hunt that runs outside the screen. Follow the clues across the college and its surroundings to find what's hidden.",
    cardDesign: "default",
    rulesUrl: "/events/reality-exe",
    registerUrl: "/events/reality-exe#register",
  },
  {
    id: "15-dec-design-disaster",
    name: "Design Disaster",
    kind: "event",
    category: "Non-Technical",
    date: "15 DEC",
    time: "4:30 PM – 6:30 PM",
    venue: "CS Lab (Inner)",
    description:
      "When design goes wrong, creativity has to fix it. Turn a chaotic brief into something striking before time runs out.",
    cardDesign: "default",
    rulesUrl: "/events/design-disaster",
    registerUrl: "/events/design-disaster#register",
  },
  {
    id: "day-1-wrap",
    name: "Curtains Down on Day 1",
    kind: "milestone",
    date: "15 DEC",
    description:
      "Day 1 wraps up. Reset, recharge and meet us back here on 16th Dec for Day 2.",
  },

  
  // DAY 2 — 16 DECEMBER
  
  {
    id: "day-2-marker",
    name: "Day 2 — 16th Dec",
    kind: "day-marker",
    date: "16 DEC",
    description:
      "The loop restarts. Day 2 brings the hackathon, the AI challenges and the closing stage.",
  },
  {
    id: "16-dec-lensverse",
    name: "LensVerse",
    kind: "event",
    category: "Technical",
    date: "16 DEC",
    time: "10:00 AM – 1:00 PM",
    venue: "CS Lab (Outer)",
    description:
      "See the world through a different lens. A technical challenge that rewards sharp vision, creativity and quick problem-solving.",
    cardDesign: "default",
    rulesUrl: "/events/lensverse",
    registerUrl: "/events/lensverse#register",
  },
  {
    id: "16-dec-ai-or-human",
    name: "Ai or Human ?",
    kind: "event",
    category: "Technical",
    date: "16 DEC",
    time: "11:00 AM – 1:00 PM",
    venue: "CS Lab (Inner)",
    description:
      "Can you tell who made it? Separate machine-made work from human-made work and see if your instincts beat the algorithm.",
    cardDesign: "default",
    rulesUrl: "/events/ai-or-human",
    registerUrl: "/events/ai-or-human#register",
  },
  {
    id: "16-dec-prompt-heist",
    name: "Prompt Heist",
    kind: "event",
    category: "Technical",
    date: "16 DEC",
    time: "11:00 AM – 1:00 PM",
    venue: "CS Lab (Outer)",
    description:
      "The right prompt is the master key. Craft precise instructions for AI and pull off the perfect heist.",
    cardDesign: "default",
    rulesUrl: "/events/prompt-heist",
    registerUrl: "/events/prompt-heist#register",
  },
  {
    id: "16-dec-techverse",
    name: "TechVerse",
    kind: "event",
    category: "Technical",
    date: "16 DEC",
    time: "11:00 AM – 1:00 PM",
    venue: "Sports Room",
    description:
      "A tour through the universe of technology. Test what you know about the tools, trends and ideas shaping the digital world.",
    cardDesign: "default",
    rulesUrl: "/events/techverse",
    registerUrl: "/events/techverse#register",
  },
  {
    id: "16-dec-time-loop-hackathon",
    name: "Time Loop Hackathon",
    kind: "event",
    category: "Technical",
    date: "16 DEC",
    time: "11:00 AM – 1:00 PM",
    venue: "CS Lab (Outer)",
    description:
      "Build against a clock that keeps resetting. Turn an idea into a working solution before the loop closes.",
    cardDesign: "default",
    rulesUrl: "/events/time-loop-hackathon",
    registerUrl: "/events/time-loop-hackathon#register",
  },
  {
    id: "16-dec-fifa",
    name: "FIFA",
    kind: "event",
    category: "Gaming & Sports",
    date: "16 DEC",
    time: "11:00 AM – 1:00 PM",
    venue: "CS Lab (Hardware)",
    description:
      "Controllers ready. Face your rivals on the virtual pitch and play for the title.",
    cardDesign: "default",
    rulesUrl: "/events/fifa",
    registerUrl: "/events/fifa#register",
  },
  {
    id: "16-dec-bgmi",
    name: "BGMI",
    kind: "event",
    category: "Gaming & Sports",
    date: "16 DEC",
    time: "11:30 AM onwards",
    venue: "Classroom 1 & 2",
    description:
      "Drop in, squad up and survive. Fight for the final circle and the chicken dinner.",
    cardDesign: "default",
    rulesUrl: "/events/bgmi",
    registerUrl: "/events/bgmi#register",
  },
  {
    id: "16-dec-tug-of-war",
    name: "Tug of War",
    kind: "event",
    category: "Gaming & Sports",
    date: "16 DEC",
    time: "12:00 PM onwards",
    venue: "Quadrangle",
    description:
      "A high-energy team competition where two teams battle it out by pulling opposite ends of a rope, testing strength, coordination, and teamwork.",
    cardDesign: "default",
    rulesUrl: "/events/tug-of-war",
    registerUrl: "/events/tug-of-war#register",
  },
  {
    id: "16-dec-fiestrons-got-latent",
    name: "Fiestron’s Got Latent",
    kind: "event",
    category: "Non-Technical",
    date: "16 DEC",
    time: "1:30 PM – 3:30 PM",
    venue: "Sports Room",
    description:
      "The stage is open. Bring your talent, your humour or your wildest act and take the spotlight.",
    cardDesign: "default",
    rulesUrl: "/events/fiestrons-got-latent",
    registerUrl: "/events/fiestrons-got-latent#register",
  },
  {
    id: "16-dec-fashion-show",
    name: "Fashion Show",
    kind: "event",
    category: "Non-Technical",
    date: "16 DEC",
    time: "11:30 AM – 1:30 PM",
    venue: "Sports Room",
    description:
      "A journey through different generations of fashion, bringing iconic styles from the past into the present and future. Groups of 4–6 participants perform for 5–6 minutes across 4–6 distinct fashion eras with outfits, music, choreography and transitions.",
    cardDesign: "default",
    rulesUrl: "/events/fashion-show",
    registerUrl: "/events/fashion-show#register",
  },
  {
    id: "day-2-wrap",
    name: "The Loop Closes",
    kind: "milestone",
    date: "16 DEC",
    description:
      "FIESTRON 2026 comes to a close. You've been here before, and we hope you'll be back again.",
  },
];