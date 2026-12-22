#!/usr/bin/env python3
"""Interactive CLI input collector for the research-swarm skill."""

import argparse
import json
import os
import sys


def prompt_line(label: str, default: str = "", required: bool = False) -> str:
    suffix = f" [{default}]" if default else ""
    while True:
        try:
            val = input(f"{label}{suffix}: ").strip()
        except EOFError:
            val = ""
        if not val and default:
            return default
        if val or not required:
            return val
        print("  -> This field is required.", file=sys.stderr)


def parse_notes(raw: str) -> list[dict]:
    if not raw.strip():
        return []
    out = []
    for item in raw.split(","):
        p = os.path.expanduser(item.strip())
        if not p:
            continue
        out.append({"path": p, "exists": os.path.exists(p)})
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Collect inputs for research-swarm.")
    ap.add_argument("--topic", help="Research question or topic")
    ap.add_argument("--notes", default="", help="Comma-separated local note/file paths")
    ap.add_argument("--format", dest="out_format", help="Goal / audience / output format")
    ap.add_argument("--constraints", default="", help="Optional constraints or recency window")
    ap.add_argument("--rounds", type=int, choices=[1, 2], help="Debate rounds (1 or 2)")
    ap.add_argument("--out", help="Optional path to write JSON output")
    args = ap.parse_args()

    interactive_needed = args.topic is None
    if interactive_needed and not sys.stdin.isatty():
        print(
            "No interactive TTY available. Pass --topic (and optional --notes, --format, "
            "--constraints, --rounds) or collect inputs via chat.",
            file=sys.stderr,
        )
        return 2

    if interactive_needed:
        print("=== Research Swarm Inputs ===", file=sys.stderr)
        topic = prompt_line("1. Research question / topic", required=True)
        notes_raw = prompt_line("2. Local notes / file paths (comma-separated, optional)")
        out_format = prompt_line(
            "3. Goal / audience / output format",
            default="evidence-weighted synthesis",
        )
        constraints = prompt_line("4. Constraints / recency window / sub-questions (optional)")
        rounds_raw = prompt_line("5. Debate rounds (1 or 2)", default="2")
        rounds = 1 if rounds_raw.strip() == "1" else 2
    else:
        topic = args.topic.strip()
        notes_raw = args.notes
        out_format = args.out_format or "evidence-weighted synthesis"
        constraints = args.constraints
        rounds = args.rounds or 2

    payload = {
        "topic": topic,
        "notes": parse_notes(notes_raw),
        "format": out_format,
        "constraints": constraints or None,
        "debate_rounds": rounds,
    }

    text = json.dumps(payload, indent=2)
    if args.out:
        with open(args.out, "w", encoding="utf-8") as fh:
            fh.write(text + "\n")
    print(text)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
