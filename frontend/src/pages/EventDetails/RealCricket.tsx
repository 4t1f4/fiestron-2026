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

const REGISTER_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScsTjt44Kqy07n41qrZLtf0-gB-1iIKa3TliZqcylG2uEcH4g/viewform?usp=publish-editor";

const HERO_BG_IMAGE = "/images/events/cricket/GAMING EVENT1.jpg";

const EVENT_SPECS = [
  {
    icon: CalendarDays,
    label: "DATE",
    value: "15 Dec 2026",
  },
  {
    icon: Clock,
    label: "TIME",
    value: "11:30 AM onwords",
  },
  {
    icon: MapPin,
    label: "VENUE",
    value: "Classroom 1 & 2",
  },
  {
    icon: Users,
    label: "PARTICIPATION",
    value: "Individual ",
  },
  {
    icon: Ticket,
    label: "ENTRY",
    value: "FREE ",
  },
  {
    icon: Trophy,
    label: "PRIZE POOL",
    value: "₹5,000*",
  },
];

const ROUNDS = [
  {
    step: "DAY 01 · OPEN ROUNDS",
    title: "Single-Elimination Knockouts",
    description:
      "Free walk-in registration at the venue. Compete in intense 5-over 1v1 single-elimination matches—the top 8 players qualify for Day 2.",
  },
  {
    step: "DAY 02 · FINAL 8",
    title: "Quarter-Finals to Grand Final",
    description:
      "The final 8 battle through Quarter-Finals, Semi-Finals, a Third-Place match, and the Grand Final live on the main stage.",
  },
];

const RULES = [
  {
    label: "Format & Device",
    text: "Individual participation only (1v1 format). Each participant must play on their own mobile phone.",
  },
  {
    label: "Match & Tie-Breaker Rules",
    text: "Each match is played in a 5-over single-elimination knockout format. A Super Over decides the winner in case of a tie.",
  },
  {
    label: "Fair Play & Locked Settings",
    text: "All matches are played on standard difficulty. Boosters and premium cards are strictly prohibited, and game settings are locked by the KRAFTON crew before each match.",
  },
  {
    label: "Registration & Verification",
    text: "Free walk-in registration is available at the venue on Day 1. Participants must follow event coordinator instructions, and match results are recorded by the venue crew.",
  },
  {
    label: "Prize Pool Distribution (₹5,000*)",
    text: "1st Place: 40% · 2nd Place: 24% · 3rd Place: 14% · 4th Place: 10% · 5th Place: 6% · 6th Place: 6%.",
  },
];

export default function RealCricket() {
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
            GAMING & ESPORTS EVENT
          </span>

          <p className="mb-2 font-mono text-xs tracking-[0.28em] text-[#A99AA5]">
            EVENT 06 <span className="text-[#AF69FF]">/</span> FIESTRON 2026
          </p>

          <h1 className="mb-3 font-['Orbitron'] text-4xl font-extrabold uppercase tracking-wide text-white sm:text-6xl">
            REAL CRICKET
          </h1>

          <p className="max-w-2xl text-base text-[#D4CEDE] sm:text-lg">
            Step into the virtual stadium and showcase your cricketing skills in
            an intense 1v1 knockout tournament leading to the main stage Grand
            Final.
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
                    item.label === "PRIZE POOL"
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
              1V1 SOLO
            </span>
          </div>

          <div className="mt-8 max-w-4xl">
            <h3 className="mb-4 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
              <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
              OVERVIEW
            </h3>

            <p className="text-base leading-8 text-[#C5C1CF]">
              Think you&apos;ve got what it takes to rule the cricket pitch? Step
              into the virtual stadium and showcase your cricketing skills in an
              exciting 1v1 Real Cricket tournament! Compete head-to-head in
              intense 5-over knockout matches, outplay your opponents, and earn
              your spot in the Day 2 main stage finals.
            </p>
          </div>
        </section>

        {/* Tournament structure */}
        <section className="mb-16">
          <h3 className="mb-6 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
            <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
            TOURNAMENT STRUCTURE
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

        {/* Rules and prize distribution */}
        <section className="mb-14">
          <h3 className="mb-6 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
            <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
            RULES & PRIZE BREAKDOWN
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

        {/* Prize distribution */}
        <section className="mb-14">
          <h3 className="mb-6 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
            <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
            PRIZE DISTRIBUTION
          </h3>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0F0B17]">
            <table className="w-full text-left">
              <thead className="border-b border-white/10 bg-[#AF69FF]/10">
                <tr>
                  <th className="px-5 py-4 font-mono text-xs tracking-[0.2em] text-[#D9B8FF]">
                    POSITION
                  </th>
                  <th className="px-5 py-4 text-right font-mono text-xs tracking-[0.2em] text-[#D9B8FF]">
                    PRIZE
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/10">
                {[
                  { position: "1st", prize: "₹2,000" },
                  { position: "2nd", prize: "₹1,200" },
                  { position: "3rd", prize: "₹700" },
                  { position: "4th", prize: "₹500" },
                  { position: "5th", prize: "₹300" },
                  { position: "6th", prize: "₹300" },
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
          <a
            href={REGISTER_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-lg bg-[#AF69FF] px-7 py-3.5 font-mono text-sm font-bold tracking-[0.15em] text-black transition hover:bg-[#D9B8FF]"
          >
            REGISTER NOW
            <ArrowUpRight size={17} />
          </a>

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