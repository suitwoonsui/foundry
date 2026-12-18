#!/usr/bin/env python3
"""Mechanical token migration for the Foundry frontend.

Phase 1 of the rebuild collapses the free-hand color and type utilities onto the
token layer in `app/globals.css` and `lib/design-tokens.ts`. This script applies
the rules that are unambiguous, so the changes are one auditable table rather
than a series of hand edits.

Every rule below is a global, context-free substitution. Anything that needs
judgment (which semantic role a color plays, which ramp step a heading sits at)
is done by hand in the same change, not here.

Usage:
    python scripts/apply_token_migration.py --dry-run
    python scripts/apply_token_migration.py

Files are read and written as bytes with explicit UTF-8, so smart quotes and
other non-ASCII punctuation survive the round trip.
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

FRONTEND_ROOT = Path(__file__).resolve().parent.parent

# Files the migration is allowed to touch.
TARGETS = [
    "app/about/page.tsx",
    "app/paths/page.tsx",
    "app/paths/[slug]/page.tsx",
    "app/titles/page.tsx",
    "app/updates/page.tsx",
    "app/p/[slug]/page.tsx",
    "components/community-home-strip.tsx",
    "components/faq-accordion.tsx",
    "components/foundry-home-hero.tsx",
    "components/home-dashboard-projects.tsx",
    "components/home-project-carousel.tsx",
    "components/home-recognition-strip.tsx",
    "components/honorific-section.tsx",
    "components/path-card.tsx",
    "components/pillars-path-grid.tsx",
    "components/project-card.tsx",
    "components/project-hub.tsx",
    "components/reward-icons.tsx",
    "components/site-footer.tsx",
    "components/site-header.tsx",
    "components/site-shell.tsx",
    "lib/design-tokens.ts",
]

# (name, pattern, replacement, required)
# `required` means the rule must change at least one place, so a rule that
# silently stops matching is treated as a failure rather than a no-op.
RULES: list[tuple[str, str, str, bool]] = [
    # Card gradient first, before the flat fills are rewritten, so the gradient
    # does not turn into "from-bg-surface-card to-bg-surface-card".
    (
        "card gradient",
        r"bg-gradient-to-b from-white/\[0\.06\] to-white/\[0\.02\]",
        "bg-surface-card",
        True,
    ),
    # Surface tiers.
    ("surface 0.02", r"bg-white/\[0\.02\]", "bg-surface-card", True),
    ("surface 0.03", r"bg-white/\[0\.03\]", "bg-surface-card", True),
    ("surface 0.04", r"bg-white/\[0\.04\]", "bg-surface-raised", True),
    ("surface 0.06", r"bg-white/\[0\.06\]", "bg-surface-raised", True),
    # Controls, chips and inputs sit above the card they are on.
    ("control fill 5", r"bg-white/5(?![\w/\[])", "bg-surface-raised", True),
    # A rounded-full white fill is a recessed progress track or a filled badge
    # circle, not a raised surface, so it keeps its own treatment.
    (
        "button fill 10",
        r"(?<!rounded-full )(?<!hover:)bg-white/10(?![\w/\[])",
        "bg-surface-raised",
        True,
    ),
    # Ink tiers. The lookahead keeps `text-zinc-500/50` style modifiers intact.
    ("ink muted from 500", r"text-zinc-500(?![\w/\[])", "text-ink-muted", True),
    ("ink muted from 600", r"text-zinc-600(?![\w/\[])", "text-ink-muted", True),
    ("ink secondary from 400", r"text-zinc-400(?![\w/\[])", "text-ink-secondary", True),
    ("ink secondary from 300", r"text-zinc-300(?![\w/\[])", "text-ink-secondary", True),
    ("ink primary from 200", r"text-zinc-200(?![\w/\[])", "text-ink-primary", True),
    ("ink primary from 100", r"text-zinc-100(?![\w/\[])", "text-ink-primary", True),
    ("ink primary from white", r"text-white(?![\w/\[])", "text-ink-primary", True),
    # Line tiers.
    ("line subtle", r"border-white/5(?![\w/\[])", "border-line-subtle", True),
    ("line default", r"border-white/10(?![\w/\[])", "border-line-default", True),
    ("line default 15", r"border-white/15(?![\w/\[])", "border-line-default", False),
    ("line strong", r"border-white/20(?![\w/\[])", "border-line-strong", True),
    ("divide default", r"divide-white/10(?![\w/\[])", "divide-line-default", False),
    ("ring subtle", r"ring-white/5(?![\w/\[])", "ring-line-subtle", True),
    ("ring default", r"ring-white/10(?![\w/\[])", "ring-line-default", False),
    # Type sizes below the floor.
    ("eyebrow from 0.65rem", r"text-\[0\.65rem\]", "text-eyebrow", True),
    ("eyebrow from 10px", r"text-\[10px\]", "text-eyebrow", True),
    ("floor from 11px", r"text-\[11px\]", "text-xs", True),
]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dry-run", action="store_true", help="report only, write nothing")
    args = parser.parse_args()

    compiled = [(name, re.compile(pattern), replacement, required) for name, pattern, replacement, required in RULES]

    totals: dict[str, int] = {name: 0 for name, _, _, _ in RULES}
    failures: list[str] = []
    changes: list[tuple[str, str, int]] = []

    for relative in TARGETS:
        path = FRONTEND_ROOT / relative
        if not path.exists():
            failures.append(f"missing target file: {relative}")
            continue

        original = path.read_bytes()
        text = original.decode("utf-8")
        updated = text

        for name, pattern, replacement, _required in compiled:
            updated, count = pattern.subn(replacement, updated)
            if count:
                totals[name] += count

        if updated == text:
            continue

        changes.append((relative, text, 0))
        if not args.dry_run:
            path.write_bytes(updated.encode("utf-8"))

    print("rule hits:")
    for name, count in totals.items():
        flag = "" if count else "   (no match)"
        print(f"  {name:26} {count}{flag}")

    print()
    print(f"files changed: {len(changes)}")
    for relative, _text, _ in changes:
        print(f"  {relative}")

    if not args.dry_run:
        # Confirm every file still decodes as UTF-8 and is byte-identical in
        # structure to what we wrote.
        for relative, _text, _ in changes:
            path = FRONTEND_ROOT / relative
            try:
                path.read_bytes().decode("utf-8")
            except UnicodeDecodeError as error:
                failures.append(f"{relative}: not valid UTF-8 after write: {error}")

    missing = [name for name, count, required in ((n, totals[n], r) for n, _, _, r in RULES) if required and count == 0]
    for name in missing:
        failures.append(f"required rule matched nothing: {name}")

    if failures:
        print()
        print("FAIL")
        for failure in failures:
            print(f"  {failure}")
        return 1

    print()
    print("OK  every required rule applied and every file is valid UTF-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
