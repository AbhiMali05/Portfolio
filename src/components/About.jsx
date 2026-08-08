import { motion } from "framer-motion";
import { RiBriefcaseLine, RiCompass3Line, RiMapPin2Line, RiSparklingLine } from "react-icons/ri";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

const stats = [
  { label: "Experience", value: "1+ Year", icon: RiBriefcaseLine },
  { label: "Current Role", value: "Software Developer", icon: RiCompass3Line },
  { label: "Location", value: "Mumbai, Maharashtra, India", icon: RiMapPin2Line },
  { label: "Focus", value: "Web • Mobile • Backend • Cloud", icon: RiSparklingLine },
];

function About() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About Me"
          title="Production-minded engineering with strong product follow-through."
          description="Full Stack Developer with 1+ year of experience owning projects end-to-end from client requirements and architecture through deployment. Led a 5-developer team building production web and mobile applications with secure authentication and cloud-based deployment on AWS and Firebase."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <TiltCard className="h-full">
                  <article className="glass-panel h-full p-6">
                    <div className="flex items-center justify-between">
                      <div className="rounded-2xl border border-cyan/20 bg-cyan/10 p-3 text-cyan [transform:translateZ(24px)]">
                        <Icon size={20} />
                      </div>
                      <span className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400">0{index + 1}</span>
                    </div>
                    <p className="mt-8 text-sm uppercase tracking-[0.22em] text-slate-400 [transform:translateZ(18px)]">
                      {item.label}
                    </p>
                    <p className="mt-3 font-display text-2xl font-semibold text-white [transform:translateZ(32px)]">
                      {item.value}
                    </p>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
