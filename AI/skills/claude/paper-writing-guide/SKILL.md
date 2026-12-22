---
name: paper-writing-guide
description: >-
  Apply the Zhuang Liu Lab (Princeton) paper-writing guide when helping with
  academic/ML/CV research papers. Use this whenever the user is drafting,
  revising, reviewing, or polishing a paper, abstract, intro, related work,
  method section, rebuttal, caption, or .bib/references, or asks to "check my
  paper", "review this draft", "improve the writing", "tighten this
  paragraph", "proofread my LaTeX", or run a writing-guide pass over a
  manuscript. Trigger it even when the user does not name the guide, as long as
  the task is academic paper writing or editing. Covers structure, language,
  formatting, layout, figures, citations, appendix, LLM use, and submission.
---

# Paper Writing Guide (Zhuang Liu Lab @ Princeton)

This skill operationalizes a research-paper writing guide by Zhuang Liu
(Princeton). The full guide is in `references/writing-guide.md`. Read it when
you need the exact wording, examples, or LaTeX snippets. The condensed index
below is enough for most work.

Source: https://github.com/zlab-princeton-internal/writing-guide (adapted with
the author's open invitation to adopt/adapt).

## How to work (read this first)

The guide's author is explicit about how AI should be used (rule LLM.1):
**do not silently rewrite the user's prose.** Propose revision suggestions and
let the user pick. So:

- **Review/check mode** (default when asked to "check", "review", "audit"):
  Go through the manuscript rule by rule. Report concrete violations with the
  rule id (e.g. `L.1`, `S.2`), the offending text, and a specific fix. Do not
  edit files unless asked.
- **Edit mode** (only when the user clearly wants direct edits): make minimal,
  targeted changes, cite the rule you are applying, and keep the user's voice.
- When reviewing a real paper project, read both the `.tex` source and the
  compiled PDF if available (rule LLM.3). Run the pass more than once in fresh
  context; each pass finds new issues (LLM.4).

The guide was written for humans, and the author's framing is that writing is
thinking. Favor explaining *why* a change helps over mechanically enforcing a
rule. The user may break any rule with good reason.

## The guiding principle

**G.1 — Write for the reader, not yourself.** Almost every rule below is a
corollary. Make the reader grab the message as effortlessly as possible.

## Rule index

Each item is a checkable rule. Full text and examples: `references/writing-guide.md`.

### General (G)
- **G.1** Write for the reader.
- **G.2** State your core contributions explicitly (2-3 sentences), repeat/paraphrase across abstract, intro, elsewhere.
- **G.3** Tell a story with a conflict: build real tension in the motivation, then present the work as resolution.
- **G.4** Most experiments must be evidence for the core claims, not side curiosities; include essential baselines.
- **G.5** Do not overclaim; add conditions where needed; lean rigorous.

### Structure (S)
- **S.1** One point per paragraph; summarizable in one sentence or split it.
- **S.2** Paragraphs ~5-8 lines (single col) / ≤14 (double col); merge paragraphs under 3 lines.
- **S.3** Abstract under 18 lines; shorter often better.
- **S.4** No method-level details in the intro (keep it problem/motivation/contribution).
- **S.5** Give the core-contribution section enough length and detail.
- **S.6** Show failure cases (esp. VLM/VQA/generation), appendix or main.
- **S.7** Explicitly discuss limitations.
- **S.8** Related work before the conclusion by default, not right after intro.
- **S.9** Related work short: 2-3 (max 4) paragraphs, each via `\paragraph{}`.
- **S.10** Conclusion must go beyond the abstract (implications/interpretation); consider "Conclusion and Discussion".
- **S.11** Short, specific titles for method/analysis sections (a question or what-you-do).
- **S.12** No subsubsections; no section with a lone subsection.

### Language (L)
- **L.1** Cut words without losing meaning ("in order to" → "to").
- **L.2** No self-praise adjectives (novel, critical, great); "new"/"comprehensive" OK if true.
- **L.3** Zero grammar/spelling/typos, captions included.
- **L.4** Mix long and short sentences; don't overuse "which"/"that"/"and"/"-ing" chains.
- **L.5** No "commonly assumed"/"widely believed" without a citation.
- **L.6** Avoid AI-cliché words (delve, underscore); use plain, specific words.
- **L.7** Consistent simple present tense per section (past tense OK in related work).
- **L.8** No contractions (isn't → is not).
- **L.9** Spell out an abbreviation on first use (unless it is a cited prior work).
- **L.10** Use "i.e.," and "e.g.," correctly, with periods and a following comma.

### Formatting (F)
- **F.1** Be consistent (e.g. italic for "e.g." or not; one dash style; "GPT-6" not "GPT 6" elsewhere; "pretraining" one way).
- **F.2** Almost no `---`/`--` dashes; strip any dashes AI inserts.
- **F.3** Bold sparingly; over-bolding makes nothing stand out.
- **F.4** Capitalize only where needed (sentence start, titles, proper nouns); not after dash/colon/list-number, nor in table/figure labels.
- **F.5** Use the MAE `\paragraph` redefinition; capitalize only the first word of paragraph titles.
- **F.6** Right precision: 81.2%, not 81.23%.
- **F.7** Numbers in math mode or not, but consistently.

### Layout (LA) — do last, after content is final
- **LA.1** No widow lines/paragraphs; `\usepackage{microtype}` helps.
- **LA.2** Don't squeeze for the page limit until the final 24h.
- **LA.3** Place each figure/table where it's most readable, near its describing text.
- **LA.4** Fix bad auto-spacing around paragraphs/figures/captions manually.

### Figures — see the separate Figure & Table Guide
https://github.com/zlab-princeton-internal/figure-guide

### Citations (C)
- **C.1** Citations precise and most-relevant.
- **C.2** Verify every reference is real with correct title/authors/year; don't trust LLM bib entries.
- **C.3** Cite thoroughly (most papers 60+, mainstream 90+ refs).
- **C.4** Healthy citation density, evenly distributed.
- **C.5** `\citet` when the cite is a sentence component, `\citep` when not (removal test).
- **C.6** Reference format: 4-letter conf abbreviations, drop page/volume, `@inproceedings`/`@article`, prefer published over arXiv, source bib from Google Scholar.
- **C.7** No duplicate reference entries.
- **C.8** White space between citations and text.
- **C.9** Cite in time order (A 2023; B 2025).
- **C.10** Soft citation color (MAE blue `#0071BC`), not red/pink/light green.

### Appendix (AP)
- **AP.1** Same writing/layout standards as the main body.
- **AP.2** No page with one small figure/table and large whitespace.
- **AP.3** `\newpage` at section boundaries (unless it half-empties the prior page).
- **AP.4** Verify all "see Appendix X" targets exist and numbers/names stay in sync.
- **AP.5** Every (sub)section has descriptive text, not just a table/plot.
- **AP.6** No all-1-3-line paragraphs; merge into real paragraphs.
- **AP.7** Add a TOC if appendix > 5 pages (`\minitoc` or manual `\hyperref`).
- **AP.8** Start with `\section*{\Large Appendix}`; call it "Appendix".

### Project setup (P)
- **P.1** Sync Overleaf with Dropbox. **P.2** Single `main.tex`. **P.3** `\newcommand` for method name (+`\xspace`). **P.4** Remove outdated files. **P.5** Grammarly on Overleaf.

### LLM use (LLM)
- **LLM.1** Don't let agents edit text directly; ask for minimal suggestions, use your own judgment.
- **LLM.2** Check the venue's LLM-use policy before submitting.
- **LLM.3** Use a coding agent in the project folder to check `.tex`+PDF item by item.
- **LLM.4** Run the check with >1 strong model and >1 fresh session.

### Submission (SUB)
- **SUB.1** Conference: fill the page limit exactly. **SUB.2** Keep OpenReview/arXiv abstract in sync, strip LaTeX commands. **SUB.3** Remove author comments (`\commentsfalse`), LaTeX comments, unused files; arXiv source is public. **SUB.4** Note venue in arXiv comments after acceptance.

### Code release (CR) & Dissemination (D)
- **CR.1-4** README run commands, metadata, clickable links, agent-cleaned repo.
- **D.1-6** GitHub release, X thread, LinkedIn, project site/blog, ~5-min video, talks. Help the work reach readers; do not hype (G.1).

## Useful LaTeX commands

See the end of `references/writing-guide.md` for ready-to-paste snippets:
`microtype`, method-name `\newcommand`+`\xspace`, citation/link colors, URL
line breaks, the `\paragraph` redefinition, and the author-comment toggle.

## Checklist workflow for a full-paper review

1. Read `references/writing-guide.md` in full once.
2. Pass 1 — structure & story: G.1-G.5, S.1-S.12. Is the conflict/contribution clear?
3. Pass 2 — language: L.1-L.10 line by line (this is where most fixes are).
4. Pass 3 — citations: C.1-C.10, including verifying references exist.
5. Pass 4 — formatting & appendix: F.*, AP.*.
6. Pass 5 — layout (only if content is final): LA.*.
7. Report findings grouped by rule id, with offending text and a specific fix.
   Offer to apply them; default to suggestions, not silent edits (LLM.1).
