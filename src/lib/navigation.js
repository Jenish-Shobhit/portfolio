import { matchRoutes } from "react-router-dom";
import { PROJECTS } from "../data/portfolio.js";

export const CASE_STUDY_PATH = "/work/:id";

export function caseStudyAt(pathname) {
  const id = matchRoutes([{ path: CASE_STUDY_PATH }], pathname)?.[0].params.id;
  return PROJECTS.find((project) => project.id === id) ?? null;
}

export function homeSection(id) {
  return window.location.protocol === "file:" ? `/?section=${encodeURIComponent(id)}` : `/#${id}`;
}
