#!/usr/bin/env python3
"""Apply the reviewed prose fixes that remove em-dashes from user-facing copy.

Each entry is an exact source fragment and its replacement. A fragment that does
not match exactly once is an error, so the script cannot silently mangle copy.
Files are read and written as bytes with explicit UTF-8, so line endings and
encoding are preserved exactly.
"""

from __future__ import annotations

import sys
from pathlib import Path

FRONTEND_ROOT = Path(__file__).resolve().parent.parent

REPLACEMENTS: list[tuple[str, str, str]] = [
    # app/about/page.tsx
    (
        "app/about/page.tsx",
        "your commitments here</strong>—the paths you",
        "your commitments here</strong>: the paths you",
    ),
    (
        "app/about/page.tsx",
        "walk and ranks you earn—as much as it is about choosing",
        "walk and ranks you earn, as much as it is about choosing",
    ),
    (
        "app/about/page.tsx",
        "rewards, and—when live—a dedicated Sui wallet",
        "rewards, and, when live, a dedicated Sui wallet",
    ),
    (
        "app/about/page.tsx",
        'describe <em>how</em> you show up—',
        'describe <em>how</em> you show up:',
    ),
    # app/paths/[slug]/page.tsx
    (
        "app/paths/[slug]/page.tsx",
        "Named recognition for depth on this path — not ranks you buy.",
        "Named recognition for depth on this path, not ranks you buy.",
    ),
    # components/foundry-home-hero.tsx
    (
        "components/foundry-home-hero.tsx",
        "who you are here</strong>—the paths you",
        "who you are here</strong>: the paths you",
    ),
    (
        "components/foundry-home-hero.tsx",
        "walk and the recognition you earn—as it is about",
        "walk and the recognition you earn, as it is about",
    ),
    (
        "components/foundry-home-hero.tsx",
        "Seven pillars — seven paths",
        "Seven pillars, seven paths",
    ),
    (
        "components/foundry-home-hero.tsx",
        "sits in the center—everyone who lives in what",
        "sits in the center: everyone who lives in what",
    ),
    # components/home-dashboard-projects.tsx
    (
        "components/home-dashboard-projects.tsx",
        "Highlights under the pillars—where paths meet the work that still needs fuel.",
        "Highlights under the pillars, where paths meet the work that still needs fuel.",
    ),
    (
        "components/home-dashboard-projects.tsx",
        'tracking-wide text-zinc-500">Carousel</dt>',
        'tracking-wide text-zinc-500">Showing</dt>',
    ),
    # components/project-card.tsx
    (
        "components/project-card.tsx",
        "Phase 1 — illustrative until live wallet sync.",
        "Phase 1: illustrative until live wallet sync.",
    ),
    # components/project-hub.tsx
    (
        "components/project-hub.tsx",
        "Each project has its own lane—mission, milestones, and (soon) a dedicated Sui wallet",
        "Each project has its own lane: mission, milestones, and (soon) a dedicated Sui wallet",
    ),
    # components/site-footer.tsx
    (
        "components/site-footer.tsx",
        "Phase 1 hub — project visibility and mock funding bars.",
        "Phase 1 hub: project visibility and mock funding bars.",
    ),
    # lib/projects.ts
    (
        "lib/projects.ts",
        "Yes—general support is still verifiable funding",
        "Yes. General support is still verifiable funding",
    ),
    (
        "lib/projects.ts",
        "see momentum every week—not a one-off announcement.",
        "see momentum every week, not a one-off announcement.",
    ),
    (
        "lib/projects.ts",
        "with planned perks—wallet transparency comes in Phase 2",
        "with planned perks. Wallet transparency comes in Phase 2",
    ),
    (
        "lib/projects.ts",
        "with clear next steps—no pay-to-rank.",
        "with clear next steps, no pay-to-rank.",
    ),
    (
        "lib/projects.ts",
        "or other path—without conflating money with rank.",
        "or other path, without conflating money with rank.",
    ),
    # lib/contribution-paths.ts
    (
        "lib/contribution-paths.ts",
        "with clear intent—backing the craft while keeping",
        "with clear intent: backing the craft while keeping",
    ),
    (
        "lib/contribution-paths.ts",
        "Become essential—the Hearth is fuller because you keep showing up.",
        "Become essential. The Hearth is fuller because you keep showing up.",
    ),
    # lib/community-titles.ts
    (
        "lib/community-titles.ts",
        "others adopt — reviews, patterns, and mentorship",
        "others adopt: reviews, patterns, and mentorship",
    ),
    (
        "lib/community-titles.ts",
        "public milestones — not back-room deals.",
        "public milestones, not back-room deals.",
    ),
    (
        "lib/community-titles.ts",
        "Orators-path depth — not a single spotlight call.",
        "Orators-path depth, not a single spotlight call.",
    ),
]


def main() -> int:
    by_file: dict[Path, list[tuple[str, str]]] = {}
    for relative, old, new in REPLACEMENTS:
        by_file.setdefault(FRONTEND_ROOT / relative, []).append((old, new))

    failures = 0
    for path, edits in by_file.items():
        if not path.exists():
            print(f"FAIL  {path.relative_to(FRONTEND_ROOT)}: missing")
            failures += 1
            continue

        original = path.read_bytes()
        text = original.decode("utf-8")

        for old, new in edits:
            count = text.count(old)
            if count != 1:
                print(
                    f"FAIL  {path.relative_to(FRONTEND_ROOT)}: fragment matched {count} times: {old[:60]!r}"
                )
                failures += 1
                continue
            text = text.replace(old, new)

        updated = text.encode("utf-8")
        if updated != original:
            path.write_bytes(updated)
            print(f"OK    {path.relative_to(FRONTEND_ROOT)}: {len(edits)} replacement(s)")
        else:
            print(f"SKIP  {path.relative_to(FRONTEND_ROOT)}: no change")

    print(f"\n{len(REPLACEMENTS)} fragment(s) checked, {failures} failure(s)")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
