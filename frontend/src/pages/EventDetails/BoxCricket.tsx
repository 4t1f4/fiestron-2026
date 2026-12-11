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

const REGISTER_LINK = "/register/box-cricket";

const HERO_BG_IMAGE = "/images/events/box-cricket/SPORTS EVENT1.jpg";

const EVENT_SPECS = [
  {
    icon: CalendarDays,
    label: "DATE",
    value: "15 Dec 2026",
  },
  {
    icon: Clock,
    label: "TIME",
    value: "12:00 AM onwords",
  },
  {
    icon: MapPin,
    label: "VENUE",
    value: "Quadrangle",
  },
  {
    icon: Users,
    label: "TEAM",
    value: "6 Players (+1 Sub)",
  },
  {
    icon: Ticket,
    label: "ENTRY",
    value: "₹400",
  },
  {
    icon: Trophy,
    label: "PRIZE",
    value: "₹4500*",
  },
];

const ROUNDS = [
  {
    step: "STAGE 01",
    title: "Group / Knockout Matches",
    description:
      "Fast-paced 5-over matches played in a standard box setup with a tennis ball under a knockout or round-robin structure based on total entries.",
  },
  {
    step: "STAGE 02",
    title: "Semi-Finals",
    description:
      "Top-performing squads face off in high-intensity elimination fixtures where every run and over counts.",
  },
  {
    step: "STAGE 03",
    title: "Championship Final",
    description:
      "The top two teams clash in the Quadrangle for the Box Cricket title.",
  },
];


const RULES = [
  {
    label: "Match Format",
    text: "Each match will be played for 3 overs per team.",
  },
  {
    label: "Team Limit & Registration",
    text: "A maximum of 20 teams will be allowed on a First Come, First Served basis.",
  },
  {
    label: "College ID",
    text: "A college ID card is mandatory for all participants.",
  },
  {
    label: "Equipment",
    text: "Balls will be provided by the organisers. Teams must bring their own bats.",
  },
  {
    label: "Reporting & Schedule",
    text: "Teams must report at least 15 minutes before their scheduled match time. Matches will follow a fixed schedule. Delays caused by teams may lead to forfeiture of the match.",
  },
  {
    label: "Match Rules",
    text: "Overstepping, wides and no-balls will be penalised as per the match format.",
  },
  {
    label: "Footwear",
    text: "All players must wear sports shoes. Spikes are strictly prohibited.",
  },
  {
    label: "Conduct & Umpire Decisions",
    text: "Umpires' decisions will be final and binding. Any misconduct, indiscipline or argument with the umpire may result in disqualification.",
  },
  {
    label: "Rules on Match Day",
    text: "All rules and regulations will be explained by the organisers on the day of the match.",
  },
];

export default function BoxCricket() {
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
            SPORTS EVENT
          </span>

          <p className="mb-2 font-mono text-xs tracking-[0.28em] text-[#A99AA5]">
            EVENT 01 <span className="text-[#AF69FF]">/</span> FIESTRON 2026
          </p>

          <h1 className="mb-3 font-['Orbitron'] text-4xl font-extrabold uppercase tracking-wide text-white sm:text-6xl">
            BOX CRICKET
          </h1>

          <p className="max-w-2xl text-base text-[#D4CEDE] sm:text-lg">
            An energetic, fast-paced on-ground Box Cricket tournament testing
            teamwork, coordination, and sharp strategy in the Quadrangle.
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
              TEAM OF 6 (+1 SUB)
            </span>
          </div>

          <div className="mt-8 max-w-4xl">
            <h3 className="mb-4 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
              <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
              OVERVIEW
            </h3>

            <p className="text-base leading-8 text-[#C5C1CF]">
              A thrilling on-ground Box Cricket tournament where teams showcase
              teamwork, coordination, and strategy in an energetic, fast-paced
              format. Matches are played over 5 overs per game in a standard box
              setup using a tennis ball, structured as a knockout or round-robin
              depending on entries.
            </p>
          </div>
        </section>

        {/* Tournament format */}
        <section className="mb-16">
          <h3 className="mb-6 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
            <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
            TOURNAMENT FORMAT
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
                  { position: "1st", prize: "₹3,000 & Trophy" },
                  { position: "2nd", prize: "₹1,500" },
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
            Note: Event time & location are tentative and subject to change depending on requirements and convenience. Terms and conditions apply.
          </p>
        </div>
      </div>

      <EventDetailsFooter />
    </main>
  );
}