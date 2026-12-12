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
} from "lucide-react";

import { Link } from "react-router-dom";

const REGISTER_LINK = "/register/loop-the-beat";

const HERO_BG_IMAGE = "/images/events/Loop the Beat/loop the beat1.jpg";

const EVENT_SPECS = [
  {
    icon: CalendarDays,
    label: "DATE",
    value: "16 Dec 2026",
  },
  {
    icon: Clock3,
    label: "TIME",
    value: "1:30 PM To 3:30 PM",
  },
  {
    icon: MapPin,
    label: "VENUE",
    value: "Quadrangle",
  },
  {
    icon: Users,
    label: "PARTICIPATION",
    value: "Solo or 2–6 Members",
  },
  {
    icon: Ticket,
    label: "ENTRY",
    value: "₹50 (Solo), ₹100 (Team)",
  },
  {
    icon: Trophy,
    label: "PRIZE",
    value: "Certificates & Medals",
  },
];

const ROUNDS = [
  {
    step: "CATEGORY 01",
    title: "Solo Showdown",
    description:
      "Individual street dance performance open to all street dance styles. Each participant gets 60–90 seconds and is judged individually.",
  },
  {
    step: "CATEGORY 02",
    title: "Crew Clash",
    description:
      "Group street dance performance with 2 to 6 members. Each crew gets 2–3 minutes and is judged on group choreography, synchronisation, and creativity.",
  },
  {
    step: "FINALE",
    title: "Winner Selection",
    description:
      "Separate winners are selected for the Solo and Group categories based on performance within the allotted time and judges' evaluation.",
  },
];

const RULES = [
  {
    label: "Category Registration",
    text: "Participants can register in either the Solo or Group category. Switching categories is not allowed after registration closes.",
  },
  {
    label: "Group Size & Timings",
    text: "Each group must have 2–6 members. Solo performances run for 60–90 seconds, and crew performances run for 2–3 minutes.",
  },
  {
    label: "Music Submission",
    text: "Participants must arrange and submit their music before the deadline.",
  },
  {
    label: "Conduct & Safety",
    text: "Vulgar music, inappropriate gestures, and dangerous stunts are strictly prohibited.",
  },
  {
    label: "Time Limit",
    text: "Participants must perform within their allotted performance time.",
  },
  {
    label: "Separate Winners",
    text: "Separate winners will be declared for the Solo and Group categories.",
  },
  {
    label: "Final Decision",
    text: "The judges' decisions will be final and binding.",
  },
];

export default function LoopTheBeat() {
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
            NON-TECHNICAL EVENT
          </span>

          <p className="mb-2 font-mono text-xs tracking-[0.28em] text-[#A99AA5]">
            STREET DANCE <span className="text-[#AF69FF]">/</span> FIESTRON 2026
          </p>

          <h1 className="mb-3 font-['Orbitron'] text-4xl font-extrabold uppercase tracking-wide text-white sm:text-6xl">
            LOOP THE BEAT
          </h1>

          <p className="max-w-2xl text-base text-[#D4CEDE] sm:text-lg">
            Feel the beat, own the floor! Whether solo or with your crew,
            showcase your moves, unleash your energy, and dance your way to
            victory. One stage, endless moves!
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
              SOLO OR 2–6 MEMBERS
            </span>
          </div>

          <div className="mt-8 max-w-4xl">
            <h3 className="mb-4 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
              <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
              OVERVIEW
            </h3>

            <p className="text-base leading-8 text-[#C5C1CF]">
              Feel the beat, own the floor! Whether solo or with your crew,
              showcase your moves, unleash your energy and dance your way to
              victory. One stage, endless moves!
            </p>

            <p className="mt-5 text-base leading-8 text-[#C5C1CF]">
              Compete in either the Solo Showdown (60–90 seconds, judged
              individually) or Crew Clash (2–6 members, 2–3 minutes, judged on
              choreography, synchronisation, and creativity).
            </p>
          </div>
        </section>

        {/* Rounds and structure */}
        <section className="mb-16">
          <h3 className="mb-6 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
            <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
            EVENT STRUCTURE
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
        </section>



        {/* Rules and guidelines */}
        <section id="rules" className="mb-14 scroll-mt-28">
          <h3 className="mb-6 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
            <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
            RULES AND REGULATIONS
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


                <section className="mb-14">
          <h3 className="mb-6 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
            <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
            WINNER SELECTION
          </h3>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0F0B17]">
            <table className="w-full text-left">
              <thead className="border-b border-white/10 bg-[#AF69FF]/10">
                <tr>
                  <th className="px-5 py-4 font-mono text-xs tracking-[0.2em] text-[#D9B8FF]">
                    CATEGORY
                  </th>
                  <th className="px-5 py-4 text-right font-mono text-xs tracking-[0.2em] text-[#D9B8FF]">
                    PRIZE
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/10">
                {[
                  { position: "SOLO", prize: "TROPHY & CERTIFICATE" },
                  { position: "GROUP", prize: "MEDAL & CERTIFICATE" },
                ].map((item) => (
                  <tr key={item.position}>
                    <td className="px-5 py-4 text-sm font-semibold text-white">
                      {item.position}
                    </td>
                    <td className="px-5 py-4 text-right font-['Orbitron'] text-sm font-bold text-[#D9B8FF]">
                      {item.prize}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
            Note: Event location is tentative and subject to change depending on
            requirements and convenience. Terms and conditions apply.
          </p>
        </div>
      </div>

      <EventDetailsFooter />
    </main>
  );
}