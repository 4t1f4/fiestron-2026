import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CalendarClock, MapPin } from "lucide-react";

export default function RealCricketRegistration() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#080510] px-4 py-24 font-['Space_Grotesk',sans-serif] text-white sm:px-8">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[550px] w-[800px] -translate-x-1/2 rounded-full bg-[#9147FF]/12 blur-[150px]" />

      <Link
        to="/home"
        className="group absolute left-6 top-8 z-20 inline-flex items-center gap-2.5 text-[0.9rem] font-medium text-[#CDBBE8] no-underline transition-all duration-200 hover:-translate-x-[3px] hover:text-white sm:left-12"
      >
        <ArrowLeft size={16} />
        <span>Back to Home</span>
      </Link>

      <div className="relative z-10 w-full max-w-2xl">
        <div className="mb-8 text-center">
          <span className="mb-4 inline-flex items-center justify-center gap-3 font-['IBM_Plex_Mono',monospace] text-[0.7rem] font-semibold tracking-[0.28em] text-[#C9A6FF]">
            <span className="h-px w-[26px] bg-gradient-to-r from-transparent to-[#AF69FF]" />
            GAMING & SPORTS · SPOT REGISTRATION
            <span className="h-px w-[26px] bg-gradient-to-l from-transparent to-[#AF69FF]" />
          </span>

          <h1 className="font-['Orbitron',sans-serif] text-[clamp(2rem,5vw,3rem)] font-black leading-[1.2] tracking-[0.015em] text-white">
            REAL
            <span className="text-[#AF69FF] [text-shadow:0_0_25px_rgba(175,105,255,0.35)]">
              {" "}CRICKET
            </span>
          </h1>
        </div>

        <div className="overflow-hidden rounded-[20px] border border-[#D9B8FF]/25 bg-gradient-to-br from-[#2A1350]/78 via-[#180D2B]/82 to-[#0F0818]/88 p-7 text-center shadow-[0_24px_70px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-[22px] sm:p-10">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-[#AF69FF]/35 bg-[#AF69FF]/12 px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.16em] text-[#D9B8FF]">
            ONLINE REGISTRATION CLOSED
          </div>

          <h2 className="font-['Orbitron',sans-serif] text-xl font-bold text-white sm:text-2xl">
            Spot Registration Open at Venue
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#BCB3CB] sm:text-base">
            Online registrations for <strong className="text-white">Real Cricket</strong> are now closed. You can still participate via{" "}
            <strong className="text-white">spot registration</strong> at the event venue—please check the event details page for exact timings and venue info.
          </p>

          <div className="mt-6 grid gap-3 text-left sm:grid-cols-2">
            <div className="rounded-xl border border-[#AF69FF]/20 bg-[#080510]/65 p-4">
              <div className="mb-1 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#C9A6FF]">
                <CalendarClock size={14} className="text-[#AF69FF]" />
                <span>TIMINGS</span>
              </div>
              <p className="text-xs leading-6 text-[#D4CEDE]">
                Check the official event schedule for exact reporting & round timings.
              </p>
            </div>

            <div className="rounded-xl border border-[#AF69FF]/20 bg-[#080510]/65 p-4">
              <div className="mb-1 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#C9A6FF]">
                <MapPin size={14} className="text-[#AF69FF]" />
                <span>SPOT ENTRY</span>
              </div>
              <p className="text-xs leading-6 text-[#D4CEDE]">
                Arrive early at the venue with your College ID Card and any valid Government ID for on-the-spot registration.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/events/real-cricket"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-[10px] border border-[#D9B8FF]/32 bg-gradient-to-r from-[#7A2FD6] to-[#AF69FF] px-7 py-3.5 font-['Orbitron',sans-serif] text-xs font-bold tracking-[0.08em] text-white shadow-[0_8px_30px_rgba(145,71,255,0.25)] transition hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
            >
              VIEW EVENT TIMINGS & DETAILS
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/home"
              className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] border border-white/15 bg-white/5 px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.12em] text-[#D4CEDE] transition hover:border-[#AF69FF]/40 hover:text-white sm:w-auto"
            >
              BACK TO HOME
            </Link>
          </div>
        </div>

        <p className="mt-7 text-center font-['IBM_Plex_Mono',monospace] text-[0.65rem] font-semibold tracking-[0.18em] text-[#766A86]">
          FIESTRON 2026
          <span className="px-1.5 text-[#AF69FF]">•</span>
          K.C. COLLEGE, MUMBAI
        </p>
      </div>
    </main>
  );
}