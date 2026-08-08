import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import IntellectualProperty from "./components/IntellectualProperty";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const sections = [
  "home",
  "about",
  "skills",
  "experience",
  "education",
  "projects",
  "certifications",
  "ip",
  "contact",
];

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const observers = [];

    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (!element) {
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(sectionId);
          }
        },
        {
          rootMargin: "-35% 0px -45% 0px",
          threshold: 0.1,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  const navItems = useMemo(
    () => [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Experience", href: "#experience" },
      { label: "Education", href: "#education" },
      { label: "Projects", href: "#projects" },
      { label: "Certifications", href: "#certifications" },
      { label: "Contact", href: "#contact" },
    ],
    []
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-abyss text-ink">
      <div className="pointer-events-none absolute inset-0 bg-hero-gradient" />
      <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)] [background-position:-1px_-1px] [background-size:80px_80px] animate-gridPan" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[540px] bg-[radial-gradient(circle_at_20%_10%,rgba(6,182,212,0.22),transparent_0),radial-gradient(circle_at_80%_20%,rgba(139,92,246,0.2),transparent_28%)]" />
      <Navbar items={navItems} activeSection={activeSection} hidden={isModalOpen} />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects onModalChange={setIsModalOpen} />
        <Certifications />
        <IntellectualProperty />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
