#!/usr/bin/env bash
set -euo pipefail

# run antismash on x genomes parallel
# e.g., 4 genomes x 16 cpus = 64 cores

GENOME_DIR="${1:-genomes}"
RESULTS_DIR="${2:-results}"
JOBS="${JOBS:-8}"   # genomes analysed in parallel
CPUS="${CPUS:-8}"   # threads per antismash run


export RESULTS_DIR CPUS

run_antismash() {
  local f="$1"
  local name
  name="$(basename "${f%.*}")"
  antismash \
    --genefinding-tool prodigal \
    --cb-general --cb-knownclusters --cb-subclusters --asf --pfam2go --smcog-trees \
    -c "$CPUS" \
    --output-dir "$RESULTS_DIR/$name" \
    "$f" > "$RESULTS_DIR/$name.log" 2>&1
  echo "done: $name"
}
export -f run_antismash

mkdir -p "$RESULTS_DIR"
find "$GENOME_DIR" -maxdepth 1 \( -name '*.fna' -o -name '*.fasta' \) -print0 \
  | xargs -0 -P "$JOBS" -I{} bash -c 'run_antismash "$1"' _ {}
