import { motion } from "framer-motion";
import {
  RiAndroidFill,
  RiBracesLine,
  RiCloudLine,
  RiCodeSSlashLine,
  RiDatabase2Line,
  RiDatabaseLine,
  RiFlutterFill,
  RiGithubFill,
  RiGitRepositoryLine,
  RiGoogleFill,
  RiHtml5Fill,
  RiJavaFill,
  RiJavascriptFill,
  RiPaintBrushLine,
  RiPhpFill,
  RiPlayCircleLine,
  RiReactjsFill,
  RiRobot2Line,
  RiSafe2Line,
  RiShieldKeyholeLine,
  RiSparklingLine,
  RiTerminalBoxLine,
} from "react-icons/ri";
import { SiApachespark, SiDart, SiFirebase, SiJenkins, SiJsonwebtokens, SiKubernetes, SiLinux, SiMongodb, SiMysql, SiPostman, SiPython } from "react-icons/si";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import { skillGroups } from "../data/skills";

const skillIcons = {
  JavaScript: RiJavascriptFill,
  PHP: RiPhpFill,
  Python: SiPython,
  Dart: SiDart,
  SQL: RiDatabase2Line,
  HTML: RiHtml5Fill,
  CSS: RiPaintBrushLine,
  Java: RiJavaFill,
  ReactJS: RiReactjsFill,
  Flutter: RiFlutterFill,
  Laravel: RiCodeSSlashLine,
  FastAPI: RiBracesLine,
  "React Native": RiReactjsFill,
  "RESTful APIs": RiCodeSSlashLine,
  MySQL: SiMysql,
  Firebase: SiFirebase,
  MongoDB: SiMongodb,
  AWS: RiCloudLine,
  EC2: RiCloudLine,
  S3: RiDatabaseLine,
  RDS: RiDatabaseLine,
  IAM: RiShieldKeyholeLine,
  Docker: RiCodeSSlashLine,
  Jenkins: SiJenkins,
  Linux: SiLinux,
  aaPanel: RiTerminalBoxLine,
  "CI/CD Fundamentals": RiGitRepositoryLine,
  "Kubernetes Fundamentals": SiKubernetes,
  "Microservices Fundamentals": SiApachespark,
  "OAuth2.0": RiSafe2Line,
  JWT: SiJsonwebtokens,
  "REST APIs": RiCodeSSlashLine,
  Postman: SiPostman,
  Git: RiGitRepositoryLine,
  GitHub: RiGithubFill,
  "VS Code": RiCodeSSlashLine,
  "Android Studio": RiAndroidFill,
  Xcode: RiTerminalBoxLine,
  ChatGPT: RiRobot2Line,
  "Claude.ai": RiSparklingLine,
  "OpenAI Codex": RiRobot2Line,
  "Google AI Studio": RiGoogleFill,
};

function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Skills & Tools"
          title="A practical stack built for shipping across web, mobile, and backend systems."
          description="The toolkit is organized around production delivery instead of vanity metrics, with strong coverage across app development, APIs, infrastructure, and AI-assisted workflows."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <TiltCard className="h-full">
                  <article className="glass-panel h-full p-6">
                    <div className="flex items-center gap-4 [transform:translateZ(24px)]">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-cyan">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-semibold text-white">{group.title}</h3>
                        <p className="mt-1 text-sm text-slate-400">{group.items.length} tools</p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3 [transform:translateZ(36px)]">
                      {group.items.map((item) => {
                        const Icon = skillIcons[item] || RiPlayCircleLine;

                        return (
                          <span
                            key={item}
                            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-100"
                          >
                            <span className="text-cyan">
                              <Icon size={14} />
                            </span>
                            {item}
                          </span>
                        );
                      })}
                    </div>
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

export default Skills;
