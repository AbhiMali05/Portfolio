import { motion } from "framer-motion";
import { RiGraduationCapLine } from "react-icons/ri";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import { education } from "../data/experience";

function Education() {
  return (
    <section id="education" className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Education"
          title="Academic grounding that supports a hands-on engineering track."
          description="Clean, scan-friendly education cards designed to support recruiter review without competing with the experience and project sections."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <TiltCard className="h-full">
                <article className="glass-panel h-full p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-cyan [transform:translateZ(20px)]">
                      <RiGraduationCapLine size={20} />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-2xl font-semibold text-white [transform:translateZ(32px)]">
                    {item.degree}
                  </h3>
                  <p className="mt-3 text-base text-slate-300 [transform:translateZ(24px)]">{item.institution}</p>
                  <p className="mt-5 text-sm uppercase tracking-[0.22em] text-cyan [transform:translateZ(20px)]">
                    {item.metric}
                  </p>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
