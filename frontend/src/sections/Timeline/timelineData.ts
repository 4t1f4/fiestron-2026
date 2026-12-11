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
    time: "10:30 AM – 11:30 AM",
    venue: "Sports Room",
    description:
      "The loop begins. FIESTRON 2026 opens with the official inauguration, setting the stage for two days of tech, play and performance.",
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
    registerUrl: "/register/chess",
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
    registerUrl: "/register/carrom",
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
    registerUrl: "/register/table-tennis",
  },
  {
    id: "15-dec-ai-or-human",
    name: "Ai or Human ?",
    kind: "event",
    category: "Technical",
    date: "15 DEC",
    time: "11:00 AM – 1:00 PM",
    venue: "CS Lab (Inner)",
    description:
      "Can you tell who made it? Separate machine-made work from human-made work and see if your instincts beat the algorithm.",
    cardDesign: "default",
    rulesUrl: "/events/ai-or-human",
    registerUrl: "/register/ai-or-human",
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
    registerUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLScsTjt44Kqy07n41qrZLtf0-gB-1iIKa3TliZqcylG2uEcH4g/viewform?usp=publish-editor",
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
    registerUrl: "/register/memory-reboot",
  },
  {
    id: "15-dec-box-cricket",
    name: "Box Cricket",
    kind: "event",
    category: "Gaming & Sports",
    date: "15 DEC",
    time: "12:00 PM onwards",
    venue: "Quadrangle",
    description:
      "Fast, loud and fiercely competitive. Pick your squad and settle the score in a compact box-cricket showdown.",
    cardDesign: "default",
    rulesUrl: "/events/box-cricket",
    registerUrl: "/register/box-cricket",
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
    registerUrl: "/register/escape-the-logic-timeline",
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
    registerUrl: "/register/reality-exe",
  },
  {
    id: "15-dec-design-disaster",
    name: "Design Disaster",
    kind: "event",
    category: "Non-Technical",
    date: "15 DEC",
    time: "2:00 PM – 4:00 PM",
    venue: "CS Lab (Inner)",
    description:
      "When design goes wrong, creativity has to fix it. Turn a chaotic brief into something striking before time runs out.",
    cardDesign: "default",
    rulesUrl: "/events/design-disaster",
    registerUrl: "/register/design-disaster",
  },
  {
    id: "15-dec-rewind-the-scene",
    name: "Rewind the Scene",
    kind: "event",
    category: "Non-Technical",
    date: "15 DEC",
    time: "3:30 PM – 5:30 PM",
    venue: "Sports Room",
    description:
      "Some scenes are worth watching twice. Recreate them, relive them and see who plays the moment best.",
    cardDesign: "default",
    rulesUrl: "/events/rewind-the-scene",
    registerUrl: "/register/rewind-the-scene",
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
    id: "16-dec-tug-of-war",
    name: "Tug of War",
    kind: "event",
    category: "Gaming & Sports",
    date: "16 DEC",
    time: "10:00 AM – 1:00 PM",
    venue: "Quadrangle",
    description:
      "A high-energy team competition where two teams battle it out by pulling opposite ends of a rope, testing strength, coordination, and teamwork.",
    cardDesign: "default",
    rulesUrl: "/events/tug-of-war",
    registerUrl: "/register/tug-of-war",
  },
  {
    id: "16-dec-lensverse",
    name: "LensVerse",
    kind: "event",
    category: "Technical",
    date: "16 DEC",
    time: "10:00 AM – 12:00 PM",
    venue: "CS Lab (Inner)",
    description:
      "See the world through a different lens. A technical challenge that rewards sharp vision, creativity and quick problem-solving.",
    cardDesign: "default",
    rulesUrl: "/events/lensverse",
    registerUrl: "/register/lensverse",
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
    registerUrl: "/register/prompt-heist",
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
    registerUrl: "/register/fifa",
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
    registerUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSciYQy_vk8tOLB9JjrIZR3AM7JB0XGNcpFHWydrI6t_X7gRgg/viewform?usp=header",
  },
  {
    id: "16-dec-fashion-show",
    name: "Era Unleashed",
    kind: "event",
    category: "Non-Technical",
    date: "16 DEC",
    time: "11:30 AM – 1:30 PM",
    venue: "Sports Room",
    description:
      "A runway showcase across generations of style, bringing iconic fashion eras from the past into the present and future through outfits, music and choreography.",
    cardDesign: "default",
    rulesUrl: "/events/fashion-show",
    registerUrl: "/register/fashion-show",
  },
  {
    id: "16-dec-loop-the-beat",
    name: "Loop the Beat",
    kind: "event",
    category: "Non-Technical",
    date: "16 DEC",
    time: "1:30 PM – 3:30 PM",
    venue: "Quadrangle",
    description:
      "Feel the beat, own the floor! Whether solo or with your crew, showcase your moves, unleash your energy and dance your way to victory.",
    cardDesign: "default",
    rulesUrl: "/events/loop-the-beat",
    registerUrl: "/register/loop-the-beat",
  },
  {
    id: "16-dec-techverse",
    name: "TechVerse",
    kind: "event",
    category: "Technical",
    date: "16 DEC",
    time: "1:30 PM – 3:30 PM",
    venue: "CS Lab (Inner)",
    description:
      "A tour through the universe of technology. Test what you know about the tools, trends and ideas shaping the digital world.",
    cardDesign: "default",
    rulesUrl: "/events/techverse",
    registerUrl: "/register/techverse",
  },
  {
    id: "16-dec-time-loop-hackathon",
    name: "Time Loop Hackathon",
    kind: "event",
    category: "Technical",
    date: "16 DEC",
    time: "1:30 PM – 3:30 PM",
    venue: "CS Lab (Outer)",
    description:
      "Build against a clock that keeps resetting. Turn an idea into a working solution before the loop closes.",
    cardDesign: "default",
    rulesUrl: "/events/time-loop-hackathon",
    registerUrl: "/register/time-loop-hackathon",
  },
  {
    id: "16-dec-fiestrons-got-latent",
    name: "Fiestron’s Got Latent",
    kind: "event",
    category: "Non-Technical",
    date: "16 DEC",
    time: "3:00 PM – 5:00 PM",
    venue: "Sports Room",
    description:
      "The stage is open. Bring your talent, your humour or your wildest act and take the spotlight.",
    cardDesign: "default",
    rulesUrl: "/events/fiestrons-got-latent",
    registerUrl: "/register/fiestron-got-latent",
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