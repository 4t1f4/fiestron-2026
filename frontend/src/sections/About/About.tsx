import { useEffect, useRef, useState } from "react";

import { initAbout } from "./about";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import RegistrationModal from "../../components/RegistrationModal/RegistrationModal";

import "./about.css";

gsap.registerPlugin(ScrollTrigger);


// Split the text into individual characters for the terminal typing effect.
function typed(text: string) {
  return Array.from(text).map((char, index) => (
    <span className="terminal-char" key={index}>
      {char === " " ? "\u00A0" : char}
    </span>
  ));
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  // Controls the registration modal.
  const [registrationOpen, setRegistrationOpen] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const terminal = terminalRef.current;

    if (!section || !canvas || !terminal) return;

    // Start the animated WebGL background.
    const cleanupCanvas = initAbout(section, canvas);

    const chars = terminal.querySelectorAll(".terminal-char");
    const cursor = terminal.querySelector(".token-cursor");

    // Hide the code first so it can appear character by character.
    gsap.set(chars, {
      autoAlpha: 0,
    });

    if (cursor) {
      gsap.set(cursor, {
        autoAlpha: 0,
      });
    }

    // Start the typing effect when the terminal scrolls into view.
    const typingTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: terminal,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    typingTimeline.to(chars, {
      autoAlpha: 1,
      duration: 0.01,
      stagger: 0.018,
      ease: "none",
    });

    if (cursor) {
      typingTimeline.to(cursor, {
        autoAlpha: 1,
        duration: 0.1,
      });
    }

    // Remove animations and listeners when the component unmounts.
    return () => {
      cleanupCanvas?.();
      typingTimeline.scrollTrigger?.kill();
      typingTimeline.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="
        about-section
        relative isolate flex min-h-screen w-full
        items-center justify-center overflow-hidden
        px-6 py-24
        bg-[#06040A]
        font-body
        max-[768px]:px-4 max-[768px]:py-16
      "
    >
      {/* Animated background sits behind all the About content. */}
      <canvas
        ref={canvasRef}
        className="
          about-canvas
          pointer-events-none absolute inset-0
          z-0 h-full w-full
        "
        aria-hidden="true"
      />

      {/* Main About content */}
      <div className="relative z-[1] flex w-full max-w-[900px] flex-col items-center text-center">

        {/* Small section label */}
        <p className="mb-5 flex items-center justify-center gap-2 whitespace-nowrap font-mono text-[8px] font-bold tracking-[0.2em] text-[#AF69FF] sm:gap-4 sm:text-[10px] sm:tracking-[0.35em]">
          <span className="h-[2px] w-[22px] shrink-0 bg-[#AF69FF] sm:w-9" />
          ABOUT US · SINCE 2016–17
          <span className="h-[2px] w-[22px] shrink-0 bg-[#AF69FF] sm:w-9" />
        </p>

        {/* Main heading */}
        <h2 className="mb-5 font-['Orbitron'] text-3xl font-black tracking-[0.08em] text-white sm:text-5xl lg:text-6xl">
          THE LOOP{" "}
          <span className="text-[#AF69FF] drop-shadow-[0_0_20px_rgba(175,105,255,0.35)]">
            BEGINS HERE
          </span>
        </h2>

        {/* Short introduction */}
        <p
          className="
            about-lede
            mb-12 max-w-[650px]
            text-[0.95rem] font-light leading-[1.8]
            max-[768px]:mb-8 max-[768px]:text-[0.85rem]
          "
        >
          Born from the Department of Computer Science at K.C. College,
          Tech Club has been a platform for student identity, creativity
          and innovation since 2016–17. Home to the annual FIESTRON,
          it brings technology and imagination together.
        </p>

        {/* Code editor */}
        <div
          className="
            mb-10 w-full overflow-hidden rounded-lg
            border border-[rgba(175,105,255,0.25)]
            bg-[rgba(12,9,15,0.82)]
            text-left
            shadow-[0_20px_40px_rgba(0,0,0,0.6),0_0_25px_rgba(157,78,221,0.08)]
            backdrop-blur-[16px]
          "
        >
          {/* Editor top bar */}
          <div
            className="
              flex items-center justify-between
              border-b border-[rgba(255,255,255,0.06)]
              bg-[rgba(255,255,255,0.02)]
              px-5 py-[0.85rem]
              max-[768px]:px-[0.85rem] max-[768px]:py-3
            "
          >
            {/* Terminal window controls */}
            <div className="flex gap-2">
              <span className="h-[10px] w-[10px] rounded-full bg-[#FF5F56]" />
              <span className="h-[10px] w-[10px] rounded-full bg-[#FFBD2E]" />
              <span className="h-[10px] w-[10px] rounded-full bg-[#27C93F]" />
            </div>

            {/* Filename */}
            <div
              className="
                font-heading text-[0.72rem]
                tracking-[0.08em] text-[#A99AA5]
                max-[768px]:text-[0.6rem]
              "
            >
              fiestron.config.ts
            </div>

            {/* College branding */}
            <div
              className="
                font-heading text-[0.62rem] font-semibold
                tracking-[0.15em] text-[#9D4EDD]
                max-[768px]:text-[0.5rem]
                max-[420px]:hidden
              "
            >
              K.C. COLLEGE
            </div>
          </div>

          {/* Terminal */}
          <div
            ref={terminalRef}
            className="
              code-body overflow-x-auto p-6
              font-mono text-[0.85rem] leading-[1.9]
              text-[#F5F0F5] whitespace-pre
              max-[768px]:p-4 max-[768px]:text-[0.75rem]
            "
          >
            <code className="block">

              <div className="code-line">
                <span className="text-[#6E5B6E] italic">
                  {typed("// fiestron.config.ts — System Configuration")}
                </span>
              </div>

              <div className="code-line">
                <span className="font-semibold text-[#FF2E93]">
                  {typed("const")}
                </span>

                {typed(" ")}

                <span className="text-[#9D4EDD]">
                  {typed("fiestron")}
                </span>

                {typed(" = {")}
              </div>

              <div className="code-line">
                {typed("  institution: ")}

                <span className="text-[#00F0FF]">
                  {typed('"K.C. College, Mumbai"')}
                </span>

                {typed(",")}
              </div>

              <div className="code-line">
                {typed("  origin: ")}

                <span className="text-[#00F0FF]">
                  {typed('"Academic Year 2016–17"')}
                </span>

                {typed(",")}
              </div>

              <div className="code-line">
                {typed("  foundedBy: ")}

                <span className="text-[#00F0FF]">
                  {typed('"Department of Computer Science"')}
                </span>

                {typed(",")}
              </div>

              <div className="code-line">
                {typed("  platform: ")}

                <span className="text-[#00F0FF]">
                  {typed('"Student Identity & Innovation"')}
                </span>

                {typed(",")}
              </div>

              <div className="code-line">
                {typed("  flagshipEvent: ")}

                <span className="text-[#00F0FF]">
                  {typed('"FIESTRON"')}
                </span>

                {typed(",")}
              </div>

              <div className="code-line">
                {typed("  focus: [")}

                <span className="text-[#00F0FF]">
                  {typed('"Technology"')}
                </span>

                {typed(", ")}

                <span className="text-[#00F0FF]">
                  {typed('"Innovation"')}
                </span>

                {typed(", ")}

                <span className="text-[#00F0FF]">
                  {typed('"Creativity"')}
                </span>

                {typed("],")}
              </div>

              <div className="code-line">
                {typed("  theme: {")}
              </div>

              <div className="code-line">
                {typed("    name: ")}

                <span className="text-[#00F0FF]">
                  {typed('"DEJA VU"')}
                </span>

                {typed(",")}
              </div>

              <div className="code-line">
                {typed("    concept: ")}

                <span className="text-[#00F0FF]">
                  {typed('"You’ve Been Here Before"')}
                </span>

                {typed(",")}
              </div>

              <div className="code-line">
                {typed("    explores: [")}

                <span className="text-[#00F0FF]">
                  {typed('"Time Loops"')}
                </span>

                {typed(", ")}

                <span className="text-[#00F0FF]">
                  {typed('"Alternate Realities"')}
                </span>

                {typed(", ")}

                <span className="text-[#00F0FF]">
                  {typed('"Parallel Possibilities"')}
                </span>

                {typed("]")}
              </div>

              <div className="code-line">
                {typed("  },")}
              </div>

              <div className="code-line">
                {typed("};")}
              </div>

              <div className="code-line">
                <span className="text-[#FFBE0B]">
                  {typed("initialize")}
                </span>

                {typed("(fiestron); ")}

                <span className="token-cursor">_</span>
              </div>

            </code>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap justify-center gap-[1.2rem] max-[768px]:gap-3">

          {/* Primary action: Open registration modal */}
          <span className="about-btn-wrap about-btn-wrap--primary">
            <button
              type="button"
              onClick={() => setRegistrationOpen(true)}
              className="about-btn about-btn--primary"
            >
              <span
                className="about-btn-sheen"
                aria-hidden="true"
              />

              <span className="about-btn-label">
                REGISTER NOW
              </span>

              <span
                className="about-btn-arrow"
                aria-hidden="true"
              >
                ↗
              </span>
            </button>
          </span>

          {/* Secondary action: Explore council */}
          <span className="about-btn-wrap about-btn-wrap--secondary">
            <a
              href="/council"
              className="about-btn about-btn--secondary"
            >
              <span
                className="about-btn-sheen"
                aria-hidden="true"
              />

              <span className="about-btn-label">
                MEET THE MINDS
              </span>

            </a>
          </span>

        </div>
      </div>

      {/* Registration Modal */}
      <RegistrationModal
        isOpen={registrationOpen}
        onClose={() => setRegistrationOpen(false)}
      />

    </section>
  );
}