import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

// Intro
import Intro from "./components/Intro/Intro.tsx";

// Global components
import AnnouncementBar from "./components/AnnouncementBar/AnnouncementBar.tsx";
import CustomCursor from "./components/CustomCursor/CustomCursor.tsx";
import Navbar from "./components/Navbar/Navbar.tsx";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop.tsx";
import Footer from "./components/Footer/Footer.tsx";
import Chatbot from "./components/Chatbot/Chatbot.tsx";

// Backgrounds
import NebulaBackground from "./components/Backgrounds/NebulaBackground.tsx";

// Home sections
import Hero from "./sections/Hero/Hero.tsx";
import About from "./sections/About/About.tsx";
import Events from "./sections/Events/Events.tsx";
import Timeline from "./sections/Timeline/Timeline.tsx";
import Sponsors from "./sections/Sponsors/Sponsors.tsx";
import Faq from "./sections/Faq/Faq.tsx";

// Pages
import Council from "./pages/Council/Council.tsx";
import Message from "./pages/Message/Message.tsx";
import CLRegistration from "./pages/CLRegistration/CLRegistration.tsx";

// Event Details
import AIOrHuman from "./pages/EventDetails/AIOrHuman.tsx";
import Bgmi from "./pages/EventDetails/Bgmi.tsx";
import BoxCricket from "./pages/EventDetails/BoxCricket.tsx";
import Carrom from "./pages/EventDetails/Carrom.tsx";
import Chess from "./pages/EventDetails/Chess.tsx";
import DesignDisaster from "./pages/EventDetails/DesignDisaster.tsx";
import EscapeTheLogicTimeline from "./pages/EventDetails/EscapeTheLogicTimeline.tsx";
import FiestronsGotLatent from "./pages/EventDetails/FiestronsGotLatent.tsx";
import Fifa from "./pages/EventDetails/Fifa.tsx";
import LensVerse from "./pages/EventDetails/LensVerse.tsx";
import MemoryReboot from "./pages/EventDetails/MemoryReboot.tsx";
import PromptHeist from "./pages/EventDetails/PromptHeist.tsx";
import RealCricket from "./pages/EventDetails/RealCricket.tsx";
import RealityExe from "./pages/EventDetails/RealityExe.tsx";
import RewindTheScene from "./pages/EventDetails/RewindTheScene.tsx";
import TableTennis from "./pages/EventDetails/TableTennis.tsx";
import TechVerse from "./pages/EventDetails/TechVerse.tsx";
import TimeLoopHackathon from "./pages/EventDetails/TimeLoopHackathon.tsx";

function Home() {
  return (
    <main>
      <Hero />
      <About />

      {/* shared Nebula background */}
      <div className="nebula-wrapper">
        <NebulaBackground />

        <div className="nebula-content">
          <Events />
          <Timeline />
          <Sponsors />
          <Faq />
        </div>
      </div>
    </main>
  );
}

// Marks when the user enters through the intro tunnel (/) so the announcement
// triggers once upon reaching /home, and never again until re-entering /.
function IntroEntryTracker() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/") {
      try {
        sessionStorage.setItem("fiestron-came-from-intro", "1");
        sessionStorage.removeItem("fiestron-announcement-seen");
      } catch {
        // Ignore storage errors in private mode
      }
    }
  }, [location.pathname]);

  return null;
}

// Keep the chatbot away from the intro tunnel and standalone message page.
function GlobalChatbot() {
  const location = useLocation();

  if (
    location.pathname === "/" ||
    location.pathname === "/message"
  ) {
    return null;
  }

  return <Chatbot />;
}

export default function App() {
  return (
    <BrowserRouter>
      <IntroEntryTracker />
      <ScrollToTop />
      <CustomCursor />
      <GlobalChatbot />

      <Routes>
        {/* Intro tunnel */}
        <Route
          path="/"
          element={<Intro />}
        />

        {/* Main website */}
        <Route
          path="/home"
          element={
            <>
              <AnnouncementBar />
              <Navbar />
              <Home />
              <Footer />
            </>
          }
        />

        {/* Council page */}
        <Route
          path="/council"
          element={
            <>
              <Navbar />
              <Council />
              <Footer />
            </>
          }
        />

        {/* Standalone contact page */}
        <Route
          path="/message"
          element={<Message />}
        />

        {/* Event Details */}
        <Route
          path="/events/ai-or-human"
          element={<AIOrHuman />}
        />
        <Route
          path="/events/bgmi"
          element={<Bgmi />}
        />
        <Route
          path="/events/box-cricket"
          element={<BoxCricket />}
        />
        <Route
          path="/events/carrom"
          element={<Carrom />}
        />
        <Route
          path="/events/chess"
          element={<Chess />}
        />
        <Route
          path="/events/design-disaster"
          element={<DesignDisaster />}
        />
        <Route
          path="/events/escape-the-logic-timeline"
          element={<EscapeTheLogicTimeline />}
        />
        <Route
          path="/events/fiestrons-got-latent"
          element={<FiestronsGotLatent />}
        />
        <Route
          path="/events/fifa"
          element={<Fifa />}
        />
        <Route
          path="/events/lensverse"
          element={<LensVerse />}
        />
        <Route
          path="/events/memory-reboot"
          element={<MemoryReboot />}
        />
        <Route
          path="/events/prompt-heist"
          element={<PromptHeist />}
        />
        <Route
          path="/events/real-cricket"
          element={<RealCricket />}
        />
        <Route
          path="/events/reality-exe"
          element={<RealityExe />}
        />
        <Route
          path="/events/rewind-the-scene"
          element={<RewindTheScene />}
        />
        <Route
          path="/events/table-tennis"
          element={<TableTennis />}
        />
        <Route
          path="/events/techverse"
          element={<TechVerse />}
        />
        <Route
          path="/events/time-loop-hackathon"
          element={<TimeLoopHackathon />}
        />

        {/* CL Registration */}
        <Route
          path="/cl-registration"
          element={
            <>
              <CLRegistration />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}