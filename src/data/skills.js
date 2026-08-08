import {
  RiBracesLine,
  RiCodeSSlashLine,
  RiDatabase2Line,
  RiRocketLine,
  RiShieldCheckLine,
  RiSparklingLine,
} from "react-icons/ri";

export const skillGroups = [
  {
    title: "Languages",
    icon: RiBracesLine,
    items: ["JavaScript", "PHP", "Python", "Dart", "SQL", "HTML", "CSS", "Java"],
  },
  {
    title: "Frameworks & Technologies",
    icon: RiCodeSSlashLine,
    items: ["ReactJS", "Flutter", "Laravel", "FastAPI", "React Native", "RESTful APIs"],
  },
  {
    title: "Databases",
    icon: RiDatabase2Line,
    items: ["MySQL", "Firebase", "MongoDB"],
  },
  {
    title: "Cloud & DevOps",
    icon: RiRocketLine,
    items: [
      "AWS",
      "EC2",
      "S3",
      "RDS",
      "IAM",
      "Docker",
      "Jenkins",
      "Linux",
      "aaPanel",
      "CI/CD Fundamentals",
      "Kubernetes Fundamentals",
      "Microservices Fundamentals",
    ],
  },
  {
    title: "Security & Tools",
    icon: RiShieldCheckLine,
    items: ["OAuth2.0", "JWT", "REST APIs", "Postman", "Git", "GitHub", "VS Code", "Android Studio", "Xcode"],
  },
  {
    title: "AI-Assisted Development",
    icon: RiSparklingLine,
    items: ["ChatGPT", "Claude.ai", "OpenAI Codex", "Google AI Studio"],
  },
];
