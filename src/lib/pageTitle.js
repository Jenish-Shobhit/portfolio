import { caseStudyAt } from "./navigation.js";

const SITE = "Jenish Shobhit";

export function pageTitle(pathname) {
  const project = caseStudyAt(pathname);
  return project ? `${project.name} — ${SITE}` : SITE;
}
