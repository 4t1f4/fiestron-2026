import { useState } from "react";
import { Plus, Minus, ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

import "./faq.css";

const faqItems = [
  {
    question: "What is Fiestron 2026?",
    answer:
      "Fiestron is the annual techno-cultural festival organised by the Tech Club, Department of Computer Science, K.C. College, Churchgate, Mumbai. Held on 15 and 16 December 2026, it brings together 18 technical, non-technical, gaming, and sports events.",
  },
  {
    question: "Who can participate in Fiestron?",
    answer:
      "Eligibility and team size depend on the event. Open the Events section and click DETAILS on any event card to check its team size, fees, rules and regulations, venue, and timings. You can also visit the Timeline section.",
  },
  {
    question: "How do I register for events?",
    answer:
      "Use the REGISTER button in the navigation bar or on any event card in the Timeline section. Contingent Leaders can register through the CL Registration page linked in the announcement bar or by using the CL REGISTRATION button in the navigation bar.",
  },
  {
    question: "What is the event registration deadline?",
    answer:
      "Official registration deadlines and slot confirmations will be announced through our announcement bar and social media channels before the fest.",
  },
  {
    question: "Are there any participation fees?",
    answer:
      "Fees vary by event. Open the Events section and click DETAILS on any event card to check its entry fee.",
  },
  {
    question: "What prizes can I win?",
    answer:
      "Prize pools vary by event. Open the Events section and click DETAILS on any event card to check its prize pool. Visit the Timeline section for the rules and regulations, including how winners are selected.",
  },
  {
    question: "Do I need to bring my own laptop for technical events?",
    answer:
      "Technical events are held in the CS Labs (Outer, Inner, and Hardware), but requirements vary by event. Check the event's RULES & REGULATIONS in the Timeline section before the fest. If anything is unclear, contact the team using the details below.",
  },
  {
    question: "Can I participate in multiple events?",
    answer:
      "Yes, as long as the event timings do not overlap. Several events may run simultaneously, so check the Timeline section and use the day and category filters to plan your schedule. Events marked \"onwards\" have a start time but no fixed end time.",
  },
  {
    question: "Who do I contact if something is unclear?",
    answer:
      "You can contact Humaira (+91 93726 63980), Khushal (+91 75061 24121), or Saad (+91 88280 90762). You can also email us at kccs.techclub@gmail.com or follow @kc.techclub on Instagram and K.C. College, Churchgate, Mumbai, on LinkedIn.",
  },
];

export default function Faq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  function toggleFaq(index: number) {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  }

  return (
    <section
      id="faq"
      className="faq-section-wrapper relative w-full px-5 py-24 sm:px-10"
    >
      <div className="faq-container relative z-10 mx-auto w-full max-w-7xl">

        {/* A quick introduction to the FAQ section */}
        <header className="faq-header">
          <h2 className="font-['Orbitron'] text-3xl font-black tracking-[0.08em] text-white sm:text-5xl lg:text-6xl">
            GOT QUESTIONS?{" "}
            <span className="text-[#AF69FF] drop-shadow-[0_0_20px_rgba(175,105,255,0.35)]">
              WE'VE GOT ANSWERS.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm font-medium leading-7 text-[#C5C1CF]">
            Everything you need to know about Fiestron 2026: who can join, how
            to register, what to bring, and who to ask when you're stuck.
          </p>
        </header>

        <div className="faq-layout">

          {/* Contact information stays beside the questions */}
          <aside className="faq-left-sticky">
            <p className="mb-5 flex items-center gap-4 font-mono text-[10px] font-bold tracking-[0.35em] text-[#AF69FF]">
              <span className="h-[2px] w-9 bg-[#AF69FF]" />
              FREQUENTLY ASKED
              <span className="h-[2px] w-9 bg-[#AF69FF]" />
            </p>

            <h3 className="font-['Orbitron'] text-3xl font-black leading-tight tracking-[0.08em] text-white lg:text-4xl">
              FREQUENTLY
              <br />
              ASKED
              <br />
              <span className="text-[#AF69FF] drop-shadow-[0_0_20px_rgba(175,105,255,0.35)]">
                QUESTIONS
              </span>
            </h3>


            {/* A separate contact option for questions and collaborations */}
            <div className="faq-contact-extra">
              <p>
                Still have a question? Interested in sponsorships,
                collaborations, or something else?
              </p>

              <Link to="/message" className="faq-contact-link">
                <MessageCircle size={16} aria-hidden="true" />
                <span>Drop us a message</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </aside>

          {/* Expandable FAQ questions */}
          <div className="faq-list">
            {faqItems.map((item, index) => {
              const isOpen = openFaqIndex === index;

              return (
                <div
                  key={item.question}
                  className={`faq-item ${isOpen ? "is-open" : ""}`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    className="faq-question-btn"
                  >
                    <span className="faq-question-text">
                      {item.question}
                    </span>

                    <span className="faq-toggle-icon" aria-hidden="true">
                      {isOpen ? (
                        <Minus size={15} />
                      ) : (
                        <Plus size={15} />
                      )}
                    </span>
                  </button>

                  <div className="faq-answer">
                    <div className="faq-answer-inner">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}