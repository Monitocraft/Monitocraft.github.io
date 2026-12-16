import type { Department, Project } from "../types/project.ts";

export const departments: Department[] = [
  {
    id: "software-development",
    label: "Software Development",
    drawers: [
      { id: "desktop-applications", label: "Desktop Applications" },
      { id: "software-tools", label: "Software Tools" },
    ],
  },
  {
    id: "web-development",
    label: "Web Development",
    drawers: [
      { id: "web-applications", label: "Web Applications" },
      { id: "websites", label: "Websites" },
      { id: "backend-systems", label: "Backend Systems" },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "chameleon-notes",
    ref: "MC-01",
    name: "ChameleonNotes",
    category: "software-development",
    drawer: "desktop-applications",
    description:
      "Local desktop notes application built with Java and JavaFX, featuring a set of Windows command-line tools for managing and organizing notes directly on the system.",
    technologies: ["Java", "JavaFX"],
    repositoryUrl: "https://github.com/Monitocraft/ChameleonNotes1.0",
  },
  {
    id: "polartrack",
    ref: "MC-02",
    name: "PolarTrack",
    category: "software-development",
    drawer: "desktop-applications",
    description:
      "Java-based project developed with Maven, focusing on software project tracking and management, with a packaged application ready for distribution.",
    technologies: ["Java", "Maven"],
    repositoryUrl: "https://github.com/Monitocraft/PolarTracker",
  },
  {
    id: "ocelot-toolbox",
    ref: "MC-03",
    name: "Ocelot Toolbox",
    category: "software-development",
    drawer: "software-tools",
    description:
      "Android app built with Flutter and Dart: a module of downloadable general-purpose tools, with account creation and cloud storage backed by a Symfony API.",
    technologies: ["Dart", "Flutter"],
    repositoryUrl: "https://github.com/Monitocraft/ocelot_toolbox",
  },
  {
    id: "recetify",
    ref: "MC-04",
    name: "Recetify",
    category: "web-development",
    drawer: "web-applications",
    description:
      "Recipe website built with Yii2 and MySQL, where content is created and consumed by users, with a complete navigation and administration cycle.",
    technologies: ["PHP", "Yii2", "MySQL"],
    repositoryUrl: "https://github.com/Monitocraft/recetify",
  },
  {
    id: "scalability-heuristics",
    ref: "MC-05",
    name: "Web App Scalability Heuristics",
    category: "web-development",
    drawer: "websites",
    description:
      "Website showcasing the results of an original research article for a university course, displayed dynamically. Built with plain PHP, HTML, CSS and JavaScript, no framework.",
    technologies: ["PHP", "HTML", "CSS", "JavaScript"],
    repositoryUrl: "https://github.com/GZ-GROUP/web-app-scalability-heuristics",
  },
  {
    id: "api-ocelot-toolbox",
    ref: "MC-06",
    name: "API Ocelot Toolbox",
    category: "web-development",
    drawer: "backend-systems",
    description:
      "API and MySQL database connection for Ocelot Toolbox, also containing the JavaScript modules for each tool.",
    technologies: ["PHP", "Symfony", "MySQL", "JavaScript"],
    repositoryUrl: "https://github.com/GZ-GROUP/api_ocelot_toolbox",
  },
];