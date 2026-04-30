import { Smartphone, Globe, Bot, Rocket } from "lucide-react";
import type { Project, Service, Role, StackItem } from "@/types";

export const siteConfig = {
  name: "Momin",
  monogram: "M",
  author: "Khuwaja Muhammad Momin",
  title: "Flutter Developer · Mobile & Full-Stack Engineer",
  expertise: "FLUTTER EXPERT",
  rate: "$20/HR · REMOTE WORLDWIDE",
  tagline:
    "1.5+ years shipping production mobile and web apps across EdTech, AI, and language technology — 3 apps live on Play Store and App Store.",
  mission:
    "Helping startups and teams turn ideas into shipped mobile and AI products. From solo MVPs to LMS platforms serving hundreds of students — real users, real uptime, real store reviews.",
  description:
    "Flutter developer shipping production mobile and web apps across EdTech, AI, and language technology. 3 apps live, 500+ users, open to remote.",
  url: "https://muhammadmomin.dev",
  avatar: "/avatar.jpg",
  email: "muhammadmomin0310@gmail.com",
  phone: "+92 310 1172763",
  whatsapp: "923101172763",
  location: "Peshawar, Pakistan",
  openToWork: true,

  links: {
    github: "https://github.com/muhammadmomin76",
    linkedin: "https://linkedin.com/in/momin0310",
  },

  stack: [
    { name: "Flutter", featured: true },
    { name: "Dart" },
    { name: "React" },
    { name: "Next.js" },
    { name: "Node.js" },
    { name: "NestJS" },
    { name: "TypeScript" },
    { name: "Firebase" },
    { name: "Supabase" },
    { name: "PostgreSQL" },
  ] satisfies StackItem[],

  services: [
    {
      number: "01",
      title: "Mobile Apps",
      description:
        "Cross-platform Flutter apps for iOS, Android, and Web — from architecture to Play Store and App Store release.",
      icon: Smartphone,
    },
    {
      number: "02",
      title: "Full-Stack Web",
      description:
        "Production web apps with React, Next.js, Node.js, and NestJS, backed by PostgreSQL or Supabase.",
      icon: Globe,
    },
    {
      number: "03",
      title: "AI Integration",
      description:
        "LLM-powered features, chatbots, and automation — ChatGPT API, Redis queues, real-time pipelines.",
      icon: Bot,
    },
    {
      number: "04",
      title: "End-to-End Delivery",
      description:
        "Requirements, build, QA, and store release managed solo or with remote teams across time zones.",
      icon: Rocket,
    },
  ] satisfies Service[],

  projects: [
    {
      slug: "verto",
      title: "Verto",
      company: "CDGAI",
      year: "2026",
      description:
        "Flutter app for recognizing and translating the Khuwar language using community-contributed datasets. 200+ downloads in the first month.",
      tags: ["Flutter", "AI"],
    },
    {
      slug: "cecos-bot",
      title: "CECOS WhatsApp AI Bot",
      company: "CDGAI",
      year: "2025",
      description:
        "Admissions chatbot handling 1,000+ daily queries in English, Roman Urdu, and Roman Pashto. 99%+ uptime on Railway.",
      tags: ["Node.js", "AI", "Redis"],
    },
    {
      slug: "sam-lms",
      title: "SAM Education LMS",
      company: "SAM Education",
      year: "2024",
      description:
        "Flutter Web and Mobile LMS across Admin, Teacher, and Student panels. 500+ active students, 4.5★ on Play Store and App Store.",
      tags: ["Flutter", "Firebase"],
    },
    {
      slug: "absolve",
      title: "Absolve",
      company: "SAM Education",
      year: "2024",
      description:
        "AI-powered calorie tracker with ChatGPT food detection and diet chatbot. Released on both Play Store and App Store.",
      tags: ["Flutter", "AI"],
    },
  ] satisfies Project[],

  experience: [
    {
      company: "CDGAI · CECOS University",
      role: "Software Developer",
      period: "2026 – Present",
      location: "Peshawar",
    },
    {
      company: "CECOS University · QEC",
      role: "Assistant Director · Data Analyst",
      period: "2025 – 2026",
      location: "Peshawar",
    },
    {
      company: "SAM Education",
      role: "Flutter Developer · Remote",
      period: "2024 – 2025",
      location: "Dubai, UAE",
    },
    {
      company: "Nebula X",
      role: "Technical Business Development · Remote",
      period: "2022 – 2024",
      location: "United Kingdom",
    },
  ] satisfies Role[],

  stats: [
    { label: "Apps on stores", value: "3" },
    { label: "Active users", value: "500+" },
    { label: "Daily bot queries", value: "1K+" },
  ],
};

export type SiteConfig = typeof siteConfig;
