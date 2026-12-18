import { CtaCard } from "@/components/cta-card";
import { OwnedTitleCard } from "@/components/title-card";
import { SiteShell } from "@/components/site-shell";
import { NOTICE_CODE_CLASS, NOTICE_TEXT_CLASS, MEASURE_READING } from "@/lib/design-tokens";
import { MOCK_USER } from "@/lib/mock-user";

export const metadata = {
  title: "My titles",
  description: "Titles and honorifics you have earned in the Foundry, shown here when your account is connected.",
};

export default function MyTitlesPage() {
  return (
    <SiteShell>
      <div className={`${MEASURE_READING} py-10`}>
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--foundry-accent-bright)]">Titles</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-ink-primary sm:text-3xl">
          My titles
        </h1>
        <p className="mt-4 text-lg text-ink-secondary">
          Earned names and badges tied to your profile or wallet. Nothing here is pay-to-rank; leads and peers grant
          honorifics according to each path&apos;s rules.
        </p>
        <p
          className={`mt-3 rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-xs ${NOTICE_TEXT_CLASS}`}
        >
          Preview: showing data for <strong className="font-medium">{MOCK_USER.handle}</strong> from{" "}
          <code className={NOTICE_CODE_CLASS}>lib/mock-user.ts</code> until auth is wired.
        </p>

        <ul className="mt-8 space-y-4" aria-label="Your recognition">
          {MOCK_USER.recognitionItems.map((item) => (
            <li key={item.id}>
              <OwnedTitleCard label={item.label} kind={item.kind ?? "title"} href={item.href} />
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm text-ink-muted">
          What each honorific means and how it&apos;s earned lives on the matching path, under its levels and its earned
          honorifics. Old links to <code className="text-ink-secondary">/titles/…</code> still open the right section on
          that path.
        </p>

        <div className="mt-10">
          <CtaCard
            eyebrow="Next"
            title="Walk a path"
            body="Seven ways to show up, each with its own recognition ladder. Recognition is earned, never purchased."
            href="/paths"
            actionLabel="See the seven paths"
          />
        </div>
      </div>
    </SiteShell>
  );
}
