import { matchPath } from "react-router-dom";
import { PROJECTS } from "../data/portfolio.js";

const SITE = "Jenish Shobhit";

export function pageTitle(pathname) {
  const id = matchPath("/work/:id", pathname)?.params.id;
  const project = PROJECTS.find((x) => x.id === id);
  return project ? `${project.name} — ${SITE}` : SITE;
}
