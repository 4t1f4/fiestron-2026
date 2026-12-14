import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  ArrowUpRight,
  CalendarClock,
  FileText,
  X,
  type LucideIcon,
} from "lucide-react";
import "./announcementBar.css";

interface AnnouncementAction {
  id: string;
  label: string;
  href?: string;
  onClick?: () => void;
  icon: LucideIcon;
  primary?: boolean;
  download?: boolean;
}

interface AnnouncementBarProps {
  onOpenRegister?: () => void;
  eventsSectionId?: string;
  eventsRoute?: string;
}

// Seconds before the bar leaves on its own (5 to 8 works well).
const AUTO_DISMISS_SECONDS = 7;

// How far / how fast a rightward swipe must be to dismiss.
const SWIPE_DISTANCE = 90;
const SWIPE_VELOCITY = 500;

// sessionStorage keys. Session storage survives navigation and refreshes
// inside the same tab, and is cleared when the tab or browser is closed.
const SEEN_KEY = "fiestron-announcement-seen";
const FROM_INTRO_KEY = "fiestron-came-from-intro";

function readFlag(key: string) {
  try {
    return sessionStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

function writeFlag(key: string) {
  try {
    sessionStorage.setItem(key, "1");
  } catch {
    // Ignore
  }
}

function shouldShowAnnouncement() {
  return readFlag(FROM_INTRO_KEY) && !readFlag(SEEN_KEY);
}

export default function AnnouncementBar({
  onOpenRegister,
  eventsSectionId = "events",
  eventsRoute = "/home#events",
}: AnnouncementBarProps) {
  const [visible, setVisible] = useState(shouldShowAnnouncement);

  const dismiss = () => {
    writeFlag(SEEN_KEY);
    try {
      sessionStorage.removeItem(FROM_INTRO_KEY);
    } catch {
      // Ignore
    }
    setVisible(false);
  };

  const handleEventsSectionClick = () => {
    dismiss();
    const target = document.getElementById(eventsSectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    onOpenRegister?.();
    window.dispatchEvent(new CustomEvent("fiestron:open-registration"));
  };

  const announcementConfig: {
    badge: string;
    message: string;
    actions: AnnouncementAction[];
  } = {
    badge: "ONLINE REG CLOSED · ON-SPOT OPEN",
    message:
      "Online registration is closed and on-spot registration is open — please come on time to the venue for FIESTRON '26 on 15 December 2026 and 16 December 2026!",
    actions: [
      {
        id: "events-section",
        label: "EVENTS SECTION",
        href: eventsRoute,
        icon: CalendarClock,
        primary: true,
        onClick: handleEventsSectionClick,
      },
      {
        id: "brochure",
        label: "BROCHURE",
        href: "/FIESTRON-2026-BROCHURE.pdf",
        icon: FileText,
        download: true,
      },
    ],
  };

  useEffect(() => {
    return () => {
      if (visible) {
        writeFlag(SEEN_KEY);
        try {
          sessionStorage.removeItem(FROM_INTRO_KEY);
        } catch {
          // Ignore
        }
      }
    };
  }, [visible]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) {
      dismiss();
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ x: "110%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "110%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={{ left: 0, right: 0.7 }}
          onDragEnd={handleDragEnd}
          role="region"
          aria-label="Festival announcements"
          className="flash-announcement"
        >
          <div className="flash-announcement-body">
            <div className="flash-announcement-content">
              <span className="flash-badge">
                <span className="flash-pulse-dot" />
                {announcementConfig.badge}
              </span>

              <p className="flash-message">{announcementConfig.message}</p>

              <div className="flash-actions">
                {announcementConfig.actions.map((action) => {
                  const Icon = action.icon;
                  const pillClass = `flash-pill ${
                    action.primary
                      ? "flash-pill-primary"
                      : "flash-pill-secondary"
                  }`;

                  if (action.onClick && !action.href) {
                    return (
                      <button
                        key={action.id}
                        type="button"
                        onClick={action.onClick}
                        className={pillClass}
                      >
                        <Icon size={14} />
                        <span>{action.label}</span>
                        <ArrowUpRight size={14} />
                      </button>
                    );
                  }

                  const href = action.href ?? "#";
                  const isInternalRoute =
                    href.startsWith("/") && !action.download;

                  if (isInternalRoute) {
                    return (
                      <Link
                        key={action.id}
                        to={href}
                        onClick={action.onClick}
                        className={pillClass}
                      >
                        <Icon size={14} />
                        <span>{action.label}</span>
                        <ArrowUpRight size={14} />
                      </Link>
                    );
                  }

                  return (
                    <a
                      key={action.id}
                      href={href}
                      target={action.download ? undefined : "_blank"}
                      rel={action.download ? undefined : "noopener noreferrer"}
                      download={action.download}
                      onClick={action.onClick}
                      className={pillClass}
                    >
                      <Icon size={14} />
                      <span>{action.label}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  );
                })}
              </div>
            </div>

            <p className="flash-hint" aria-hidden="true">
              SWIPE RIGHT TO DISMISS
              <span className="flash-hint-arrow">→</span>
            </p>
          </div>

          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss announcement"
            className="flash-close-btn"
          >
            <X size={16} />
          </button>

          <span
            className="flash-timer"
            style={{ animationDuration: `${AUTO_DISMISS_SECONDS}s` }}
            onAnimationEnd={dismiss}
            aria-hidden="true"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}