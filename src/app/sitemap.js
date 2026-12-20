import { SITE_URL } from "../lib/site";
import { projects } from "../data/projects";
import { personalProjects } from "../data/personal-projects";

export default function sitemap() {
  const now = new Date();
  const pages = [...projects, ...personalProjects].map((p) => ({
    url: `${SITE_URL}/projects/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...pages,
  ];
}
