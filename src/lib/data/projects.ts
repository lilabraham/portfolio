// lib/data/projects.ts — FULL FILE
import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "cerita",
    title: "CERITA",
    description:
      "CERITA is a research tool for HIV/AIDS education among young people in Indonesia. I built it for Poltekkes Kemenkes Semarang with interactive quizzes, sitewide dark mode, and a custom neobrutalist design system.",
    status: "live",
    featured: true,
    weight: 1,
    liveUrl: "https://cerita-skripsi.vercel.app/",
    repoUrl: "https://github.com/lilabraham/cerita-skripsi",
    image: "/images/projects/cerita.webp",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Zod"],
  },
  {
    slug: "abhati-logistics",
    title: "Abhati Logistics",
    description:
      "For a test project assigned by my mentor at Abhati Group, I built a desktop dashboard in Flutter to manage shipments. I used shared design tokens for colors, spacing, and typography to keep the interface consistent.",
    status: "completed",
    featured: true,
    weight: 2,
    repoUrl: "https://github.com/lilabraham/abhati-logistics-desktop",
    image: "/images/projects/abhati-logistics.webp",
    techStack: ["Flutter", "Dart", "Desktop"],
  },
  {
    slug: "abhati-inventory",
    title: "Abhati Inventory",
    description:
      "I built this laptop inventory system as a test project assigned by my mentor at Abhati Group. I implemented role-based access control and an audit trail to track changes to laptop records.",
    status: "completed",
    featured: true,
    weight: 3,
    repoUrl: "https://github.com/lilabraham/abhati-inventory-system",
    image: "/images/projects/abhati-inventory.webp",
    techStack: ["CodeIgniter 4", "PHP", "MySQL", "Shield"],
  },
  {
    slug: "eternawed",
    title: "EternaWed",
    description:
      "EternaWed lets couples share interactive wedding invitations with smooth animations across devices.",
    status: "live",
    featured: false,
    weight: 4,
    liveUrl: "https://wedding-arin.netlify.app/",
    repoUrl: "https://github.com/lilabraham/eternawed-invitation-arin-",
    image: "/images/projects/eternawed.webp",
    techStack: ["Next.js", "Framer Motion", "Tailwind CSS"],
  },
  {
    slug: "si-umkm",
    title: "Si-UMKM",
    description:
      "Si-UMKM helps small and medium-sized businesses manage operational data. I built the server-rendered dashboard with strict typing throughout to help prevent runtime errors when processing complex records.",
    status: "live",
    featured: false,
    weight: 5,
    liveUrl: "https://si-umkm-app.vercel.app/",
    repoUrl: "https://github.com/lilabraham/si-umkm-app",
    image: "/images/projects/si-umkm.webp",
    imagePosition: "left center",
    techStack: ["Next.js", "TypeScript", "Firebase"],
  },
  {
    slug: "pharmafusion",
    title: "PharmaFusion",
    description:
      "I built PharmaFusion as the capstone project for my 900-hour AI Developer internship (MSIB Batch 7). The system uses AI to help manage pharmaceutical data. I also mapped workflows across teams and reported on project progress.",
    status: "repo-only",
    featured: false,
    weight: 8,
    repoUrl: "https://github.com/lilabraham/PharmaFusion",
    techStack: ["HTML", "CSS", "JavaScript", "Python"],
  },
  {
    slug: "purbalingga-idw",
    title: "Peta Kerawanan Kriminalitas Purbalingga",
    description:
      "I mapped crime risk in Purbalingga Regency for 2024 using inverse distance weighting (IDW). The study drew on 34 selected incidents across 28 villages. Readers can toggle layers for estimated risk, hotspots, and village boundaries. Tooltips show details for each village.",
    status: "live",
    featured: false,
    weight: 6,
    liveUrl: "https://purbalingga-idw-app-pjqb84nrmznrfu4eqepmta.streamlit.app/",
    repoUrl: "https://github.com/lilabraham/purbalingga-idw-app",
    image: "/images/projects/purbalingga-idw.webp",
    techStack: ["Python", "Streamlit", "IDW Interpolation"],
  },
  {
    slug: "travel-agent-php",
    title: "Travel Agent Booking System",
    description:
      "This web application lets users search schedules, book tickets, and generate financial reports. I built it in native PHP using object-oriented programming and a simplified model–view–controller (MVC) pattern.",
    status: "repo-only",
    featured: false,
    weight: 9,
    repoUrl: "https://github.com/lilabraham/travel-agent-php",
    techStack: ["PHP", "OOP", "MVC"],
  },
  {
    slug: "eduhealth",
    title: "EduHealth",
    description:
      "EduHealth is an HIV/AIDS education platform I developed for a client. It builds on an earlier concept with entirely new content and a redesigned interface.",
    status: "live",
    featured: false,
    weight: 7,
    liveUrl: "https://steady-kitten-78e9c6.netlify.app",
    repoUrl: "https://github.com/lilabraham/skripsi-eduhealth",
    image: "/images/projects/eduhealth.webp",
    techStack: ["HTML", "CSS", "JavaScript"],
  },
];

export const featuredProjects = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.weight - b.weight);

export const allProjects = [...projects].sort((a, b) => a.weight - b.weight);