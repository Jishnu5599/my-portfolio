import { siteUrl } from "./site";

export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  description: string;
  technologies: string[];
};

export type Project = {
  title: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

type SiteConfig = {
  name: string;
  initials: string;
  role: string;
  shortRole: string;
  description: string;
  linkedinUrl: string;
  githubUrl: string;
  resumeHref?: string;
};

type ContactDetails = {
  email?: string;
  linkedinUrl: string;
  githubUrl: string;
};

export const siteConfig: SiteConfig = {
  name: "Jishnu Vallabhaneni",
  initials: "JV",
  role: "Senior Full Stack / Backend Software Engineer",
  shortRole: "Senior Software Engineer",
  description:
    "Senior software engineer designing secure, scalable backend platforms, distributed systems, cloud infrastructure, and AI-enabled applications.",
  linkedinUrl: "https://www.linkedin.com/in/jishnu-vallabhaneni-431513180",
  githubUrl: "https://github.com/Jishnu5599",
  resumeHref: new URL("resume/Jishnu.V.Resume.docx", `${siteUrl}/`).toString(),
};

export const contact: ContactDetails = {
  linkedinUrl: siteConfig.linkedinUrl,
  githubUrl: siteConfig.githubUrl,
};

export const engineeringFocus = [
  {
    number: "01",
    title: "Backend platforms",
    description:
      "Java and Spring Boot services with well-defined REST APIs, security-minded design, and maintainable boundaries.",
    technologies: ["Java", "Spring Boot", "REST APIs"],
  },
  {
    number: "02",
    title: "Distributed systems",
    description:
      "Event-driven workflows and scalable architecture for complex enterprise workloads and reliable data movement.",
    technologies: ["Kafka", "Microservices", "Apache Spark"],
  },
  {
    number: "03",
    title: "Cloud delivery",
    description:
      "Cloud-native application delivery across AWS, containers, infrastructure automation, and CI/CD practices.",
    technologies: ["AWS", "Kubernetes", "Terraform"],
  },
  {
    number: "04",
    title: "Intelligent applications",
    description:
      "AI-enabled services that connect document intelligence, content analysis, and practical product experiences.",
    technologies: ["AWS AI Services", "React", "TypeScript"],
  },
] as const;

export const experiences: Experience[] = [
  {
    company: "Fannie Mae",
    role: "Senior Software Engineer",
    period: "Oct 2024 – Present",
    location: "Reston, VA",
    description:
      "Designing and operating secure, scalable Java and Spring Boot microservices supporting mission-critical enterprise platforms. Integrated AWS AI services to enable intelligent document processing and content analysis workflows.",
    technologies: ["Java", "Spring Boot", "AWS AI Services"],
  },
  {
    company: "Austin Independent School District",
    role: "Senior Software Engineer",
    period: "Sep 2023 – Sep 2024",
    location: "Austin, TX",
    description:
      "Led modernization of legacy systems into cloud-native microservices using Spring Boot, Kafka, and Angular, deployed through containerized CI/CD pipelines on AWS.",
    technologies: ["Spring Boot", "Kafka", "Angular", "AWS"],
  },
  {
    company: "Cummins Inc.",
    role: "Senior Software Developer",
    period: "Apr 2021 – Aug 2023",
    location: "Columbus, IN",
    description:
      "Built greenfield enterprise applications using React and Spring Boot, architecting RESTful APIs and event-driven systems with Kafka and AWS.",
    technologies: ["React", "Spring Boot", "Kafka", "AWS"],
  },
  {
    company: "Governors State University",
    role: "Software Developer",
    period: "2019 – 2021",
    description:
      "Built academic and research-focused web applications while developing a strong foundation in full-stack development, SDLC practices, and backend system design.",
    technologies: ["Full Stack", "SDLC", "Backend Design"],
  },
  {
    company: "Deloitte",
    role: "Software Engineer",
    period: "2018 – 2019",
    description:
      "Developed and maintained enterprise backend services and web applications using Java, Spring, REST APIs, and relational databases within large-scale consulting engagements.",
    technologies: ["Java", "Spring", "REST APIs", "Relational Databases"],
  },
];

export const projects: Project[] = [
  {
    title: "AI-Enabled Document Processing Platform",
    category: "Backend · AI · Event-Driven",
    description:
      "A representative microservices platform that uses AWS AI APIs for NLP, document extraction, and image analysis, with secure REST endpoints and encrypted data pipelines.",
    highlights: [
      "Document extraction and image analysis workflows",
      "Secure REST endpoint design",
      "Encrypted data pipeline considerations",
    ],
    technologies: ["Spring Boot", "AWS AI Services", "REST APIs", "Event-Driven"],
  },
  {
    title: "Enterprise Web Platform",
    category: "Full Stack · Cloud-Native",
    description:
      "A representative web platform pairing React and Angular SPAs with Spring Boot microservices, Kafka messaging, and cloud-native CI/CD delivery.",
    highlights: [
      "React and Angular application surfaces",
      "Kafka-backed service communication",
      "Performance, maintainability, and secure API design",
    ],
    technologies: ["React", "Angular", "Spring Boot", "Kafka", "AWS"],
  },
];

export const education = [
  {
    degree: "Master of Science in Computer Engineering",
    institution: "Governors State University",
  },
  {
    degree: "Bachelor’s in Computer Science",
    institution: "Jawaharlal Nehru Technological University",
  },
] as const;

export const certifications = [
  "AWS Certified Solutions Architect – Professional",
  "Azure Solutions Architect Expert",
  "Certified Kubernetes Administrator (CKA)",
  "Oracle Certified Professional: Java SE 17 Developer",
  "Microsoft Azure AI Engineer Associate",
] as const;

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend & APIs",
    skills: [
      "Java (8+)",
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Hibernate",
      "Microservices",
      "RESTful APIs",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "AWS",
      "Azure",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Jenkins",
      "GitHub Actions",
    ],
  },
  {
    title: "Distributed Data & AI",
    skills: [
      "Kafka",
      "Apache Spark",
      "PostgreSQL",
      "Redshift",
      "MongoDB",
      "AWS AI Services",
      "Azure AI Services",
    ],
  },
  {
    title: "Frontend & Full Stack",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Angular",
      "Redux",
      "HTML5 & CSS3",
    ],
  },
  {
    title: "Quality & Operations",
    skills: [
      "JUnit",
      "Mockito",
      "Cypress",
      "Selenium",
      "CI/CD",
      "Observability",
      "Performance Optimization",
      "Production Support",
    ],
  },
];
