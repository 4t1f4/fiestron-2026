import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import type { ComponentType, MouseEvent } from "react";

import {
  X,
  ArrowRight,
  Code2,
  Trophy,
  Gamepad2,
  Sparkles,
  Compass,
  Zap,
  Camera,
  Laptop,
  Gift,
  Music,
  Swords,
  Crown,
  Terminal,
  Palette,
  Cpu,
  Brain,
  Mic,
  Puzzle,
  Flame,
  Coins,
  Layers,
  Ticket,
  Dumbbell,
  Wind,
  Dice5,
  MessageCircle,
  Wallet,
  Trash2,
  Shirt,
} from "lucide-react";

import {
  timelineEvents,
  type TimelineEvent,
  type EventCategory as TimelineEventCategory,
} from "../../sections/Timeline/timelineData";

import "./registrationModal.css";

type IconComponent = ComponentType<{ size?: number }>;

interface RegistrationEvent extends TimelineEvent {
  icon: IconComponent;
  entryFee: string;
}

interface EventCategoryGroup {
  category: TimelineEventCategory;
  label: string;
  events: RegistrationEvent[];
}

// Placeholder fee labels per event name
const eventFeePlaceholders: Record<string, string> = {
  // technical events
  "Escape the Logic Timeline": "FREE",
  "LensVerse": "FREE",
  "Ai or Human ?": "FREE",
  "Prompt Heist": "FREE",
  "Time Loop Hackathon": "₹100",
  "TechVerse": "₹50",

  // non technical events
  "Memory Reboot": "FREE",
  "Design Disaster": "FREE",
  "Rewind the Scene": "FREE",
  "Loop the Beat": "₹50 Solo · ₹100 Team",
  "Fiestron’s Got Latent": "₹50 Solo · ₹100 Team",
  "Reality.exe": "₹100",
  "Era Unleashed": "₹50 Solo · ₹100 Team",
  // gaming and sports events
  "BGMI": "FREE",
  "Real Cricket": "FREE",
  "Box Cricket": "₹400",
  "Chess": "₹50",
  "Carrom": "₹50",
  "Table Tennis": "₹50",
  "Tug of War": "₹200",
  "FIFA": "₹50"
};

const DEFAULT_FEE_PLACEHOLDER = "FEE TBA";

// Fallback icons per category
const categoryIcons: Record<TimelineEventCategory, IconComponent> = {
  Technical: Code2,
  "Non-Technical": Sparkles,
  "Gaming & Sports": Gamepad2,
};

// Distinct icon mapping by event keyword/name
function getEventIcon(
  eventName: string,
  category: TimelineEventCategory
): IconComponent {
  const name = eventName.toLowerCase();

  if (name.includes("fashion show") || name.includes("era unleashed"))
    return Shirt;

  if (name.includes("coin drop")) return Coins;
  if (name.includes("stack attack")) return Layers;
  if (name.includes("ticket toss")) return Ticket;
  if (name.includes("brick balance")) return Dumbbell;

  if (name.includes("tug of war")) return Dumbbell;

  if (name.includes("blow the ball") || name.includes("straw suction"))
    return Wind;

  if (name.includes("7 up 7 down")) return Dice5;
  if (name.includes("confusing words")) return MessageCircle;
  if (name.includes("penny stack")) return Wallet;
  if (name.includes("paper ball")) return Trash2;

  if (name.includes("hackathon") || name.includes("build")) return Trophy;

  if (
    name.includes("treasure") ||
    name.includes("hunt") ||
    name.includes("reality")
  )
    return Compass;

  if (
    name.includes("type") ||
    name.includes("sprint") ||
    name.includes("speed") ||
    name.includes("techverse")
  )
    return Zap;

  if (
    name.includes("reel") ||
    name.includes("photo") ||
    name.includes("shoot") ||
    name.includes("rewind")
  )
    return Camera;

  if (
    name.includes("seminar") ||
    name.includes("workshop") ||
    name.includes("talk")
  )
    return Laptop;

  if (
    name.includes("stall") ||
    name.includes("market") ||
    name.includes("expo")
  )
    return Sparkles;

  if (
    name.includes("lucky") ||
    name.includes("draw") ||
    name.includes("raffle")
  )
    return Gift;

  if (
    name.includes("dj") ||
    name.includes("music") ||
    name.includes("night") ||
    name.includes("loop the beat")
  )
    return Music;

  if (
    name.includes("bgmi") ||
    name.includes("pubg") ||
    name.includes("valorant") ||
    name.includes("battle") ||
    name.includes("cricket")
  )
    return Swords;

  if (
    name.includes("clash") ||
    name.includes("royale") ||
    name.includes("chess")
  )
    return Crown;

  if (
    name.includes("free fire") ||
    name.includes("gaming") ||
    name.includes("esport") ||
    name.includes("fifa")
  )
    return Gamepad2;

  if (
    name.includes("debug") ||
    name.includes("terminal") ||
    name.includes("linux")
  )
    return Terminal;

  if (
    name.includes("ui") ||
    name.includes("ux") ||
    name.includes("design") ||
    name.includes("art") ||
    name.includes("lens") ||
    name.includes("color")
  )
    return Palette;

  if (
    name.includes("ai") ||
    name.includes("ml") ||
    name.includes("bot") ||
    name.includes("hardware") ||
    name.includes("prompt")
  )
    return Cpu;

  if (
    name.includes("quiz") ||
    name.includes("brain") ||
    name.includes("memory")
  )
    return Brain;

  if (
    name.includes("pitch") ||
    name.includes("debate") ||
    name.includes("mic") ||
    name.includes("latent")
  )
    return Mic;

  if (
    name.includes("escape") ||
    name.includes("puzzle") ||
    name.includes("logic") ||
    name.includes("emoji")
  )
    return Puzzle;

  if (
    name.includes("code") ||
    name.includes("web") ||
    name.includes("dev")
  )
    return Code2;

  if (name.includes("carnival") || name.includes("fun")) return Flame;

  return categoryIcons[category];
}

// Category display order
const categoryOrder: TimelineEventCategory[] = [
  "Technical",
  "Non-Technical",
  "Gaming & Sports",
];

// Category labels
const categoryLabels: Record<TimelineEventCategory, string> = {
  Technical: "TECHNICAL EVENTS",
  "Non-Technical": "NON-TECHNICAL EVENTS",
  "Gaming & Sports": "GAMING & SPORTS EVENTS",
};

// Automatically get all registerable events from timeline data
const eventCategories: EventCategoryGroup[] = categoryOrder.map(
  (category) => ({
    category,
    label: categoryLabels[category],

    events: timelineEvents
      .filter(
        (event): event is TimelineEvent & {
          category: TimelineEventCategory;
        } => event.kind === "event" && event.category === category
      )
      .map((event) => ({
        ...event,
        icon: getEventIcon(event.name, category),
        entryFee:
          eventFeePlaceholders[event.name] ?? DEFAULT_FEE_PLACEHOLDER,
      })),
  })
);

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RegistrationModal({
  isOpen,
  onClose,
}: RegistrationModalProps) {
  const navigate = useNavigate();
  const [externalOpen, setExternalOpen] = useState<boolean>(false);

  const visible = isOpen || externalOpen;

  // Listen for custom open event from AnnouncementBar
  useEffect(() => {
    function handleExternalOpen() {
      setExternalOpen(true);
    }

    window.addEventListener("fiestron:open-registration", handleExternalOpen);
    return () =>
      window.removeEventListener("fiestron:open-registration", handleExternalOpen);
  }, []);

  // Handle body scroll and Escape key
  useEffect(() => {
    if (!visible) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setExternalOpen(false);
        onClose();
      }
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [visible, onClose]);

  function handleModalClose() {
    setExternalOpen(false);
    onClose();
  }

  if (!visible) return null;

  // Handle event registration clicks
  function handleEventClick(
    e: MouseEvent<HTMLButtonElement>,
    event: RegistrationEvent
  ) {
    e.preventDefault();
    const normalizedName = event.name.toLowerCase();

    // Gaming & Sports Events
    // if (normalizedName.includes("real cricket")) {
    //   handleModalClose();
    //   window.open(
    //     "https://docs.google.com/forms/d/e/1FAIpQLScsTjt44Kqy07n41qrZLtf0-gB-1iIKa3TliZqcylG2uEcH4g/viewform?usp=publish-editor",
    //     "_blank",
    //     "noopener,noreferrer"
    //   );
    //   return;
    // }

    // if (normalizedName.includes("bgmi")) {
    //   handleModalClose();
    //   window.open(
    //     "https://docs.google.com/forms/d/e/1FAIpQLSciYQy_vk8tOLB9JjrIZR3AM7JB0XGNcpFHWydrI6t_X7gRgg/viewform?usp=header",
    //     "_blank",
    //     "noopener,noreferrer"
    //   );
    //   return;
    // }


    // Gaming & Sports Events
    if (normalizedName.includes("real cricket")) {
      handleModalClose();
      navigate("/register/real-cricket");
      return;
    }

    if (normalizedName.includes("bgmi")) {
      handleModalClose();
      navigate("/register/bgmi");
      return;
    }

    if (normalizedName.includes("box cricket")) {
      handleModalClose();
      navigate("/register/box-cricket");
      return;
    }

    if (normalizedName.includes("chess")) {
      handleModalClose();
      navigate("/register/chess");
      return;
    }

    if (normalizedName.includes("carrom")) {
      handleModalClose();
      navigate("/register/carrom");
      return;
    }

    if (normalizedName.includes("table tennis")) {
      handleModalClose();
      navigate("/register/table-tennis");
      return;
    }

    if (normalizedName.includes("fifa")) {
      handleModalClose();
      navigate("/register/fifa");
      return;
    }

    if (normalizedName.includes("tug of war")) {
      handleModalClose();
      navigate("/register/tug-of-war");
      return;
    }

    // Technical Events
    if (normalizedName.includes("escape the logic timeline")) {
      handleModalClose();
      navigate("/register/escape-the-logic-timeline");
      return;
    }

    if (normalizedName.includes("lensverse")) {
      handleModalClose();
      navigate("/register/lensverse");
      return;
    }

    if (normalizedName.includes("ai or human")) {
      handleModalClose();
      navigate("/register/ai-or-human");
      return;
    }

    if (normalizedName.includes("prompt heist")) {
      handleModalClose();
      navigate("/register/prompt-heist");
      return;
    }

    if (normalizedName.includes("techverse")) {
      handleModalClose();
      navigate("/register/techverse");
      return;
    }

    if (normalizedName.includes("time loop hackathon")) {
      handleModalClose();
      navigate("/register/time-loop-hackathon");
      return;
    }

    // Non-Technical Events
    if (normalizedName.includes("memory reboot")) {
      handleModalClose();
      navigate("/register/memory-reboot");
      return;
    }

    if (normalizedName.includes("design disaster")) {
      handleModalClose();
      navigate("/register/design-disaster");
      return;
    }

    if (normalizedName.includes("rewind the scene")) {
      handleModalClose();
      navigate("/register/rewind-the-scene");
      return;
    }

    if (normalizedName.includes("loop the beat")) {
      handleModalClose();
      navigate("/register/loop-the-beat");
      return;
    }

    if (normalizedName.includes("latent")) {
      handleModalClose();
      navigate("/register/fiestron-got-latent");
      return;
    }

    if (
      normalizedName.includes("reality.exe") ||
      normalizedName.includes("reality exe")
    ) {
      handleModalClose();
      navigate("/register/reality-exe");
      return;
    }

    if (
      normalizedName.includes("fashion show") ||
      normalizedName.includes("era unleashed")
    ) {
      handleModalClose();
      navigate("/register/fashion-show");
      return;
    }

    alert(`Registration for "${event.name}" will be available soon!`);
  }

  return createPortal(
    <div
      className="reg-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reg-modal-heading"
      onClick={handleModalClose}
    >
      <div
        className="reg-modal-shell"
        onClick={(e) => e.stopPropagation()}
      >
        {/* TOP HEADER */}
        <header className="reg-modal-top">
          <div className="reg-modal-top-left">
            <div className="reg-brand-row">
              <span className="reg-brand-group">
                <img
                  src="/FiestronLogo.png"
                  alt="Fiestron logo"
                  className="reg-brand-logo"
                />

                <span className="reg-brand-name">'26</span>
              </span>

              <span className="reg-badge">REGISTRATION</span>
            </div>

            <h2 id="reg-modal-heading" className="reg-main-title">
              PICK YOUR <span>EVENT</span>
            </h2>

            <p className="reg-subtitle">
              Choose an event to open its registration form.
            </p>
          </div>

          <button
            type="button"
            onClick={handleModalClose}
            aria-label="Close registration modal"
            className="reg-close-btn"
          >
            <X size={18} />
          </button>
        </header>

        {/* SCROLLABLE EVENT CATEGORIES */}
        <div className="reg-modal-body">
          {eventCategories.map((category) => (
            <div key={category.category} className="reg-category-block">
              {/* CATEGORY HEADING */}
              <div className="reg-category-head">
                <span className="reg-category-label">
                  <i aria-hidden="true" />
                  {category.label}
                </span>

                <span className="reg-category-count">
                  {category.events.length}{" "}
                  {category.events.length === 1 ? "EVENT" : "EVENTS"}
                </span>
              </div>

              {/* EVENTS GRID */}
              <div className="reg-events-grid">
                {category.events.map((event) => {
                  const Icon = event.icon;

                  return (
                    <button
                      key={event.id}
                      type="button"
                      onClick={(e) => handleEventClick(e, event)}
                      className="reg-event-card w-full text-left"
                    >
                      <div className="reg-event-left">
                        {/* EVENT ICON */}
                        <span className="reg-event-icon" aria-hidden="true">
                          <Icon size={18} />
                        </span>

                        {/* EVENT NAME + FEE */}
                        <div className="reg-event-meta">
                          <strong>{event.name}</strong>

                          <span className="reg-event-fee">
                            {event.entryFee}
                          </span>
                        </div>
                      </div>

                      {/* ARROW */}
                      <span className="reg-event-arrow" aria-hidden="true">
                        <ArrowRight size={15} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM STATUS BAR */}
        <footer className="reg-modal-bottom">
          <span className="reg-bottom-brand">
            <img
              src="/FiestronLogo.png"
              alt=""
              aria-hidden="true"
              className="reg-bottom-logo"
            />

            <span>'26</span>
          </span>

          <span>K.C. COLLEGE, CHURCHGATE</span>
        </footer>
      </div>
    </div>,
    document.body
  );
}