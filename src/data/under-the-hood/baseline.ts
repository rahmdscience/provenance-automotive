import { fourStrokeCycle } from "./articles/four-stroke-cycle";
import { torqueVsPower } from "./articles/torque-vs-power";
import { turboVsSupercharger } from "./articles/turbo-vs-supercharger";
import { drivetrainLayouts } from "./articles/drivetrain-layouts";
import { downforceAerodynamics } from "./articles/downforce-aerodynamics";
import { rotaryWankel } from "./articles/rotary-wankel";
import { homologationGroupA } from "./articles/homologation-group-a";
import { whatIsJdm } from "./articles/what-is-jdm";
import { chassisStructures } from "./articles/chassis-structures";
import { discBrakes } from "./articles/disc-brakes";
import type { KnowledgeArticle } from "./types";

export function byKnowledgeOrder(a: KnowledgeArticle, b: KnowledgeArticle): number {
  return a.order - b.order || a.id.localeCompare(b.id);
}

/**
 * The ten knowledge files authored as typed TypeScript data. They remain the
 * baseline of the archive; the CMS layers edits, new drafts and scheduled
 * releases on top of this list at request time.
 */
export const baselineKnowledgeArticles: KnowledgeArticle[] = [
  fourStrokeCycle,
  torqueVsPower,
  turboVsSupercharger,
  drivetrainLayouts,
  downforceAerodynamics,
  rotaryWankel,
  homologationGroupA,
  whatIsJdm,
  chassisStructures,
  discBrakes,
];

export const publishedBaselineArticles: KnowledgeArticle[] = baselineKnowledgeArticles
  .filter((article) => article.status === "published")
  .sort(byKnowledgeOrder);
