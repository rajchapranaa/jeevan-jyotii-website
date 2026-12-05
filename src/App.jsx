import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import StatsBanner from "./components/StatsBanner.jsx";
import About from "./components/About.jsx";
import Programs from "./components/Programs.jsx";
import Process from "./components/Process.jsx";
import Facilities from "./components/Facilities.jsx";
import WhyChoose from "./components/WhyChoose.jsx";
import Testimonials from "./components/Testimonials.jsx";
import FAQ from "./components/FAQ.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import FloatingContact from "./components/FloatingContact.jsx";

const Privacy = lazy(() => import("./components/Privacy.jsx"));

function ScrollToHash() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [hash, pathname]);
  return null;
}

function Home() {
  return (
    <>
      <Hero />
      <StatsBanner />
      <About />
      <Programs />
      <Process />
      <Facilities />
      <WhyChoose />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <ScrollToHash />
      <Navbar />
      <main id="main">
        <Suspense
          fallback={
            <div className="container" style={{ padding: "8rem 0" }}>
              Loading…
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
