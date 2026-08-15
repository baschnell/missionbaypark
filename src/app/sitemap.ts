import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const routes = [
  "/",
  "/about",
  "/engage",
  "/progress",
  "/press",
  "/donate",
  "/recurring",
  "/leadership",
  "/advocacy",
  "/privacy",
  "/pr-launch",
  "/report-ab2525",
  "/report-budget-trajectory",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-08-15");
  return routes.map((path) => ({
    url: `${SITE.url}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency: path === "/" || path === "/progress" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/donate" ? 0.9 : 0.7,
  }));
}
