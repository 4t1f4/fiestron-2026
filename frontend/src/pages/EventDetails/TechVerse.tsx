import EventDetailsNavbar from "../../components/EventDetailsLayout/EventDetailsNavbar";
import EventDetailsFooter from "../../components/EventDetailsLayout/EventDetailsFooter";

import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  MapPin,
  Ticket,
  Trophy,
  Users,
  Layers,
} from "lucide-react";

import { Link } from "react-router-dom";

const REGISTER_LINK = "/register/techverse";

const HERO_BG_IMAGE = "/images/events/Tech-Verse/TechVerse1.png";

const EVENT_SPECS = [
  {
    icon: CalendarDays,
    label: "DATE",
    value: "16 Dec 2026",

  },
  {
    icon: Clock,
    label: "TIME",
    value: "1:30 PM To 3:30 PM",
  },
  {
    icon: MapPin,
    label: "VENUE",
    value: "CS LAB(INNER)",
  },
  {
    icon: Users,
    label: "PARTICIPATION",
    value: "Individual / Team (No Limit)",
  },
  {
    icon: Ticket,
    label: "ENTRY",
    value: "₹50",
  },
  {
    icon: Trophy,
    label: "PRIZE",
    value: "Trophy , Medal & Certificate",
  },
];

const CATEGORIES = [
  {
    step: "CATEGORY 01",
    title: "AI & Innovation",
    description:
      "AI models, Machine Learning projects and chatbots.",
  },
  {
    step: "CATEGORY 02",
    title: "Web & App Development",
    description:
      "Websites, applications and digital solutions.",
  },
  {
    step: "CATEGORY 03",
    title: "Hardware & Robotics",
    description:
      "IoT models, Arduino projects and automation.",
  },
  {
    step: "CATEGORY 04",
    title: "CyberQuest",
    description:
      "Cybersecurity projects and digital puzzle challenges.",
  },
  {
    step: "CATEGORY 05",
    title: "DataVerse",
    description:
      "Data visualisation and analytics projects.",
  },
  {
    step: "CATEGORY 06",
    title: "Tech Challenge",
    description:
      "Interactive coding, logic and technology-based games.",
  },
];

const RULES = [
  {
    label: "Participation & Capacity",
    text: "Students across all departments can participate individually or in teams. There is no limit on the number of participants.",
  },
  {
    label: "Category Registration",
    text: "Participants can register under their preferred technical category with a ₹50 registration fee.",
  },
  {
    label: "Exhibition Space",
    text: "Projects must be displayed at the designated exhibition spaces inside the Sports Room.",
  },
  {
    label: "Live Demonstrations",
    text: "Visitors can interact with projects and experience live demonstrations throughout the exhibition.",
  },
  {
    label: "Winner Selection",
    text: "Judges will select winners based on overall project performance and presentation. The best projects will be awarded.",
  },
];

export default function TechVerse() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden bg-[#06040A] text-white">
      <EventDetailsNavbar />

      {/* Hero banner */}
      <section className="relative isolate w-full pt-[76px]">
        {/* Background photo with gradient fallback */}
        <div
          className="pointer-events-none absolute inset-0 -z-20 bg-cover bg-center opacity-35"
          style={{
            backgroundImage: `url('${HERO_BG_IMAGE}'), radial-gradient(circle at 30% 30%, rgba(175, 105, 255, 0.35), rgba(6, 4, 10, 0.95))`,
          }}
          aria-hidden="true"
        />

        {/* Subtle dark + violet tint */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#06040A]/75 via-[#0B0713]/65 to-[#160D26]/90"
          aria-hidden="true"
        />

        <div className="mx-auto w-full max-w-6xl px-6 pt-12 pb-28 sm:px-10 sm:pt-16">
          <span className="mb-4 inline-block rounded-full border border-[#AF69FF]/40 bg-[#AF69FF]/15 px-3.5 py-1 font-mono text-[11px] font-medium tracking-[0.2em] text-[#D9B8FF]">
            TECHNICAL EXHIBITION & COMPETITION
          </span>

          <p className="mb-2 font-mono text-xs tracking-[0.28em] text-[#A99AA5]">
            EVENT 14 <span className="text-[#AF69FF]">/</span> FIESTRON 2026
          </p>

          <h1 className="mb-3 font-['Orbitron'] text-4xl font-extrabold uppercase tracking-wide text-white sm:text-6xl">
            TECHVERSE
          </h1>

          <p className="max-w-2xl text-base text-[#D4CEDE] sm:text-lg">
            A dedicated technical exhibition and project competition by the
            Computer Science Department showcasing innovative projects across all
            departments.
          </p>
        </div>
      </section>

      {/* Overlapping 6-column metadata bar */}
      <div className="relative z-10 mx-auto -mt-14 w-full max-w-6xl px-6 sm:px-10">
        <div className="relative rounded-2xl border border-white/10 bg-[#0D0A14] py-5">
          <span
            className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-[#AF69FF]/75"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute right-2.5 bottom-2.5 h-3 w-3 border-r border-b border-[#AF69FF]/75"
            aria-hidden="true"
          />

          <div className="grid grid-cols-2 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:grid-cols-6">
            {EVENT_SPECS.map((item) => (
              <div key={item.label} className="px-6 py-3 sm:py-1">
                <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] text-[#8E829E]">
                  <item.icon size={13} className="text-[#AF69FF]" />
                  <span>{item.label}</span>
                </div>

                <p
                  className={`text-sm font-semibold sm:text-base ${
                    item.label === "PRIZE"
                      ? "font-['Orbitron'] text-[#D9B8FF]"
                      : "text-white"
                  }`}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main page sections */}
      <div className="mx-auto w-full max-w-6xl flex-1 px-6 pt-16 pb-20 sm:px-10">
        {/* Event overview */}
        <section className="mb-16">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <p className="mb-2 font-mono text-xs tracking-[0.28em] text-[#8E829E]">
                THE BRIEFING
              </p>
              <h2 className="font-['Orbitron'] text-2xl font-bold uppercase tracking-wider sm:text-3xl">
                ABOUT THE <span className="text-[#AF69FF]">EVENT</span>
              </h2>
            </div>

            <span className="rounded-full border border-[#AF69FF]/40 bg-[#AF69FF]/10 px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] text-[#D9B8FF]">
              INDIVIDUAL / TEAM
            </span>
          </div>

          <div className="mt-8 max-w-4xl">
            <h3 className="mb-4 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
              <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
              OVERVIEW
            </h3>

            <p className="text-base leading-8 text-[#C5C1CF]">
              TechVerse will be a dedicated technical exhibition and project
              competition organised by the Computer Science Department as part of
              Fiestron. It will provide students across all departments with a
              platform to showcase their innovative projects, AI models,
              websites, software applications and hardware prototypes.
            </p>

            <p className="mt-5 text-base leading-8 text-[#C5C1CF]">
              The exhibition will feature interactive demonstrations, visitor
              participation, expert evaluation and exciting prizes for
              outstanding projects.
            </p>
          </div>
        </section>

        {/* Exhibition categories */}
        <section className="mb-16">
          <h3 className="mb-6 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
            <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
            EXHIBITION CATEGORIES
          </h3>

          <div className="grid gap-5 md:grid-cols-3">
            {CATEGORIES.map((category) => (
              <div
                key={category.title}
                className="rounded-2xl border border-white/10 bg-[#0F0B17] p-6"
              >
                <p className="mb-2 font-mono text-xs tracking-[0.2em] text-[#AF69FF]">
                  {category.step}
                </p>
                <h4 className="mb-3 font-['Orbitron'] text-lg font-bold text-white">
                  {category.title}
                </h4>
                <p className="text-sm leading-7 text-[#C5C1CF]">
                  {category.description}
                </p>
              </div>
            ))}
          </div>

          {/* Format callout */}
          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0F0B17] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#AF69FF]/35 bg-[#AF69FF]/10 text-[#D9B8FF]">
                <Layers size={18} />
              </span>
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#8E829E]">
                  OPEN TO ALL DEPARTMENTS
                </p>
                <h4 className="font-['Orbitron'] text-sm font-bold text-white">
                  6 Technical Tracks · Live Demos
                </h4>
              </div>
            </div>
            <p className="text-sm text-[#C5C1CF] sm:text-right">
              No participant limit · ₹50 registration fee · Held in the Sports
              Room.
            </p>
          </div>
        </section>

        {/* Rules and regulations */}
        <section className="mb-14">
          <h3 className="mb-6 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
            <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
            RULES & REGULATIONS
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            {RULES.map((rule, index) => (
              <div
                key={rule.label}
                className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#0F0B17] p-5"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#AF69FF]/35 bg-[#AF69FF]/10 font-mono text-xs font-bold text-[#D9B8FF]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h4 className="mb-1.5 font-['Orbitron'] text-sm font-semibold text-white">
                    {rule.label}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#C5C1CF]">
                    {rule.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Registration button */}
        <div id="register">
          <Link
            to={REGISTER_LINK}
            className="inline-flex items-center gap-2.5 rounded-lg bg-[#AF69FF] px-7 py-3.5 font-mono text-sm font-bold tracking-[0.15em] text-black transition hover:bg-[#D9B8FF]"
          >
            REGISTER NOW
            <ArrowUpRight size={17} />
          </Link>

          <p className="mt-5 font-['IBM_Plex_Mono'] text-xs leading-6 tracking-wide text-[#A99AA5] lg:whitespace-nowrap">
            <span className="mr-2 text-[#AF69FF]">✦</span>
            Note: Event time & location are tentative and subject to change depending on requirements and convenience. Terms and conditions apply.
          </p>
        </div>
      </div>

      <EventDetailsFooter />
    </main>
  );
}