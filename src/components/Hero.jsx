import { motion } from "framer-motion";
import { RiArrowRightUpLine, RiGithubFill, RiLinkedinBoxFill, RiMailLine } from "react-icons/ri";

const heroIdentity = [
  "Full Stack Developer",
  "Software Engineer",
  "Cloud Enthusiast",
  "API Architect",
];

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 sm:pt-36">
      <div className="section-shell flex min-h-screen items-center py-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-4xl"
        >
          <span className="section-kicker">Hello, I&apos;m</span>
          <h1 className="max-w-4xl font-display text-5xl font-bold leading-[0.94] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Abhishek Bharat Mali
          </h1>
          <p className="mt-6 text-xl font-medium text-cyan sm:text-2xl">Full Stack Software Developer</p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mt-8 flex max-w-4xl flex-wrap items-center gap-x-3 gap-y-2 text-[15px] text-slate-300 sm:text-lg"
          >
            {heroIdentity.map((item, index) => (
              <div key={item} className="inline-flex items-center gap-3">
                <span className="font-medium text-slate-300">{item}</span>
                {index < heroIdentity.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan/80 to-violet/80 shadow-[0_0_12px_rgba(139,92,246,0.22)]"
                  >
                  </span>
                ) : null}
              </div>
            ))}
          </motion.div>

          <p className="mt-10 max-w-4xl text-base leading-8 text-slate-300 sm:text-lg">
            I design and build production-ready web, mobile, and backend systems from client requirements and
            system architecture to REST APIs, deployment, and app-store releases.
          </p>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <div className="relative inline-flex">
              <div className="pointer-events-none absolute -inset-1 rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.22),transparent_65%)] blur-xl" />
              <a
                href="#projects"
                className="focus-ring relative inline-flex min-w-[180px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan via-blue to-violet px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(59,130,246,0.22)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(139,92,246,0.26)]"
              >
                View Projects
                <RiArrowRightUpLine />
              </a>
            </div>
            <div className="relative inline-flex">
              <div className="pointer-events-none absolute -inset-1 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.12),transparent_68%)] blur-xl" />
              <a
                href="/Abhishek_Mali_Resume.pdf"
                download
                className="focus-ring relative inline-flex min-w-[210px] items-center justify-center gap-2 rounded-full border border-white/30 bg-white/[0.02] px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/[0.05]"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <a
              href="https://github.com/AbhiMali05"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="focus-ring rounded-full border border-white/10 p-3 text-slate-200 transition hover:border-cyan/40 hover:text-white"
            >
              <RiGithubFill size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/abhishek-mali05/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="focus-ring rounded-full border border-white/10 p-3 text-slate-200 transition hover:border-cyan/40 hover:text-white"
            >
              <RiLinkedinBoxFill size={18} />
            </a>
            <a
              href="mailto:maliabhi000@gmail.com"
              aria-label="Email"
              className="focus-ring rounded-full border border-white/10 p-3 text-slate-200 transition hover:border-cyan/40 hover:text-white"
            >
              <RiMailLine size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
