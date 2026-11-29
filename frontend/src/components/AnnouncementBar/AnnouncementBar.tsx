import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  ArrowUpRight,
  FileText,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import "./announcementBar.css";

interface AnnouncementAction {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  primary?: boolean;
  download?: boolean;
}

const AUTO_DISMISS_SECONDS = 7;


const SWIPE_DISTANCE = 90;
const SWIPE_VELOCITY = 500;

const ANNOUNCEMENT_CONFIG = {
  badge: "LIVE UPDATE",
  message: "Contingent Leader (CL) registrations for FIESTRON '26 are now open!",
  actions: [
    {
      id: "cl-registration",
      label: "CL REGISTRATION",
      href: "/cl-registration",
      icon: Users,
      primary: true,
    },
    {
      id: "brochure",
      label: "BROCHURE",
      href: "/FIESTRON-2026-BROCHURE.pdf",
      icon: FileText,
      download: true,
    },
  ] as AnnouncementAction[],
};

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) {
      setVisible(false);
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          // One direction only: in from the right, out to the right.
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
                {ANNOUNCEMENT_CONFIG.badge}
              </span>

              <p className="flash-message">{ANNOUNCEMENT_CONFIG.message}</p>

              <div className="flash-actions">
                {ANNOUNCEMENT_CONFIG.actions.map((action) => {
                  const Icon = action.icon;
                  const pillClass = `flash-pill ${
                    action.primary
                      ? "flash-pill-primary"
                      : "flash-pill-secondary"
                  }`;
                  const isInternalRoute =
                    action.href.startsWith("/") && !action.download;

                  if (isInternalRoute) {
                    return (
                      <Link
                        key={action.id}
                        to={action.href}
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
                      href={action.href}
                      target={action.download ? undefined : "_blank"}
                      rel={action.download ? undefined : "noopener noreferrer"}
                      download={action.download}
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
            onClick={() => setVisible(false)}
            aria-label="Dismiss announcement"
            className="flash-close-btn"
          >
            <X size={16} />
          </button>

          {/* Countdown bar: leaving is triggered when it finishes. */}
          <span
            className="flash-timer"
            style={{ animationDuration: `${AUTO_DISMISS_SECONDS}s` }}
            onAnimationEnd={() => setVisible(false)}
            aria-hidden="true"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}