import Link from "next/link";
import { SiteShell } from "@/components/site-shell";

export const metadata = {
  title: "How it works",
  description: "Community-powered funding with transparent per-project wallets and participation paths.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="font-[family-name:var(--font-display)] text-2xl text-ink-primary sm:text-3xl">How it works</h1>
        <p className="mt-4 text-lg text-ink-secondary">
          The Foundry is about <strong className="font-medium text-ink-primary">your commitments here</strong>: the paths you
          walk and ranks you earn, as much as it is about choosing which projects to fuel. Projects get their own lanes
          (mission, milestones, rewards, and, when live, a dedicated Sui wallet); the{" "}
          <Link href="/paths" className="text-[var(--foundry-accent-bright)] hover:underline">
            seven pillars
          </Link>{" "}
          frame how everyone shows up.
        </p>
        <ul className="mt-8 space-y-4 text-ink-secondary">
          <li>
            <strong className="text-ink-primary">Visibility first.</strong> Phase 1 is the project grid and detail pages so the
            community always sees what is shipping.
          </li>
          <li>
            <strong className="text-ink-primary">Contribution ≠ charity.</strong> Perks are project-specific; fulfillment
            starts manual and becomes automated as the stack matures.
          </li>
          <li>
            <strong className="text-ink-primary">Paths, not ranks.</strong>{" "}
            <Link href="/paths" className="text-[var(--foundry-accent-bright)] hover:underline">
              Contribution paths
            </Link>{" "}
            under <strong className="text-ink-primary">Seven Pillars of the Foundry</strong> describe <em>how</em> you show up:
            including <em>living in what we ship</em> (
            <Link href="/paths/hearth" className="text-[var(--foundry-accent-bright)] hover:underline">
              the Hearth
            </Link>
            ). Funding is one path (
            <Link href="/paths/vault" className="text-[var(--foundry-accent-bright)] hover:underline">
              the Vault
            </Link>
            ) alongside builders, hosts, advocates, and more.
          </li>
          <li>
            <strong className="text-ink-primary">Honorifics are earned.</strong> Each{" "}
            <Link href="/paths" className="text-[var(--foundry-accent-bright)] hover:underline">
              path
            </Link>{" "}
            explains its ladder and any named honorifics for that lane.{" "}
            <Link href="/titles" className="text-[var(--foundry-accent-bright)] hover:underline">
              My titles
            </Link>{" "}
            will list the ones tied to your account when sign-in ships; they are not pay-to-rank by default.
          </li>
        </ul>
        <p className="mt-10 text-sm text-ink-muted">
          Onboarding guides and weekly rhythm will expand here and on{" "}
          <Link href="/updates" className="text-[var(--foundry-accent-bright)] hover:underline">
            Updates
          </Link>
          .
        </p>
      </div>
    </SiteShell>
  );
}
