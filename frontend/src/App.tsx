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
import CodeParadox from "./pages/EventDetails/CodeParadox";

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

        <Route
          path="/events/code-paradox"
          element={
            <>
              <CodeParadox />
            </>
          }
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