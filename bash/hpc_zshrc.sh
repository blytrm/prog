export ZSH="/home/a1864358/.oh-my-zsh"

zstyle ':omz:update' mode auto
zstyle ':omz:update' frequency 13
COMPLETION_WAITING_DOTS="%F{red}waiting...%f"
ENABLE_CORRECTION=true
HIST_STAMPS="mm/dd/yyyy"
ZSH_THEME="apple"

autoload -Uz compinit
compinit

plugins=(git zeza colorize colored-man-pages pip pyenv textmate themes conda-env conda copyfile copypath gcloud history rclone screen)

alias gitlazy='git add . && (git commit -m "updates + changes" || true) && git pull --rebase origin main && git push origin main'
# Project Shortcuts (Phoenix Specific)
alias cdb='cd /uofaresstor/sanders_lab/projects/billy'
alias cdh='cd /hpcfs/users/a1864358'
alias cds='cd /hpcfs/users/a1864358/sanders_lab'
alias stest='sbatch --test-only'
alias zz='zellij'
alias out='cat "$(ls -tr *.out | tail -n 1)"'
alias err='cat "$(ls -tr *.err | tail -n 1)"'
alias rmerr='rm -f $(ls -1tr *.err *.out 2>/dev/null | tail -n 2)'
dsp() { claude --dangerously-skip-permissions "$@"; }
alias ..='cd ..'
alias ...='cd ../..'
alias ....='cd ../../..'
alias -- -='cd -'

alias sq='squeue -u $USER'

# General Utilities
alias df='df -h'
alias du='du -h'
alias dud='du -d 1 -h'
alias duf='du -d 1 --inodes | sort -nr'
# inode/file-count breakdown per subdir (default: cwd); -xdev stays on one filesystem
finodes() {
  local base="${1:-.}"
  for d in "$base"/*/(N); do
    printf "%10s  %s\n" "$(find "$d" -xdev 2>/dev/null | wc -l)" "$d"
  done | sort -rn
  printf "%10s  %s\n" "$(find "$base" -xdev 2>/dev/null | wc -l)" "TOTAL($base)"
}
alias ip='curl -s ifconfig.me'
alias path='echo $PATH | tr ":" "\n"'
alias py='python3'
alias reload='exec zsh'
alias ltime='eza -l --sort=modified'
alias lsize='eza -l --sort=size --reverse'
compdef _files delta=git-diff

# Clipboard via OSC 52 (works in Cursor/SSH terminals; no xclip on login nodes)
clip() {
  local data b64
  data=$(cat)
  [[ -z $data ]] && return 0
  b64=$(printf '%s' "$data" | base64 -w0 2>/dev/null || printf '%s' "$data" | base64 | tr -d '\n')
  # BEL terminator; also print a final newline to stderr so the terminal recovers
  printf '\e]52;c;%s\a' "$b64"
  print -u2 "clip: copied ${#data} bytes"
}
# Re-run last useful command and copy its stdout
cpo() {
  (( ${+CPO_RUNNING} )) && return 1
  local CPO_RUNNING=1 cmd i
  for i in {1..30}; do
    cmd=$(fc -ln -$i -$i 2>/dev/null)
    cmd=${cmd##[[:space:]]#}
    cmd=${cmd%%[[:space:]]#}
    [[ -z $cmd ]] && continue
    case $cmd in
      cpo|clip|reload|exec\ zsh|pwd) continue ;;
      dsp|dsp\ *|claude|claude\ *) continue ;;
    esac
    print -u2 "cpo: re-running: $cmd"
    eval "$cmd" | tee /dev/stderr | clip
    return $?
  done
  print -u2 "cpo: no suitable previous command found (tip: cmd | clip)"
  return 1
}

csv2md() {
  python3 - "$@" <<'PY'
import csv, io, os, re, sys

def delim_for(path, sample):
    ext = os.path.splitext(path)[1].lower()
    if ext in {".tsv", ".tab"}:
        return "\t"
    if ext == ".csv":
        return ","
    try:
        return csv.Sniffer().sniff(sample, delimiters=",\t;|").delimiter
    except csv.Error:
        return "\t" if sample.count("\t") >= sample.count(",") else ","

def esc(s):
    s = s.strip()
    if re.fullmatch(r"'(\d+|\d+\+|<\d+)", s):
        s = s[1:]
    return s.replace("|", "\\|").replace("\n", " ")

def tables(text, delim, transpose=False):
    blocks, buf = [], []
    for line in text.splitlines():
        if line.strip() == "":
            if buf:
                blocks.append(buf)
                buf = []
        else:
            buf.append(line)
    if buf:
        blocks.append(buf)
    out = []
    for block in blocks:
        rows = list(csv.reader(block, delimiter=delim))
        rows = [[esc(c) for c in r] for r in rows if any(c.strip() for c in r)]
        if not rows:
            continue
        for r in rows:
            while r and r[-1] == "":
                r.pop()
        w = max(len(r) for r in rows)
        rows = [r + [""] * (w - len(r)) for r in rows]
        if transpose:
            rows = [list(col) for col in zip(*rows)]
            w = len(rows[0])
        md = ["| " + " | ".join(rows[0]) + " |",
              "| " + " | ".join("---" for _ in range(w)) + " |"]
        md += ["| " + " | ".join(r) + " |" for r in rows[1:]]
        out.append("\n".join(md))
    return "\n\n".join(out)

args = [a for a in sys.argv[1:] if a not in ("-t", "--transpose")]
transpose = len(args) != len(sys.argv[1:])
args = args or ["-"]
for path in args:
    raw = sys.stdin.read() if path == "-" else open(path, newline="").read()
    if raw.startswith("\ufeff"):
        raw = raw[1:]
    sample = "\n".join(raw.splitlines()[:20])
    print(tables(raw, delim_for(path, sample), transpose=transpose))
PY
}

# Nextflow Shortcuts (Very useful for HPC work)
alias nf='nextflow'
alias nfr='nextflow run'
alias nfc='nextflow clean -f'
alias nflog='cat .nextflow.log'
alias nfres='nextflow run -resume'

alias ll='eza -lh --icons --group-directories-first'
alias la='eza -lah --icons --group-directories-first'
alias lt='eza --tree --icons --group-directories-first'
alias ls='eza --icons --group-directories-first'
alias elt2='ell --tree --level=2'
alias elt3='ell --tree --level=3'

export PATH="$HOME/genomescope2.0:$PATH"
export PATH="$HOME/genomescope2.0:$PATH"
export PATH="/hpcfs/users/a1864358/sanders_lab/MERQURY.FK:$PATH"

if [ -f /etc/profile.d/lmod.sh ]; then
  source /etc/profile.d/lmod.sh
fi

# Ensure local bin is in path
export PATH="$HOME/bin:$HOME/.local/bin:$PATH"

# Load Oh My Zsh
source $ZSH/oh-my-zsh.sh

# Load Conda (The Phoenix version we set up earlier)
__conda_setup="$('/hpcfs/users/a1864358/miniconda/miniconda3/bin/conda' 'shell.zsh' 'hook' 2> /dev/null)"
if [ $? -eq 0 ]; then
    eval "$__conda_setup"
fi
unset __conda_setup
conda activate general

export XDG_CONFIG_HOME="/hpcfs/users/a1864358"
export PATH="$HOME/.local/bin:$PATH"
source $HOME/.oh-my-zsh/custom/plugins/syntax/fast-syntax-highlighting.plugin.zsh
eval "$(starship init zsh)"



# Added by Antigravity CLI installer
export PATH="/home/a1864358/.local/bin:$PATH"
