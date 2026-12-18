import { PROJECTS } from "./projects";

export type FundingLaneResolution =
  | { type: "project"; projectSlug: string }
  | { type: "general_support" }
  | { type: "unknown" };

/**
 * Resolve a recipient wallet label into a funding lane.
 *
 * - If it matches a project wallet label, it's project-tied funding.
 * - If it matches the general support wallet label, it's general support (Vault credit, not project-tied).
 */
export function resolveFundingLaneFromWalletLabel(walletLabel: string): FundingLaneResolution {
  const label = (walletLabel || "").trim();
  if (!label) return { type: "unknown" };

  if (label === "wallet_general_support.sui") return { type: "general_support" };

  const p = PROJECTS.find((x) => x.walletLabel === label && x.slug !== "general-support");
  if (p) return { type: "project", projectSlug: p.slug };

  return { type: "unknown" };
}

