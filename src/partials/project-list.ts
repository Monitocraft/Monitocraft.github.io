import { departments, projects } from "../data/projects.ts";
import type { Project } from "../types/project.ts";

function projectItem(project: Project): string {
  const department = departments.find((item) => item.id === project.category)!;
  const drawer = department.drawers.find((item) => item.id === project.drawer)!;
  const keywords = [...project.technologies, department.label, drawer.label];
  const tags = project.technologies.map((tech) => `<li>${tech}</li>`).join("");
  const repository = project.repositoryUrl
    ? `<a class="project-card__repo" href="${project.repositoryUrl}" target="_blank" rel="noopener noreferrer"
         aria-label="View repository of ${project.name}">VIEW REPOSITORY &nearr;</a>`
    : "";

  return `
    <li class="project-card" id="${project.id}"
        data-name="${project.name.toLowerCase()}"
        data-description="${project.description.toLowerCase()}"
        data-language="${keywords.join(" ").toLowerCase()}">
      <p class="label-tech">${project.ref} &middot; ${drawer.label}</p>
      <h3>${project.name}</h3>
      <p class="project-card__description">${project.description}</p>
      <ul class="project-card__tags">${tags}</ul>
      ${repository}
    </li>`;
}

export const projectList = projects.map(projectItem).join("");