---
name: research-swarm
description: Orchestrates a multi-agent deep research and adversarial debate swarm across diverse subagent roles and models, combining online primary-source research, local notes analysis, methodological critique, red-teaming, and orchestrator-verified synthesis. Use when the user asks to run a research swarm, multi-agent deep research, or adversarial literature/source debate.
disable-model-invocation: true
---

# Research Swarm

Run a structured multi-agent research and adversarial debate workflow where the main agent acts as orchestrator, verifier, and final judge.

## Step 1 — Collect Inputs via CLI

Before starting Phase 0, collect the research parameters using the interactive CLI script:

```bash
python3 ~/.cursor/skills/research-swarm/scripts/prompt_inputs.py
```

- Run this in an interactive terminal so the user can enter:
  1. **Topic / research question** (required)
  2. **Local notes / file paths** (optional, comma-separated)
  3. **Goal / audience / output format** (default: `evidence-weighted synthesis`)
  4. **Constraints** (optional: recency window, budget, must-address sub-questions)
  5. **Debate rounds** (`1` or `2`, default `2`)
- If the shell has no interactive TTY (script exits with code `2`), collect the missing inputs via `AskQuestion` or a brief direct prompt instead.
- If the user already supplied all inputs in their message, you may pass them directly with flags (`--topic`, `--notes`, `--format`, `--constraints`, `--rounds`) or proceed straight to Phase 0.

---

## Phase 0 — Scope & Evidence Rubric (Orchestrator)

Define before spawning subagents:
- **3–5 core sub-questions** to answer.
- **Evaluation criteria** (what counts as strong vs. weak evidence).
- **Evidence tiers** enforced on all subagents:
  - `T1`: Primary empirical data, peer-reviewed studies, official specs, or direct measurements.
  - `T2`: Reputable secondary syntheses, expert technical writeups, or corroborated reporting.
  - `T3`: Opinion, single unverified anecdote, or inference (must be labeled as such).

---

## Phase 1 — Parallel Specialist Swarm

Spawn subagents **in parallel**. Assign different models across roles when supported (e.g., strong reasoning model for critique/red-team, fast/broad model for search, a different model family for adversarial review to reduce shared blind spots):

1. **Primary-Source Web Researcher** — Broad + deep online search for primary sources (papers, docs, datasets, benchmarks) and recent counter-results. Record exact URLs, dates, and key numbers.
2. **Local Notes & Corpus Analyst** *(only when local notes/files are provided)* — Read all provided files; extract hypotheses, data, citations, and open questions with exact file/section references; flag tensions with external literature.
3. **Methodological & Source Auditor** — Interrogate sample sizes, study design, confounders, benchmarks, recency, conflicts of interest, and circular citations. Separate what the evidence shows from headline claims.
4. **Red-Team / Contrarian Skeptic** — Assume the emerging consensus is wrong or incomplete. Hunt for disconfirming evidence, failure modes, boundary conditions, and hidden assumptions; steelman the strongest competing hypothesis.
5. **Cross-Domain Synthesizer** — Surface relevant analogies, adjacent-field frameworks, or second-order effects specialists may miss.

### Mandatory Subagent Output Schema

Every subagent must return a compact structured brief:
- **Top Claims (3–7):** `[Claim] | [T1/T2/T3] | [High/Med/Low] | [Exact Source or File]`
- **Key Nuances / Caveats:** What breaks or changes the claim.
- **Contradictions Found:** Where sources or local notes disagree.
- **Unanswered Questions:** What still needs verification.

---

## Phase 2 — Structured Adversarial Debate (1–2 Rounds)

Send a compact digest of Phase 1 briefs to a debate panel (**Proponent**, **Methodologist**, **Red-Team**) for `rounds` rounds:
- **Anti-sycophancy rule:** No polite agreement. Every response must either (a) challenge a specific claim/source with evidence, (b) expose an unstated assumption, or (c) explicitly update a prior claim and state why.
- **Classify every disagreement:**
  1. *Empirical* (resolvable by checking primary data/sources)
  2. *Methodological* (disagreement on weighting/interpreting evidence)
  3. *Value / Tradeoff* (depends on user priorities)
- **Stopping rule:** Stop early if a round introduces no new `T1`/`T2` evidence.

---

## Phase 3 — Orchestrator Verification & Final Synthesis

Do **not** average the subagents:
1. **Spot-check:** Directly verify the 2–3 most pivotal or contested claims, URLs, or note excerpts yourself. Never carry forward an unverified citation.
2. **Weight by evidence, not vote count:** One `T1` primary result beats multiple agents repeating a `T2` secondary claim.
3. **Deliver the final report:**
   - **Executive Answer:** Direct conclusion + overall confidence level.
   - **Evidence-Weighted Findings:** By sub-question, with exact sources/files and tiers (`T1`/`T2`/`T3`).
   - **Local Notes vs. External Evidence** *(if notes provided)*: Confirmed, contradicted, or missing.
   - **Key Debates & Unresolved Disagreements:** Steelmanned sides, disagreement type, and orchestrator judgment.
   - **Blind Spots & What Would Change This Conclusion:** Specific data/experiments that would flip the verdict.
   - **Verified Sources Table:** Source/file, date, tier, and 1-line reliability note.

## Guardrails

- **Strict provenance:** Never fabricate citations, quotes, or numbers; mark unverified items `[unverified]` or drop them.
- **No premature convergence:** Preserve genuine uncertainty instead of smoothing it into a confident middle ground.
- **Context hygiene:** Keep subagent handoffs dense and structured.
