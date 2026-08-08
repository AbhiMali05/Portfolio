import { motion } from "framer-motion";
import { RiAwardLine } from "react-icons/ri";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import { certifications } from "../data/experience";

function Certifications() {
  return (
    <section id="certifications" className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Certifications"
          title="Signal boosters that reinforce learning velocity and technical curiosity."
          description="Modern certificate cards designed to feel premium while staying clean, credible, and easy to scan."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {certifications.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <TiltCard className="h-full">
                <article className="glass-panel h-full overflow-hidden p-6">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan via-blue to-violet" />
                  <div className="relative flex items-start justify-between gap-4 [transform:translateZ(24px)]">
                    <div className="rounded-2xl border border-cyan/20 bg-cyan/10 p-3 text-cyan">
                      <RiAwardLine size={20} />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                      {item.year}
                    </span>
                  </div>
                  <h3 className="relative mt-8 font-display text-2xl font-semibold text-white [transform:translateZ(34px)]">
                    {item.title}
                  </h3>
                  <p className="relative mt-3 text-base text-slate-300 [transform:translateZ(24px)]">{item.issuer}</p>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
