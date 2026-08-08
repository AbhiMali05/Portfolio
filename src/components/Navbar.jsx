import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RiCloseLine, RiDownloadLine, RiGithubFill, RiLinkedinBoxFill, RiMenu3Line } from "react-icons/ri";

function Navbar({ items, activeSection, hidden = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (hidden) {
    return null;
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div
        className={`section-shell rounded-full border transition-all duration-300 ${
          scrolled ? "border-white/10 bg-slate-950/60 shadow-glow backdrop-blur-2xl" : "border-transparent bg-transparent"
        }`}
      >
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="#home" className="focus-ring font-display text-lg font-bold tracking-[0.18em] text-white">
            ABHI.
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {items.map((item) => {
              const isActive = activeSection === item.href.slice(1);

              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="focus-ring relative py-2 text-sm font-medium text-slate-300 transition hover:text-white"
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="active-nav"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-gradient-to-r from-cyan via-blue to-violet"
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="/Abhishek_Mali_Resume.pdf"
              download
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-2 text-sm font-medium text-cyan transition hover:border-cyan/50 hover:bg-cyan/15"
            >
              <RiDownloadLine />
              Resume
            </a>
            <a
              href="https://github.com/AbhiMali05"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="focus-ring rounded-full border border-white/10 p-2 text-slate-300 transition hover:border-cyan/40 hover:text-white"
            >
              <RiGithubFill size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/abhishek-mali05/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="focus-ring rounded-full border border-white/10 p-2 text-slate-300 transition hover:border-cyan/40 hover:text-white"
            >
              <RiLinkedinBoxFill size={18} />
            </a>
          </div>

          <button
            type="button"
            className="focus-ring inline-flex rounded-full border border-white/10 p-2 text-slate-100 lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? <RiCloseLine size={20} /> : <RiMenu3Line size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="section-shell glass-panel mt-3 overflow-hidden px-5 py-5 lg:hidden"
          >
            <nav className="flex flex-col gap-2">
              {items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="focus-ring rounded-2xl px-4 py-3 text-sm text-slate-200 transition hover:bg-white/5"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
