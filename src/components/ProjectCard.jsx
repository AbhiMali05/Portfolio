import { motion } from "framer-motion";
import { RiArrowRightUpLine, RiSparklingLine } from "react-icons/ri";
import TiltCard from "./TiltCard";

function ProjectCard({ project, onOpen, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
    >
      <TiltCard className="h-full">
        <article className="glass-panel group relative flex h-full flex-col overflow-hidden p-6 sm:p-7">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(6,182,212,0.12),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(139,92,246,0.12),transparent_28%)] opacity-0 transition duration-300 group-hover:opacity-100" />

          <div className="relative flex items-start justify-between gap-4 [transform:translateZ(28px)]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">{project.year}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">{project.title}</h3>
              {project.subtitle ? <p className="mt-2 text-sm text-slate-400">{project.subtitle}</p> : null}
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-cyan">
              <RiSparklingLine size={18} />
            </div>
          </div>

          <div className="relative mt-6 rounded-[26px] border border-white/10 bg-slate-950/70 p-5 [transform:translateZ(18px)]">
            <div className="absolute inset-0 rounded-[26px] bg-[linear-gradient(135deg,rgba(6,182,212,0.12),rgba(59,130,246,0.06),rgba(139,92,246,0.12))]" />
            <div className="relative">
              <div className="grid grid-cols-3 gap-3 text-center text-xs uppercase tracking-[0.2em] text-slate-400">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-4">Scope</div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-4">APIs</div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-4">Delivery</div>
              </div>
            </div>
          </div>

          <p className="relative mt-6 text-sm leading-7 text-slate-300 [transform:translateZ(24px)]">{project.description}</p>

          <div className="relative mt-6 flex flex-wrap gap-2 [transform:translateZ(26px)]">
            {project.tags.slice(0, 6).map((tag) => (
              <span key={tag} className="gradient-chip">
                {tag}
              </span>
            ))}
          </div>

          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row [transform:translateZ(34px)]">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan via-blue to-violet px-5 py-3 text-sm font-semibold text-white"
            >
              View Details
              <RiArrowRightUpLine />
            </button>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-slate-100"
              >
                Live Demo
              </a>
            ) : null}
          </div>
        </article>
      </TiltCard>
    </motion.div>
  );
}

export default ProjectCard;
