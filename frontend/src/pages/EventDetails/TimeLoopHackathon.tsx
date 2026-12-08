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
} from "lucide-react";

import { Link } from "react-router-dom";

const REGISTER_LINK = "/register/time-loop-hackathon";

const HERO_BG_IMAGE = "/images/events/time-loop-hackathon/banner.png";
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
    value: "CS Lab (OUTER)",
  },
  {
    icon: Users,
    label: "TEAM",
    value: "Max 4 Members",
  },
  {
    icon: Ticket,
    label: "ENTRY",
    value: "₹100",
  },
  {
    icon: Trophy,
    label: "PRIZE",
    value: "₹1000",
  },
];

const ROUNDS = [
  {
    step: "DAY 01 · DEVELOPMENT",
    title: "Build & Innovate",
    description:
      "The hackathon begins with the reveal of the central theme. Teams select a track, identify a real-life problem and begin developing an innovative and practical solution. Plan your approach, collaborate with your teammates and turn your ideas into a working project.",
  },
  {
    step: "DAY 02 · PRESENTATION",
    title: "Showcase & Demonstrate",
    description:
      "All teams present and demonstrate their working solutions to the judges. Each team gets 10 minutes to explain their idea, showcase its functionality and highlight its practical application. Projects are evaluated on creativity, innovation, problem-solving approach and execution.",
  },
];

const RULES = [
  {
    label: "Team Formation",
    text: "Teams must be formed before the hackathon begins. Each team can have a maximum of four members.",
  },
  {
    label: "Development Period",
    text: "All coding and project development must be completed during the two-day hackathon.",
  },
  {
    label: "AI Tools",
    text: "AI tools are permitted, but their usage must be disclosed during project submission.",
  },
  {
    label: "Open-Source Resources",
    text: "Open-source libraries, frameworks and development tools are permitted.",
  },
  {
    label: "Project Deployment",
    text: "Projects must be deployed and accessible through a working URL.",
  },
  {
    label: "GitHub Repository",
    text: "Every team must maintain a GitHub repository with a proper commit history reflecting their development process.",
  },
  {
    label: "Originality",
    text: "Plagiarism or copying existing projects is strictly prohibited.",
  },
  {
    label: "Presentation",
    text: "Each team will get 10 minutes to present and demonstrate their project to the judges.",
  },
  {
    label: "Project Submission",
    text: "Teams must submit their deployed project URL, GitHub repository link with commit history and a short note explaining their use of AI tools.",
  },
];

export default function TimeLoopHackathon() {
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
            TECHNICAL EVENT
          </span>

          <p className="mb-2 font-mono text-xs tracking-[0.28em] text-[#A99AA5]">
            EVENT 15 <span className="text-[#AF69FF]">/</span> FIESTRON 2026
          </p>

          <h1 className="mb-3 font-['Orbitron'] text-4xl font-extrabold uppercase tracking-wide text-white sm:text-6xl">
            TIME LOOP
            <br />
            HACKATHON
          </h1>

          <p className="max-w-2xl text-base text-[#D4CEDE] sm:text-lg">
            Two days. Limitless possibilities. Build innovative solutions
            that turn real-world problems into opportunities.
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
              MAX 4 PARTICIPANTS
            </span>
          </div>

          <div className="mt-8 max-w-4xl">
            <h3 className="mb-4 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
              <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
              OVERVIEW
            </h3>

            <p className="text-base leading-8 text-[#C5C1CF]">
              Time Loop Hackathon is a two-day collaborative coding
              experience where teams come together to develop innovative
              and practical solutions to real-life problems. The challenge
              begins with the reveal of a theme on Day 1, giving participants
              the opportunity to choose a track, explore ideas and start
              building their projects.
            </p>

            <p className="mt-5 text-base leading-8 text-[#C5C1CF]">
              The journey continues on Day 2, when teams showcase their
              working solutions to the judges through live presentations
              and demonstrations. From creative thinking to technical
              execution, this is your chance to transform an idea into
              something meaningful.
            </p>
          </div>
        </section>

        {/* Rounds and structure */}
        <section className="mb-16">
          <h3 className="mb-6 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
            <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
            ROUNDS & STRUCTURE
          </h3>

          <div className="grid gap-5 md:grid-cols-2">
            {ROUNDS.map((round) => (
              <div
                key={round.title}
                className="rounded-2xl border border-white/10 bg-[#0F0B17] p-6"
              >
                <p className="mb-2 font-mono text-xs tracking-[0.2em] text-[#AF69FF]">
                  {round.step}
                </p>

                <h4 className="mb-3 font-['Orbitron'] text-lg font-bold text-white">
                  {round.title}
                </h4>

                <p className="text-sm leading-7 text-[#C5C1CF]">
                  {round.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Rules and guidelines */}
        <section className="mb-14">
          <h3 className="mb-6 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
            <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
            RULES & GUIDELINES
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
        <div>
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