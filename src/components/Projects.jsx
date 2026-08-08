import { useEffect, useState } from "react";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { projects } from "../data/projects";

function Projects({ onModalChange = () => {} }) {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    onModalChange(Boolean(selectedProject));
    return () => onModalChange(false);
  }, [selectedProject, onModalChange]);

  useEffect(() => {
    if (!selectedProject) {
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Case studies that show architecture thinking, integration depth, and delivery discipline."
          description="This section stays focused on standout personal and product work rather than company delivery already covered in the experience section."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              onOpen={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

export default Projects;
