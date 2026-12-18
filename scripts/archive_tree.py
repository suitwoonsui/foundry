#!/usr/bin/env python3
"""Whole-tree archive snapshot for the Foundry frontend.

`frontend/scripts/archive_before_change.py` archives one file at a time before it
is edited. This script does the same for an entire tree: copy, verify every file
byte-for-byte, write a manifest, then report the older snapshots that are due for
rotation.

Usage:
    python scripts/archive_tree.py                  # snapshot apps/foundry/frontend
    python scripts/archive_tree.py --dry-run
    python scripts/archive_tree.py --source ../frontend --archive-root _archive

Snapshot layout:
    apps/foundry/_archive/frontend.v<N>-<YYYY-MM-DD>/
        <the frontend tree, minus build output and nested archives>
        _snapshot-manifest.json

Rotation is deliberately not performed here. The script prints the exact targets
that are due for removal so they can be deleted with the trusted launcher
(`rm -- "<target>"`) rather than by an inline permanent delete.

If verification fails the snapshot is left on disk for inspection and the script
exits non-zero. It never reports success for a snapshot it could not prove.
"""

from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

FOUNDRY_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_SOURCE = FOUNDRY_ROOT / "frontend"
DEFAULT_ARCHIVE_ROOT = FOUNDRY_ROOT / "_archive"
SNAPSHOT_PREFIX = "frontend"

EXCLUDED_DIRS = {
    ".git",
    ".next",
    ".turbo",
    ".vercel",
    "_archive",
    "build",
    "coverage",
    "node_modules",
    "out",
}
EXCLUDED_FILE_PATTERNS = ("*.pyc", "*.tsbuildinfo", ".DS_Store")
MANIFEST_NAME = "_snapshot-manifest.json"


def sha256_of(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def ignore_for(source: Path):
    """Build a shutil.copytree ignore callable."""

    def _ignore(directory: str, names: list[str]) -> set[str]:
        skipped: set[str] = set()
        for name in names:
            candidate = Path(directory) / name
            if candidate.is_dir() and name in EXCLUDED_DIRS:
                skipped.add(name)
                continue
            if candidate.is_file() and any(
                candidate.match(pattern) for pattern in EXCLUDED_FILE_PATTERNS
            ):
                skipped.add(name)
        return skipped

    return _ignore


def relative_files(root: Path) -> dict[str, Path]:
    """Every file under root, with the same exclusions the copy applies."""
    files: dict[str, Path] = {}
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [name for name in dirnames if name not in EXCLUDED_DIRS]
        current = Path(dirpath)
        for name in filenames:
            candidate = current / name
            if any(candidate.match(pattern) for pattern in EXCLUDED_FILE_PATTERNS):
                continue
            relative = str(candidate.relative_to(root)).replace("\\", "/")
            files[relative] = candidate
    return files


def verify(source: Path, snapshot: Path) -> tuple[list[str], int, int]:
    """Compare source and snapshot file by file. Returns (problems, count, bytes)."""
    problems: list[str] = []
    source_files = relative_files(source)
    snapshot_files = relative_files(snapshot)
    snapshot_files.pop(MANIFEST_NAME, None)

    missing = sorted(set(source_files) - set(snapshot_files))
    extra = sorted(set(snapshot_files) - set(source_files))
    for path in missing:
        problems.append(f"missing from snapshot: {path}")
    for path in extra:
        problems.append(f"unexpected in snapshot: {path}")

    total_bytes = 0
    for path in sorted(set(source_files) & set(snapshot_files)):
        origin = source_files[path]
        copied = snapshot_files[path]
        total_bytes += origin.stat().st_size
        if origin.stat().st_size != copied.stat().st_size:
            problems.append(f"size mismatch: {path}")
            continue
        if sha256_of(origin) != sha256_of(copied):
            problems.append(f"hash mismatch: {path}")

    return problems, len(source_files), total_bytes


def git_info(repo: Path, source: Path) -> dict[str, object]:
    info: dict[str, object] = {"repo": str(repo)}
    try:
        head = subprocess.run(
            ["git", "-C", str(repo), "rev-parse", "HEAD"],
            capture_output=True,
            text=True,
            check=True,
        )
        info["head"] = head.stdout.strip()
        branch = subprocess.run(
            ["git", "-C", str(repo), "rev-parse", "--abbrev-ref", "HEAD"],
            capture_output=True,
            text=True,
            check=True,
        )
        info["branch"] = branch.stdout.strip()
        status = subprocess.run(
            ["git", "-C", str(repo), "status", "--porcelain", "--", str(source.name)],
            capture_output=True,
            text=True,
            check=True,
        )
        entries = [line for line in status.stdout.splitlines() if line.strip()]
        info["working_tree_changes"] = len(entries)
        info["captured_uncommitted_state"] = bool(entries)
    except (subprocess.CalledProcessError, FileNotFoundError) as error:
        info["error"] = str(error)
    return info


def next_version(archive_root: Path) -> int:
    highest = 0
    for existing in archive_root.glob(f"{SNAPSHOT_PREFIX}.v*"):
        if not existing.is_dir():
            continue
        marker = existing.name.split(".")[2]
        if marker.isdigit():
            highest = max(highest, int(marker))
    return highest + 1


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", default=str(DEFAULT_SOURCE), help="tree to snapshot")
    parser.add_argument(
        "--archive-root", default=str(DEFAULT_ARCHIVE_ROOT), help="where snapshots are written"
    )
    parser.add_argument("--dry-run", action="store_true", help="report only, write nothing")
    args = parser.parse_args()

    source = Path(args.source).resolve()
    archive_root = Path(args.archive_root).resolve()

    if not source.is_dir():
        print(f"FAIL  source tree does not exist: {source}")
        return 1

    version = next_version(archive_root)
    today = dt.date.today().isoformat()
    snapshot = archive_root / f"{SNAPSHOT_PREFIX}.v{version}-{today}"

    if args.dry_run:
        print(f"DRY   {source} -> {snapshot}")
        for older in sorted(archive_root.glob(f"{SNAPSHOT_PREFIX}.v*")):
            if older.is_dir() and older != snapshot:
                print(f"DUE   rotate out: {older}")
        return 0

    archive_root.mkdir(parents=True, exist_ok=True)
    if snapshot.exists():
        print(f"FAIL  target already exists: {snapshot}")
        print("      remove it before retrying, a snapshot is never merged into an existing one")
        return 1
    shutil.copytree(source, snapshot, ignore=ignore_for(source), dirs_exist_ok=False)

    problems, file_count, total_bytes = verify(source, snapshot)
    if problems:
        print(f"FAIL  verification failed for {snapshot}")
        for problem in problems[:20]:
            print(f"      {problem}")
        print("      snapshot left on disk for inspection, nothing was rotated")
        return 1

    manifest = {
        "snapshot": snapshot.name,
        "created": dt.datetime.now().astimezone().isoformat(timespec="seconds"),
        "source": str(source),
        "excluded_directories": sorted(EXCLUDED_DIRS),
        "excluded_file_patterns": list(EXCLUDED_FILE_PATTERNS),
        "file_count": file_count,
        "total_bytes": total_bytes,
        "verification": "sha256 per file, byte-for-byte",
        "git": git_info(FOUNDRY_ROOT, source),
        "files": [
            {
                "path": path,
                "bytes": (source / path).stat().st_size,
                "sha256": sha256_of(source / path),
            }
            for path in sorted(relative_files(source))
        ],
    }
    (snapshot / MANIFEST_NAME).write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )

    print(f"OK    {source} -> {snapshot}")
    print(f"      {file_count} files, {total_bytes} bytes, every file verified by sha256")

    rotated = False
    for older in sorted(archive_root.glob(f"{SNAPSHOT_PREFIX}.v*")):
        if older.is_dir() and older != snapshot:
            print(f"DUE   rotate out: {older}")
            rotated = True
    if not rotated:
        print("      no older snapshot to rotate")
    return 0


if __name__ == "__main__":
    sys.exit(main())
