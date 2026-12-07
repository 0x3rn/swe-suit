import { describe, expect, it } from "vitest";
import { resolveModuleIconSpec } from "@/components/curriculum/module-icon";
import {
  getAllTracks,
  getLabById,
  getModuleBySlug,
  getSuiteStats,
  getTrackBySlug,
  labManifests,
  searchCatalog,
} from "@/lib/content";

describe("Software Engineering Suite Content Index & Labs", () => {
  it("indexes all 15 curriculum tracks including newly scaffolded Tracks 11-14", () => {
    const tracks = getAllTracks();
    const stats = getSuiteStats();
    expect(tracks.length).toBe(15);
    expect(stats.totalTracks).toBe(15);
    expect(stats.populatedTracks).toBeGreaterThanOrEqual(4);
    expect(stats.totalModules).toBeGreaterThanOrEqual(220);
    expect(stats.totalLessons).toBeGreaterThanOrEqual(570);
    expect(stats.totalInterviewQuestions).toBeGreaterThanOrEqual(12000);

    const dbTrack = getTrackBySlug("03-databases-and-data");
    expect(dbTrack?.status).toBe("ready");
    expect(dbTrack?.moduleCount).toBe(17);
    expect(dbTrack?.populatedModuleCount).toBe(17);
    expect(dbTrack?.lessonCount).toBeGreaterThanOrEqual(138);
    expect(dbTrack?.qaCount).toBe(3400);

    expect(getTrackBySlug("11-mobile-app-development")?.moduleCount).toBe(16);
    expect(getTrackBySlug("12-cybersecurity")?.moduleCount).toBe(16);
    expect(getTrackBySlug("13-data-analytics-and-machine-learning")?.moduleCount).toBe(10);
    expect(getTrackBySlug("14-systems-desktop-and-cross-platform")?.moduleCount).toBe(9);
  });

  it("resolves populated modules and lessons cleanly", () => {
    const found = getModuleBySlug("02-backend", "16-ruby-on-rails");
    expect(found).toBeDefined();
    expect(found?.mod.status).toBe("ready");
    expect(found?.mod.lessonCount).toBe(12);
    expect(found?.mod.qaCount).toBe(200);

    for (const [slug, minLessons] of [
      ["03-javascript", 24],
      ["04-typescript", 12],
      ["05-react", 12],
      ["06-next-js", 12],
      ["07-tailwind-css", 9],
    ] as const) {
      const fe = getModuleBySlug("01-frontend", slug);
      expect(fe).toBeDefined();
      expect(fe?.mod.lessonCount).toBeGreaterThanOrEqual(minLessons);
      expect(fe?.mod.qaCount).toBe(200);
      expect(fe?.mod.hasArcade).toBe(true);
    }
  });

  it("ships valid Tier A and Tier B runnable lab manifests", () => {
    expect(labManifests.length).toBeGreaterThanOrEqual(10);
    const jsLab = getLabById("js-async-rate-limiter");
    expect(jsLab?.tier).toBe("A");
    expect(jsLab?.runtime).toBe("javascript");
    expect(jsLab?.testCode).toBeTruthy();

    const pyLab = getLabById("python-data-pipeline");
    expect(pyLab?.tier).toBe("A");
    expect(pyLab?.runtime).toBe("python");

    const sqlLab = getLabById("sql-ledger-queries");
    expect(sqlLab?.tier).toBe("A");
    expect(sqlLab?.runtime).toBe("sql");

    const dockerLab = getLabById("node-http-basics");
    expect(dockerLab?.tier).toBe("B");
    expect(dockerLab?.image).toBe("lab-node");

    const sandpackLab = getLabById("react-sandpack-task-ledger");
    expect(sandpackLab?.tier).toBe("A");
    expect(sandpackLab?.runtime).toBe("react-sandpack");

    const wcLab = getLabById("webcontainer-node-api-project");
    expect(wcLab?.tier).toBe("A");
    expect(wcLab?.runtime).toBe("webcontainer");
  });

  it("executes Tier A JavaScript lab starter solutions cleanly against their own graders", () => {
    const jsLabs = labManifests.filter((l) => l.tier === "A" && l.runtime === "javascript");
    expect(jsLabs.length).toBeGreaterThanOrEqual(3);
    for (const lab of jsLabs) {
      const code = Object.values(lab.files)[0];
      const runner = new Function("console", `${code}\n${lab.testCode || "return [];"}`);
      const checks = runner({ log: () => {}, warn: () => {}, error: () => {} }) as Array<{
        name: string;
        passed: boolean;
      }>;
      expect(checks.length).toBeGreaterThan(0);
      expect(checks.every((c) => c.passed)).toBe(true);
    }
  });

  it("searches across tracks, modules, lessons, and labs", () => {
    const railsHits = searchCatalog("Rails");
    expect(railsHits.some((r) => r.href.includes("16-ruby-on-rails"))).toBe(true);
    const sqlHits = searchCatalog("SQL");
    expect(sqlHits.some((r) => r.kind === "lab")).toBe(true);
    expect(searchCatalog("   ")).toEqual([]);
  });

  it("assigns dedicated tech or topic icons to every populated module", () => {
    const tracks = getAllTracks().filter((t) => t.status === "ready");
    const populatedModules = tracks.flatMap((t) => t.modules);
    expect(populatedModules.length).toBe(63);
    for (const mod of populatedModules) {
      const spec = resolveModuleIconSpec(mod.slug, mod.title);
      expect(spec).not.toEqual({ kind: "topic", key: "compass" });
    }
    expect(resolveModuleIconSpec("01-html")).toEqual({ kind: "brand", key: "html" });
    expect(resolveModuleIconSpec("02-css")).toEqual({ kind: "brand", key: "css" });
    expect(resolveModuleIconSpec("03-javascript")).toEqual({ kind: "brand", key: "javascript" });
    expect(resolveModuleIconSpec("03-command-line-and-shell")).toEqual({ kind: "topic", key: "terminal" });
    expect(resolveModuleIconSpec("04-package-managers-and-dependency-management")).toEqual({ kind: "topic", key: "package" });
    expect(resolveModuleIconSpec("06-git-and-github")).toEqual({ kind: "topic", key: "git" });
  });
});
