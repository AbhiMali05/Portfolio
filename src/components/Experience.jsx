import { motion } from "framer-motion";
import { RiBriefcaseLine } from "react-icons/ri";
import SectionHeading from "./SectionHeading";
import { experience } from "../data/experience";

function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Work Experience"
          title="End-to-end ownership across architecture, integrations, and release."
          description="A recruiter-friendly snapshot of the kind of production delivery work Abhishek is already doing in a live software environment."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.55 }}
          className="relative mt-12"
        >
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-cyan via-blue to-transparent md:block" />
          <article className="glass-panel relative overflow-hidden p-6 sm:p-8 md:ml-14">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan via-blue to-violet" />
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex gap-4">
                <div className="hidden h-12 w-12 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan md:flex">
                  <RiBriefcaseLine size={20} />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">{experience.date}</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-white">{experience.role}</h3>
                  <p className="mt-2 text-base text-slate-300">{experience.company}</p>
                </div>
              </div>

              <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-200">
                Current position
              </div>
            </div>

            <div className="mt-8 grid gap-4">
              {experience.points.map((point) => (
                <div key={point} className="flex gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan" />
                  <p className="text-sm leading-7 text-slate-300 sm:text-base">{point}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {experience.tech.map((item) => (
                <span key={item} className="gradient-chip">
                  {item}
                </span>
              ))}
            </div>
          </article>
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;
