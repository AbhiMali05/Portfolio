import { motion } from "framer-motion";
import { RiShieldStarLine } from "react-icons/ri";
import SectionHeading from "./SectionHeading";

function IntellectualProperty() {
  return (
    <section id="ip" className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Intellectual Property"
          title="A product idea developed deeply enough to earn formal protection."
          description="Presented as a premium center-stage credential because it supports both technical capability and original problem-solving."
          centered
        />

        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.24 }}
          transition={{ duration: 0.55 }}
          className="glass-panel relative mx-auto mt-12 max-w-4xl overflow-hidden p-8 text-center sm:p-12"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(6,182,212,0.16),transparent_35%),radial-gradient(circle_at_bottom,rgba(139,92,246,0.14),transparent_32%)]" />

          <div className="relative">
            <div className="mx-auto inline-flex rounded-3xl border border-cyan/20 bg-cyan/10 p-5 text-cyan shadow-glow">
              <RiShieldStarLine size={30} />
            </div>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.3em] text-cyan">Registered Copyright Product</p>
            <h3 className="mt-5 font-display text-4xl font-bold text-white sm:text-5xl">MedMinder</h3>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Personalized Dosage Guidance through Audio with Multi-Language Support and Automated Reminders.
            </p>
            <p className="mt-8 text-sm uppercase tracking-[0.24em] text-slate-400">
              Copyright registered under the Copyright Act, 1957, Government of India.
            </p>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

export default IntellectualProperty;
