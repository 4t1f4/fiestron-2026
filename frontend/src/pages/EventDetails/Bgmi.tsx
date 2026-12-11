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
  ShieldAlert,
} from "lucide-react";

const REGISTER_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSciYQy_vk8tOLB9JjrIZR3AM7JB0XGNcpFHWydrI6t_X7gRgg/viewform?usp=header";

const HERO_BG_IMAGE = "/images/events/BGMI/BGMI3.jpg";

const EVENT_SPECS = [
  {
    icon: CalendarDays,
    label: "DATE",
    value: "16 Dec 2026",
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
    label: "TEAM",
    value: "4 Players (+1 Sub)",
  },
  {
    icon: Ticket,
    label: "ENTRY",
    value: "FREE",
  },
  {
    icon: Trophy,
    label: "PRIZE POOL",
    value: "₹10,000*",
  },
];

const ROUNDS = [
  {
    step: "STAGE 01 · ONLINE",
    title: "Online Qualifiers",
    description:
      "Open registration for university participants. Teams compete online, and the top 16 teams qualify for the on-campus LAN stage.",
  },
  {
    step: "STAGE 02 · ON-CAMPUS LAN",
    title: "Semi-Finals & Grand Finals",
    description:
      "Top 16 teams compete on campus.Matches are conducted in a lAN setup. Highest cumulative points wins.",
  },
];

const RULES = [
  {
    label: "Team Roster",
    text: "Each team must consist of 4 active players and 1 optional substitute.",
  },
  {
    label: "Match Format & Maps",
    text: "The grand finale features 16 teams in a single lobby playing 4 to 6 matches (~30 mins each with 10-min breaks). Map rotation: Erangel, Miramar, Rondo, and Erangel.",
  },
  {
    label: "Reporting & Briefing",
    text: "Players must report 1 hour before their first match for ID verification. A mandatory briefing is conducted 20 minutes prior to match start.",
  },
  {
    label: "Placement Points System",
    text: "1st (WWCD): 10 pts · 2nd: 6 pts · 3rd: 5 pts · 4th: 4 pts · 5th: 3 pts · 6th: 2 pts · 7th–8th: 1 pt · 9th–16th: 0 pts.",
  },
  {
    label: "Elimination Points",
    text: "Each elimination earns 1 point with no elimination cap. Final standings combine placement and elimination points.",
  },
  {
    label: "Tie-Breaker & Winner",
    text: "In case of a tie, total eliminations are considered first, followed by best single-match placement. Highest cumulative points wins.",
  },
];

export default function Bgmi() {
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
            EVENT 17 <span className="text-[#AF69FF]">/</span> FIESTRON 2026
          </p>

          <h1 className="mb-3 font-['Orbitron'] text-4xl font-extrabold uppercase tracking-wide text-white sm:text-6xl">
            BGMI
          </h1>

          <p className="max-w-2xl text-base text-[#D4CEDE] sm:text-lg">
            Enter the battleground and prove your squad&apos;s dominance through
            online qualifiers and on-campus LAN finals.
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
              SQUAD OF 4 (+1 SUB)
            </span>
          </div>

          <div className="mt-8 max-w-4xl">
            <h3 className="mb-4 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
              <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
              OVERVIEW
            </h3>

            <p className="text-base leading-8 text-[#C5C1CF]">
              Get ready to enter the battleground and prove your team&apos;s
              dominance! BGMI is an exciting team-based battle royale tournament
              where players compete through intense matches, strategic gameplay,
              and teamwork. Teams battle through online qualifiers, with the
              top 16 teams advancing to the on-campus LAN finals.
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

          {/* Powered by callout */}
          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0F0B17] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#AF69FF]/35 bg-[#AF69FF]/10 text-[#D9B8FF]">
                <ShieldAlert size={18} />
              </span>
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#8E829E]">
                  OFFICIAL PARTNERS
                </p>
                <h4 className="font-['Orbitron'] text-sm font-bold text-white">
                  Powered by KRAFTON Esports & Monster Energy
                </h4>
              </div>
            </div>
            <p className="text-sm text-[#C5C1CF] sm:text-right">
              ₹10,000* Prize Pool · Free Entry · On-Campus LAN Finals
            </p>
          </div>
        </section>

        {/* Rules and points system */}
        <section className="mb-14">
          <h3 className="mb-6 flex items-center gap-2.5 font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-white">
            <span className="inline-block h-4 w-[3px] rounded-full bg-[#AF69FF]" />
            RULES & POINTS SYSTEM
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
                  { position: "1st (WWCD)", prize: "₹3,500" },
                  { position: "2nd", prize: "₹2,000" },
                  { position: "3rd", prize: "₹1,200" },
                  { position: "4th", prize: "₹800" },
                  { position: "5th", prize: "₹600" },
                  { position: "6th", prize: "₹500" },
                  { position: "7th–8th", prize: "₹300" },
                  { position: "9th–16th", prize: "₹100" },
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