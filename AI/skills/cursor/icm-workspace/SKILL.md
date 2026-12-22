---
name: icm-workspace
description: >-
  Scaffold and run projects using Interpretable Context Methodology (ICM):
  folder structure as agent architecture. Use when starting a new project,
  designing a multi-step agent workflow, organizing stage handoffs, or when
  the user mentions ICM, workspace structure, CONTEXT.md, review gates, or
  "folder structure as agent architecture".
---

# ICM Workspace — Folder Structure as Agent Architecture

Turn sequential, human-reviewed work into a filesystem pipeline.
One agent + numbered stage folders replaces multi-agent orchestration code.

Source: Van Clief & McDermott, *Interpretable Context Methodology*, arXiv:2603.16021.

## When to use

Use for workflows that are **sequential**, **reviewable**, and **repeatable**.

Do **not** use for real-time multi-agent chat loops, high concurrency, or complex automated mid-pipeline branching (human decides branches between stages).

## Five principles

1. **One stage, one job** — fetch ≠ filter ≠ format
2. **Plain text as the interface** — markdown/JSON only between stages
3. **Layered context loading** — load only what the current stage needs
4. **Every output is an edit surface** — human can edit files before next stage
5. **Configure the factory, not the product** — stable rules in Layer 3; per-run work in Layer 4

## Five layers (remember: Where / Go / Do / Rules / Stuff)

| Layer | File/folder | Question it answers | Lifetime |
|-------|-------------|---------------------|----------|
| 0 | `CLAUDE.md` (or `AGENTS.md`) | Where am I? | Stable |
| 1 | `CONTEXT.md` (root) | Where do I go? | Stable |
| 2 | `stages/NN_slug/CONTEXT.md` | What do I do? | Stable contract |
| 3 | `_config/`, `shared/`, `*/references/` | What rules apply? | Factory (persists) |
| 4 | `stages/*/output/` | What am I working with? | Product (per run) |

**Critical split:** Layer 3 = constraints to internalize. Layer 4 = input to transform. Never dump both into one undifferentiated blob.

## Canonical tree (scaffold this at project start)

```text
workspace/
├── CLAUDE.md                 # Layer 0 — identity + how to navigate
├── CONTEXT.md                # Layer 1 — stage index + routing
├── _config/                  # Layer 3 — style, conventions, prefs
├── shared/                   # Layer 3 — decisions, glossary, backlog
├── setup/
│   └── questionnaire.md      # one-time project intake
└── stages/
    ├── 01_<slug>/
    │   ├── CONTEXT.md        # Layer 2 — stage contract
    │   ├── references/       # Layer 3 — stage-specific refs
    │   └── output/           # Layer 4 — handoff artifacts
    ├── 02_<slug>/
    │   ├── CONTEXT.md
    │   ├── references/
    │   └── output/
    └── 03_<slug>/
        ├── CONTEXT.md
        ├── references/
        └── output/
```

Numbering encodes order. Rename/reorder folders to change the pipeline.

## Stage contract template (`stages/NN_slug/CONTEXT.md`)

```markdown
# Stage NN — <Name>

## Role
One sentence: the single job of this stage.

## Inputs
| Layer | Path | What to use |
|-------|------|-------------|
| 4 | ../NN-1_prev/output/<file> | Working input from previous stage |
| 3 | ../../_config/<file> | Stable constraint |
| 3 | references/<file> | Stage-local reference |

Load ONLY these inputs. Do not browse the whole workspace.

## Process
1. ...
2. ...

## Outputs
| File | Destination |
|------|-------------|
| <artifact>.md | output/ |

## Verify
- [ ] Required output files exist
- [ ] Outputs satisfy acceptance checks below
- [ ] Consistency with earlier stage outputs (if listed)

## Review Gate
STOP. Do not start the next stage. Human reviews `output/` first.
```

## Agent operating rules (put abbreviated form in `CLAUDE.md`)

When running a stage:

1. Read Layer 0 → Layer 1 → target stage Layer 2.
2. Load **only** files listed in that stage's Inputs table.
3. Treat Layer 3 as constraints; Layer 4 as material to transform.
4. Write **only** declared Outputs into that stage's `output/`.
5. Run Verify checks.
6. **Stop at Review Gate** — do not auto-advance unless user says so.
7. After human edits in `output/`, the next stage must read the edited files as authoritative.
8. Prefer fixing Layer 2/3 sources for recurring mistakes; edit Layer 4 only for one-off creative fixes.

## Bootstrap workflow (any new project)

Copy and track:

```text
ICM bootstrap
- [ ] 1. Create tree above
- [ ] 2. Write CLAUDE.md (domain, navigation, stop-at-gate rule)
- [ ] 3. Fill setup/questionnaire.md (goal, audience, constraints, success criteria)
- [ ] 4. Draft root CONTEXT.md stage map (3–7 stages, one job each)
- [ ] 5. Seed _config/ (style, conventions, glossary stubs)
- [ ] 6. Write each stage CONTEXT.md (Inputs / Process / Outputs / Verify / Gate)
- [ ] 7. Run stage 01 only → human review → then 02, etc.
```

### Stage-sizing heuristic

Break where a human should judge direction or alignment. Typical U-shape: heavy review at first and last stages; lighter in the middle.

## Routing snippets

**Start stage N:**
```text
Read CLAUDE.md and CONTEXT.md, then run stages/NN_<slug>.
Load only inputs declared in that stage CONTEXT.md.
Write only declared outputs, run Verify, stop at Review Gate.
```

**Continue after review:**
```text
Run stages/NN_<slug> using the approved files in stages/NN-1_*/output/.
Stop at Review Gate.
```

## Anti-patterns

- Loading the whole repo into context each turn
- Mixing stable rules and per-run drafts in one prompt
- Stages that do two jobs
- Skipping review gates by default
- Encoding workflow only in chat history (not files)
- Binary/opaque handoffs between stages

## Fit check

| Good fit | Bad fit |
|----------|---------|
| Research → draft → polish | Agents negotiating in real time |
| Pipeline with human checkpoints | Massive concurrent users |
| Repeatable weekly/daily runs | Deep automated branching mid-flight |
