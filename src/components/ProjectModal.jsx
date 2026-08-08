import { AnimatePresence, motion } from "framer-motion";
import { RiAppleFill, RiCloseLine, RiExternalLinkLine, RiGooglePlayFill } from "react-icons/ri";

function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="glass-panel max-h-[88vh] w-full max-w-4xl overflow-y-auto p-6 sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">{project.year}</p>
                <h3 id="project-modal-title" className="mt-3 font-display text-3xl font-bold text-white">
                  {project.title}
                </h3>
                {project.subtitle ? <p className="mt-2 text-slate-400">{project.subtitle}</p> : null}
              </div>
              <button
                type="button"
                aria-label="Close project details"
                onClick={onClose}
                className="focus-ring rounded-full border border-white/10 p-3 text-slate-200"
              >
                <RiCloseLine size={18} />
              </button>
            </div>

            <p className="mt-6 text-base leading-8 text-slate-300">{project.description}</p>

            {project.liveUrl || project.playStoreUrl || project.appStoreUrl || project.liveLabel ? (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-100"
                  >
                    <RiExternalLinkLine />
                    Live Demo
                  </a>
                ) : null}
                {project.playStoreUrl ? (
                  <a
                    href={project.playStoreUrl}
                    className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-100"
                  >
                    <RiGooglePlayFill />
                    Play Store
                  </a>
                ) : null}
                {project.appStoreUrl ? (
                  <a
                    href={project.appStoreUrl}
                    className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-100"
                  >
                    <RiAppleFill />
                    App Store
                  </a>
                ) : null}
                {project.liveLabel ? (
                  <span className="inline-flex items-center rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-sm font-medium text-amber-100">
                    {project.liveLabel}
                  </span>
                ) : null}
              </div>
            ) : null}

            <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6">
                <p className="font-display text-xl font-semibold text-white">Key capabilities</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {project.highlights?.map((item) => (
                    <span key={item} className="gradient-chip">
                      {item}
                    </span>
                  ))}
                </div>

                {project.architecture && !project.hideArchitecture ? (
                  <div className="mt-8">
                    <p className="font-display text-xl font-semibold text-white">Simplified architecture</p>
                    <div className="mt-4 rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
                      <div className="flex flex-col items-center gap-3">
                        {project.architecture.map((layer, index) => (
                          <div key={layer} className="flex w-full flex-col items-center gap-3">
                            <div className="w-full max-w-xs rounded-2xl border border-cyan/20 bg-cyan/10 px-4 py-3 text-center font-medium text-white">
                              {layer}
                            </div>
                            {index < project.architecture.length - 1 ? <span className="text-cyan">|</span> : null}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="space-y-6">
                <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
                  <p className="font-display text-xl font-semibold text-white">Technology stack</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {project.tags.map((tag) => (
                      <span key={tag} className="gradient-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {project.stackExtras && !project.hideDeploymentNotes ? (
                  <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
                    <p className="font-display text-xl font-semibold text-white">Deployment notes</p>
                    <div className="mt-4 grid gap-3">
                      {project.stackExtras.map((item) => (
                        <div key={item} className="rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-3 text-sm text-slate-300">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {project.workflow ? (
                  <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
                    <p className="font-display text-xl font-semibold text-white">Workflow</p>
                    <p className="mt-4 text-sm leading-7 text-slate-300">{project.workflow}</p>
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default ProjectModal;
