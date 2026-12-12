import EventDetailsNavbar from "../../components/EventDetailsLayout/EventDetailsNavbar";
import EventDetailsFooter from "../../components/EventDetailsLayout/EventDetailsFooter";

import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Ticket,
  Trophy,
  Users,
  BrainCircuit,
} from "lucide-react";

import { Link } from "react-router-dom";

const REGISTER_LINK = "/register/prompt-heist";

const HERO_BG_IMAGE = "/images/events/Prompt-Heist/Prompt Heist1.jpg";
const EVENT_SPECS = [
  {
    icon: CalendarDays,
    label: "DATE",
    value: "16 Dec 2026",
  },
  {
    icon: Clock3,
    label: "TIME",
    value: "11:00 AM To 1:00 PM",
  },
  {
    icon: MapPin,
    label: "VENUE",
    value: "CS Lab (Outer)",
  },
  {
    icon: Users,
    label: "PARTICIPATION",
    value: "Individual",
  },
  {
    icon: Ticket,
    label: "ENTRY",
    value: "FREE",
  },
  {
    icon: Trophy,
    label: "PRIZE",
    value: "Certificates & Medals",
  },
];

const ROUNDS = [
  {
    step: "ROUND 01 · 03 MINS",
    title: "Beginner Round",
    description:
      "Start with simple reference images. Observe the visual elements and craft a prompt that recreates the given image as accurately as possible.",
  },
  {
    step: "ROUND 02 · 04 MINS",
    title: "Intermediate Round",
    description:
      "Step up the challenge with images containing multiple details. Create more descriptive prompts to capture the different elements of the reference.",
  },
  {
    step: "ROUND 03 · 05 MINS",
    title: "Hard Round",
    description:
      "Take on complex images that demand detailed and precise prompts. Bring together every bit of your creativity and observation skills.",
  },
];

const RULES = [
  {
    label: "Individual Participation",
    text: "This is an individual event. Every participant competes independently.",
  },
  {
    label: "All Rounds Compulsory",
    text: "Participants must attempt all three rounds: Beginner, Intermediate and Hard.",
  },
  {
    label: "Reference Image",
    text: "Prompts must be created to match the given reference images as closely as possible.",
  },
  {
    label: "Preparation Time",
    text: "The time limit varies for each round: 3 minutes for Beginner, 4 minutes for Intermediate and 5 minutes for Hard.",
  },
  {
    label: "AI Tool Restriction",
    text: "Only Google Gemini may be used to generate images throughout all three rounds.",
  },
  {
    label: "Timely Submission",
    text: "Generated images must be submitted within the time allotted for each round.",
  },
  {
    label: "No Prompt Sharing",
    text: "Copying or sharing prompts with other participants is strictly prohibited.",
  },
  {
    label: "Winner Selection",
    text: "Scores will be based on image similarity, creativity and accuracy. The highest-scoring participant will be declared the winner.",
  },
];

export default function PromptHeist() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden bg-[#06040A] text-white">
      <EventDetailsNavbar />

      {/* Hero banner */}
      <section className="relative isolate w-full pt-[76px]">
        {/* Background photo with gradient fallback */}
        <div
          className="pointer-events-none absolute inset-0 -z-20 bg-cover bg-center opacity-55"
          style={{
            backgroundImage: `url('${HERO_BG_IMAGE}'), radial-gradient(circle at 30% 30%, rgba(175, 105, 255, 0.35), rgba(6, 4, 10, 0.95))`,
          }}
          aria-hidden="true"
        />

        {/* Light dark + violet tint */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#06040A]/40 via-[#0B0713]/25 to-[#06040A]/70"
          aria-hidden="true"
        />


        <div className="mx-auto w-full max-w-6xl px-6 pt-12 pb-28 sm:px-10 sm:pt-16">
          <span className="mb-4 inline-block rounded-full border border-[#AF69FF]/40 bg-[#AF69FF]/15 px-3.5 py-1 font-mono text-[11px] font-medium tracking-[0.2em] text-[#D9B8FF]">
            TECHNICAL EVENT
          </span>

          <p className="mb-2 font-mono text-xs tracking-[0.28em] text-[#A99AA5]">
            EVENT 13 <span className="text-[#AF69FF]">/</span> FIESTRON 2026
          </p>

          <h1 className="mb-3 font-['Orbitron'] text-4xl font-extrabold uppercase tracking-wide text-white sm:text-6xl">
            PROMPT HEIST
          </h1>

          <p className="max-w-2xl text-base text-[#D4CEDE] sm:text-lg">
            One image. Countless possibilities. Can your prompt recreate the
            picture? Outsmart the challenge with precision, creativity and the
            perfect words.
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
              INDIVIDUAL
            </span>
          </div>

          <div className="mt-8 max-w-4xl">
            <h3 className="mb-4 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
              <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
              OVERVIEW
            </h3>

            <p className="text-base leading-8 text-[#C5C1CF]">
              Put your creativity to the test! You will be presented with an
              AI-generated reference image and your task is to write a prompt
              that recreates it as closely as possible.
            </p>

            <p className="mt-5 text-base leading-8 text-[#C5C1CF]">
              From simple visuals to complex compositions, each round pushes your
              ability to describe, imagine and communicate through prompts.
              Generate your result using Google Gemini and see how close you can
              get!
            </p>
          </div>
        </section>

        {/* Rounds and structure */}
        <section className="mb-16">
          <h3 className="mb-6 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
            <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
            ROUNDS & STRUCTURE
          </h3>

          <div className="grid gap-5 md:grid-cols-3">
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

          {/* Official AI tool callout */}
          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0F0B17] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#AF69FF]/35 bg-[#AF69FF]/10 text-[#D9B8FF]">
                <BrainCircuit size={18} />
              </span>
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#8E829E]">
                  OFFICIAL AI TOOL
                </p>
                <h4 className="font-['Orbitron'] text-sm font-bold text-white">
                  Google Gemini
                </h4>
              </div>
            </div>
            <p className="text-sm text-[#C5C1CF] sm:text-right">
              Only Google Gemini may be used for image generation across all three
              rounds.
            </p>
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