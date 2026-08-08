import { RiArrowRightUpLine, RiMailLine } from "react-icons/ri";

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 py-12">
      <div className="section-shell">
        <div className="glass-panel flex flex-col gap-8 px-6 py-8 text-center sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:text-left">
          <div>
            <p className="font-display text-2xl font-semibold text-white">Abhishek Mali</p>
            <p className="mt-2 text-sm text-slate-400">Full Stack Software Developer</p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
              Building production-ready web, mobile, and backend systems with a strong focus on practical delivery.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 lg:items-end">
            <a
              href="https://www.linkedin.com/in/abhishek-mali05/"
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 text-base font-medium text-slate-100 transition hover:text-cyan"
            >
              LinkedIn
              <RiArrowRightUpLine size={16} />
            </a>
            <a
              href="https://github.com/AbhiMali05"
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 text-base font-medium text-slate-100 transition hover:text-cyan"
            >
              GitHub
              <RiArrowRightUpLine size={16} />
            </a>
            <a
              href="mailto:maliabhi000@gmail.com"
              className="focus-ring inline-flex items-center gap-2 text-base font-medium text-slate-100 transition hover:text-cyan"
            >
              Email
              <RiMailLine size={16} />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-center text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Built with ReactJS</p>
          <p>© 2026 Abhishek Mali. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
