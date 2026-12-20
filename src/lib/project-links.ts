// Client-safe helpers for displaying projects (lib/projects.ts uses node:fs, so components import from here).
import type { Link } from "../data/projects";
import type { Project } from "./projects";

/**
 * Repo (public GitHub projects only), demo (GitHub homepage) and the extra links, in display order.
 * The same URL is listed once: a written link (e.g. "live") replaces a "demo" homepage that points to the same page.
 */
export function projectLinks(p: Project): Link[] {
  const all = [
    ...(p.github && !p.private ? [{ label: "repo", url: p.github.url }] : []),
    ...(demoUrl(p) ? [{ label: "demo", url: demoUrl(p)! }] : []),
    ...p.links,
  ];
  const seen = new Set<string>();
  return all.filter((l) => {
    const key = normalizeUrl(l.url);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** The repo's GitHub homepage, unless a written link already points to the same page. */
export function demoUrl(p: Project): string | undefined {
  const home = p.github?.homepage;
  if (!home) return undefined;
  return p.links.some((l) => normalizeUrl(l.url) === normalizeUrl(home)) ? undefined : home;
}

/** Compares URLs loosely: no trailing slash, case-insensitive host. */
function normalizeUrl(url: string): string {
  try {
    const u = new URL(url);
    return `${u.protocol}//${u.host.toLowerCase()}${u.pathname.replace(/\/+$/, "")}${u.search}${u.hash}`;
  } catch {
    return url;
  }
}
