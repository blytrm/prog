---
name: pipeline-docs
description: Generate comprehensive, self-contained pipeline documentation for AI agents. Given any directory, reads all scripts, notes, configs, and manifests, then produces PIPELINE.md (or a docs/ split if large). The output enables a stateless AI agent to understand, optimise, port, or recreate the pipeline with no prior context. Use on any AMI instance, HPC login node, or local project directory.
allowed-tools: Read Write Edit Bash Glob Grep
---

# Pipeline Documentation Generator

## Purpose

Produce a single comprehensive markdown file (`PIPELINE.md`) that documents every step, tool, input, output, and environment requirement of a pipeline living in a target directory. The output is written for a stateless AI agent reader with no prior context about the project.

## Invocation

```
/pipeline-docs [TARGET_DIR]
```

`TARGET_DIR` defaults to the current working directory if omitted. All paths in the output are written as absolute paths anchored to `TARGET_DIR`.

---

## Execution Protocol

Follow every phase in order. Do not skip phases. Do not begin writing the output document until Phase 3 is complete.

---

### Phase 1: Map the Directory

Run the following, substituting `$TARGET_DIR`:

```bash
find "$TARGET_DIR" -not -path '*/.git/*' -not -path '*/node_modules/*' \
  | sort
```

Categorise every file by type. Build a directory tree for the output.

| Category | Extensions / Filenames |
|----------|----------------------|
| Orchestration | `*.sh`, `Makefile`, `Snakefile`, `*.nf`, `workflow.py`, `*.wdl`, `*.cwl` |
| Analysis scripts | `*.py`, `*.r`, `*.R`, `*.Rmd`, `*.rmd`, `*.ipynb`, `*.m`, `*.jl`, `*.pl` |
| Config / environment | `*.yml`, `*.yaml`, `*.json`, `requirements*.txt`, `*.toml`, `*.cfg`, `*.ini`, `*.env*`, `environment*.yml`, `conda*.yml` |
| Notes / docs | `*.md`, `*.txt`, `*.rst`, `*.pdf` (extract text), `*.docx` (use markitdown if available) |
| Data manifests | `*.csv`, `*.tsv`, `*.xlsx` (read header + first 3 rows only) |
| Other | everything else — list but do not read unless referenced by a script |

Also check agent memory for prior context on this pipeline (purpose, known versions, prior issues, project name, naming conventions).

---

### Phase 2: Read and Parse All Scripts

For every orchestration script and analysis script identified in Phase 1, in dependency or execution order where determinable:

Extract:
- Exact commands with all flags, in order of execution
- Working directory at time of execution (note any `cd` commands)
- Environment variables referenced (`$VAR`, `${VAR}`)
- Conda/mamba environment activations
- Input file paths or glob patterns (what must exist before this script runs)
- Output file paths or glob patterns (what this script produces)
- Tool name for each command — then find its version:
  1. Check conda/mamba env yml files for pinned version
  2. Check if script calls `tool --version` and captures output
  3. If neither, flag as `[VERSION NOT SPECIFIED — assume latest stable]`
- Error handling: `set -euo pipefail`, `trap` handlers, explicit exit codes, retry logic, cleanup on failure
- Any hardcoded credentials, tokens, or secrets (flag them, do not reproduce values)

For notebooks (`*.ipynb`), extract cell-by-cell: imports, key function calls, file I/O, inline comments explaining intent.

For R scripts, treat `library()` / `require()` calls as tool declarations; check `renv.lock` or `sessionInfo()` output for versions.

---

### Phase 3: Parse Config and Environment Files

For every `*.yml` / `*.yaml` identified as a conda environment file:
- Record `name:`, all packages under `dependencies:` with pinned versions
- Note channels (`conda-forge`, `bioconda`, etc.)

For `requirements*.txt`: record every package + version specifier.

For `*.toml` / `setup.cfg`: record tool/project metadata and dependencies.

For data manifests (`*.csv`, `*.tsv`, `*.xlsx`): read headers and 3 rows to infer schema — column names, data types, example values. Do not reproduce full file contents.

---

### Phase 4: Write `PIPELINE.md`

Write to `$TARGET_DIR/PIPELINE.md`. If the content will exceed approximately 500 lines, write instead:

- `$TARGET_DIR/docs/ARCHITECTURE.md` (sections 1-3 below)
- `$TARGET_DIR/docs/REFERENCE.md` (sections 4-7 below)

Maximum 3 output files total. Prefer the single-file layout.

Use the section structure below exactly.

---

## Output Document Structure

### 1. Executive Summary

Two to three sentences covering:
- What this pipeline does (biological/analytical purpose)
- Input type(s) and final output type(s)
- Key languages and technologies used

Then an ASCII or Mermaid flow diagram showing stages and file types at each junction. Example format:

```
[INPUT: raw/*.fastq.gz]
         |
         v
   concatenate.py          (conda: autocat)
         |
         v
[INTERMEDIATE: merged.fastq.gz]
         |
         v
   assemble.py             (conda: shovill + autocycler)
         |
         v
[OUTPUT: assemblies/*.fasta]
         |
         v
   aws s3 sync             (awscli)
         |
         v
[REMOTE: s3://bucket/results/]
```

---

### 2. Execution Flow

One subsection per pipeline stage. Number them. For each:

```
#### Stage N: <descriptive name>

**Script:** `<relative path from TARGET_DIR>`
**Working directory:** `<absolute path>`
**Conda environment:** `<env name>` (activate with: `conda activate <env>`)

**Command:**
```bash
<exact command with all flags, expanded — no variables left unexplained>
```

**Inputs:**
| Path / Pattern | Format | Description |
|----------------|--------|-------------|
| ... | ... | ... |

**Outputs:**
| Path / Pattern | Format | Description |
|----------------|--------|-------------|
| ... | ... | ... |

**Required tools:**
| Tool | Version | Source |
|------|---------|--------|
| ... | ... | conda / pip / system |

**Environment variables required:**
| Variable | Purpose | Example value |
|----------|---------|---------------|
| ... | ... | ... |

**Error handling:** <what happens on failure — exit codes, cleanup, retry>
**Notes:** <anything a reader would not expect>
```

---

### 3. Data Contracts

#### Input Schema
Describe each input type: file format, naming convention, required columns/fields, validation rules, where it comes from (instrument, database, manual).

#### Intermediate Artifacts
For each intermediate file: who creates it, who consumes it, whether it is cleaned up after use, and approximate size if determinable.

#### Output Schema
Final deliverables: format, naming convention, success criteria (what does a correct output look like), quality thresholds if stated in scripts or comments.

---

### 4. Tool and Environment Reference

Full table of every tool used across all stages:

| Tool | Version | Language | Conda env | Purpose | Input | Output |
|------|---------|----------|-----------|---------|-------|--------|

Then full conda env recreation commands:

```bash
# Env 1
mamba env create -f path/to/env1.yml -n <env-name>

# Env 2
mamba env create -f path/to/env2.yml -n <env-name>
```

---

### 5. Environment Setup Checklist

A checkbox list of every setup step needed on a fresh instance, in order. Each step has an exact command and a verify step.

```
- [ ] Step: Configure AWS credentials
      Command: `aws configure`
      Verify: `aws sts get-caller-identity` returns account JSON

- [ ] Step: Clone repository
      Command: `gh auth login && git clone https://github.com/ORG/REPO.git`
      Verify: `ls REPO/` shows expected files

- [ ] Step: Create conda environments
      Command: `mamba env create -f REPO/env/autocat.yml -n autocat`
      Verify: `conda activate autocat && python --version`

...
```

Do not omit any step, including `cd` commands, `export` statements, and environment activations. Assume the reader has a bare AMI with only base conda installed.

---

### 6. Portability and Optimisation Guide

#### Language-Specific Logic to Translate
List Python, R, or shell constructs that are not language-agnostic. For each, note what the construct does and what an equivalent in another language would look like.

#### Parallelisation Opportunities
| Stage | Currently | Parallelisable? | Notes |
|-------|-----------|-----------------|-------|
| ... | sequential | yes — per-sample | wrap in GNU parallel or scatter in NextFlow |

#### Resource Estimates
| Stage | CPU | RAM | Disk I/O | Notes |
|-------|-----|-----|----------|-------|
| ... | ... | ... | ... | from flags, comments, or `[NOT SPECIFIED]` |

#### NextFlow Port Sketch
For each stage, suggest a NextFlow process definition outline:

```nextflow
process STAGE_NAME {
    conda 'path/to/env.yml'
    input:
      path reads
    output:
      path "*.fastq.gz"
    script:
    """
    python concatenate.py ...
    """
}
```

Note which stages map to channels vs. value channels, and where `scatter`/`gather` patterns apply.

---

### 7. Recreation Checklist

Final end-to-end checklist for a fresh agent to execute the pipeline from scratch:

```
- [ ] Fresh AMI with base miniconda/miniforge installed
- [ ] AWS CLI configured (access key + region)
- [ ] GitHub authenticated (gh auth login)
- [ ] Repository cloned to ~/
- [ ] Conda envs created (autocat, shovill, etc.)
- [ ] Input files staged: [list exact filenames and where to get them]
- [ ] Mapping/manifest files created: [list schema]
- [ ] Stage 1 executed and output verified
- [ ] Stage 2 executed and output verified
- [ ] ...
- [ ] Final outputs synced to remote storage
- [ ] Verification: [exact check that confirms success]
```

---

## Verification Before Finalising

Before writing the output file, run:

```bash
# Syntax-check every shell script referenced in the doc
bash -n "$TARGET_DIR/script.sh"

# List every file path mentioned in the draft and check existence
# Flag any that do not exist as [PATH NOT VERIFIED]
```

Cross-reference: every file path that appears in the output document must have been confirmed to exist in the filesystem, or be marked `[PATH NOT VERIFIED — created at runtime]`.

---

## Style Rules

- No em dashes. Use a colon, comma, or full stop instead.
- No filler or hedging. Every claim is specific.
- Assume a stateless AI reader with no prior knowledge of the project.
- Absolute paths wherever possible.
- Version every tool. If version unknown, write `[VERSION NOT SPECIFIED — assume latest stable]`.
- Do not omit steps that seem "obvious" (env activation, `cd`, `export`).
- Code blocks for every command.
- Do not reproduce full data files; headers and 3 rows maximum for manifests.
- Do not reproduce credential values; flag their variable names only.
