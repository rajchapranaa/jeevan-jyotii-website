import { useEffect } from "react";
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
import Privacy from "./components/Privacy.jsx";

const SITE_URL = "https://www.jeevanjyotii.in";
const ROUTE_META = {
  "/": {
    title: "Nasha Mukti Kendra in Meerut | Jeevan Jyotii Foundation",
    description:
      "Confidential Nasha Mukti Kendra in Meerut. Jeevan Jyotii Foundation offers drug & alcohol rehabilitation, detox & counselling. 24x7 helpline: +91 81929 29209.",
    canonical: `${SITE_URL}/`,
  },
  "/privacy": {
    title: "Privacy Policy | Jeevan Jyotii Foundation, Meerut",
    description:
      "Read the confidentiality and privacy policy of Jeevan Jyotii Foundation Nasha Mukti Kendra in Meerut, Uttar Pradesh.",
    canonical: `${SITE_URL}/privacy`,
  },
};

function RouteSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = ROUTE_META[pathname] || ROUTE_META["/"];
    document.title = meta.title;

    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('link[rel="canonical"]', "href", meta.canonical);
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('meta[property="og:url"]', "content", meta.canonical);
    setMeta('meta[name="twitter:title"]', "content", meta.title);
    setMeta('meta[name="twitter:description"]', "content", meta.description);
  }, [pathname]);
  return null;
}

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
      <RouteSeo />
      <ScrollToHash />
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
