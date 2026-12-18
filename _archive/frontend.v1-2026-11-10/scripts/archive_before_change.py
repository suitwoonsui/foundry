#!/usr/bin/env python3
"""Archive-before-change helper for the Foundry frontend.

Every existing file that is about to be modified (or deleted) must first be
copied into `_archive/`, the copy must be verified byte-for-byte, and any
older archived version of that same file must be removed (rotation). Only then
may the active file be touched.

Usage:
    python scripts/archive_before_change.py <path> [<path> ...]
    python scripts/archive_before_change.py --dry-run <path> [<path> ...]
    python scripts/archive_before_change.py --root ../../docs --archive-root ../../docs/_archive README.md

Paths are relative to the project root (the parent of `scripts/`, or `--root`).

Archive layout mirrors the source tree:

    _archive/<relative/path>/<stem>.v<N>-<YYYY-MM-DD><suffix>

Rotation keeps exactly one archived version per file: the state immediately
before the current one. Copy is done in binary mode, so encoding is never
altered.
"""

from __future__ import annotations

import argparse
import datetime as dt
import re
import shutil
import sys
from pathlib import Path

FRONTEND_ROOT = Path(__file__).resolve().parent.parent
ARCHIVE_ROOT = FRONTEND_ROOT / "_archive"
PROJECT_ROOT = FRONTEND_ROOT
VERSION_RE = re.compile(r"\.v(\d+)-\d{4}-\d{2}-\d{2}$")


def archive_dir_for(source: Path) -> Path:
    """Archive subdirectory that mirrors the source layout."""
    return ARCHIVE_ROOT / source.relative_to(PROJECT_ROOT).parent


def archive_version_number(path: Path, prefix: str) -> int:
    """Highest archived version number for this source path (0 if none)."""
    if not path.exists():
        return 0
    highest = 0
    for existing in archive_dir_for(path).glob(f"{prefix}{path.stem}.v*-*{path.suffix}"):
        match = VERSION_RE.search(existing.stem)
        if match:
            highest = max(highest, int(match.group(1)))
    return highest


def archive_path_for(source: Path, version: int, today: str, prefix: str) -> Path:
    relative = source.relative_to(PROJECT_ROOT)
    return archive_dir_for(source) / f"{prefix}{relative.stem}.v{version}-{today}{relative.suffix}"


def archive_one(source: Path, today: str, dry_run: bool, prefix: str) -> int:
    if not source.exists():
        print(f"SKIP  {source}: does not exist")
        return 1

    version = archive_version_number(source, prefix) + 1
    target = archive_path_for(source, version, today, prefix)

    if dry_run:
        print(f"DRY   {source} -> {target.relative_to(ARCHIVE_ROOT)}")
        return 0

    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(source, target)

    if target.read_bytes() != source.read_bytes():
        target.unlink(missing_ok=True)
        print(f"FAIL  {source}: archived copy failed verification, active file left untouched")
        return 1

    # Rotate: drop archived versions older than the one just written.
    for older in target.parent.glob(f"{prefix}{source.stem}.v*-*{source.suffix}"):
        match = VERSION_RE.search(older.stem)
        if match and int(match.group(1)) < version:
            older.unlink(missing_ok=True)
            print(f"ROT   removed {older.relative_to(ARCHIVE_ROOT)}")

    print(f"OK    {source} -> {target.relative_to(ARCHIVE_ROOT)}")
    return 0


def main() -> int:
    global ARCHIVE_ROOT, PROJECT_ROOT

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("paths", nargs="+", help="files to archive, relative to the project root")
    parser.add_argument("--dry-run", action="store_true", help="show what would happen, write nothing")
    parser.add_argument(
        "--root",
        default=str(FRONTEND_ROOT),
        help="base directory for relative paths (default: the frontend root)",
    )
    parser.add_argument(
        "--archive-root",
        default=None,
        help="where archives are written (default: <root>/_archive)",
    )
    parser.add_argument(
        "--prefix",
        default="",
        help="prefix for the archived filename, used to match an existing bucket convention",
    )
    args = parser.parse_args()

    PROJECT_ROOT = Path(args.root).resolve()
    ARCHIVE_ROOT = Path(args.archive_root).resolve() if args.archive_root else PROJECT_ROOT / "_archive"

    today = dt.date.today().isoformat()
    failures = 0

    for raw in args.paths:
        source = Path(raw)
        if not source.is_absolute():
            source = PROJECT_ROOT / source
        source = source.resolve()
        if not source.is_relative_to(PROJECT_ROOT):
            print(f"FAIL  {raw}: outside the project root")
            failures += 1
            continue
        failures += archive_one(source, today, args.dry_run, args.prefix)

    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
