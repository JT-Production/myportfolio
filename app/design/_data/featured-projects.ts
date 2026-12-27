import { getProjectById } from "../../../constants/projects";
import type { Project } from "../../../types";

type DesignProjectConfig = {
  id: string;
  fallbackId?: string;
  displayName?: string;
  previewUrl?: string;
  category: string;
  highlights: string[];
  featured?: boolean;
  isVisible: boolean;
};

export type DesignProject = {
  project: Project;
  displayName: string;
  previewUrl?: string;
  category: string;
  highlights: string[];
  featured: boolean;
};

export type MobileDesignProject = {
  name: string;
  category: string;
  projectId?: string;
  coverImage: string;
  coverAlt: string;
  previewUrl: string;
};

const designProjectConfig: DesignProjectConfig[] = [
  {
    id: "3",
    category: "Creative Agency Website",
    highlights: [
      "Creative direction",
      "Website design",
      "Typography and layout",
      "Responsive experiences",
      "Interaction design",
    ],
    featured: true,
    isVisible: true,
  },
  {
    id: "13",
    category: "Corporate & Real Estate Website",
    highlights: [
      "Information architecture",
      "Corporate website design",
      "Responsive layouts",
      "Audience-specific journeys",
      "Developer handoff",
    ],
    isVisible: true,
  },
  {
    id: "cpmAoWoAKnmQ1kaqOsbx",
    fallbackId: "12",
    category: "Education & Creative Learning",
    highlights: [
      "Brand identity",
      "Creative direction",
      "Course discovery",
      "Learning experiences",
      "Visual consistency",
    ],
    isVisible: true,
  },
  {
    id: "10",
    category: "Digital Marketplace",
    highlights: [
      "User journeys",
      "Marketplace design",
      "Creator and buyer dashboards",
      "Information architecture",
    ],
    isVisible: true,
  },
  {
    id: "21",
    displayName: "LAPO Enterprise Internet Banking",
    category: "Enterprise Fintech",
    highlights: [
      "Complex user journeys",
      "Dashboard design",
      "Role-based interfaces",
      "Design systems",
      "Developer collaboration",
    ],
    isVisible: true,
  },
];

export const mobileDesignProjects: MobileDesignProject[] = [
  {
    name: "Girl Pocket",
    category: "Mobile Finance",
    projectId: "16",
    coverImage: "/assets/project-mobile.png",
    coverAlt: "Girl Pocket mobile app cover",
    previewUrl: "", // Paste the Girl Pocket live preview URL here.
  },
  {
    name: "Seeker Pay",
    category: "Mobile Payments",
    coverImage: "/assets/project-saas.png",
    coverAlt: "Seeker Pay mobile app cover",
    previewUrl: "", // Paste the Seeker Pay live preview URL here.
  },
  {
    name: "Africaribmart",
    category: "Mobile Marketplace",
    projectId: "1",
    coverImage:
      "https://res.cloudinary.com/dmvwjmy23/image/upload/v1782173601/Portfolio/iphone-14-pro-max-concrete-background_nohq39.png",
    coverAlt: "Africaribmart mobile marketplace cover",
    previewUrl: "", // Paste the Africaribmart live preview URL here.
  },
  {
    name: "LAPO Mobile App UI",
    category: "Mobile Banking",
    projectId: "9",
    coverImage: "/assets/project-mobile.png",
    coverAlt: "LAPO mobile banking app cover",
    previewUrl: "", // Paste the LAPO Mobile App UI live preview URL here.
  },
];

export function getDesignProjects(
  sourceProjects: Project[] = [],
): DesignProject[] {
  return designProjectConfig.flatMap((config) => {
    if (!config.isVisible) return [];

    const project =
      sourceProjects.find((item) => item.id === config.id) ??
      getProjectById(config.fallbackId ?? config.id);
    if (!project) return [];

    return [
      {
        project,
        displayName: config.displayName ?? project.title,
        previewUrl: config.previewUrl ?? project.previewUrl,
        category: config.category,
        highlights: config.highlights,
        featured: config.featured ?? false,
      },
    ];
  });
}
