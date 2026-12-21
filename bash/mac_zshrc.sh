export ZSH="$HOME/.oh-my-zsh"

autoload -Uz compinit
compinit

zstyle ':omz:update' mode auto      # update automatically without asking
zstyle ':omz:update' frequency 13

COMPLETION_WAITING_DOTS="%F{red}waiting...%f"
ENABLE_CORRECTION=true
HIST_STAMPS="mm/dd/yyyy"

plugins=(git eza sublime colorize colored-man-pages pip pyenv brew textmate themes conda-env conda copyfile copypath gcloud history rclone screen web-search fast-syntax-highlighting direnv zeza)
ZSH_THEME="gnzh"


alias elt2='ell --tree --level=2'
alias elt3='ell --tree --level=3'
alias gitlazy='git add . && (git commit -m "updates + changes" || true) && git pull --rebase origin main && git push origin main'
alias vvv="cd '/Users/billytrim/Library/CloudStorage/GoogleDrive-13billy.trim13@gmail.com/My Drive/vault'"
alias goog="cd /Users/billytrim/Library/CloudStorage/GoogleDrive-13billy.trim13@gmail.com"
alias zz='zellij'
alias bt='cd /Volumes/比利修剪-hard'
alias df='df -h'
alias du='du -h'
alias dud='du -d 1 -h'
alias duf='du -sh *'
cheat() { command curl -sk "https://cheat.sh/$1"; }
alias weather='curl wttr.in/Adelaide'
alias ll='eza -lh --icons --group-directories-first --git'
alias la='eza -lah --icons --group-directories-first --git'
alias lt='eza --tree --icons --group-directories-first'
alias e='eza --git --icons --group --group-directories-first --sort=name'
alias el='e -lh --no-user'
alias ell='e -lagh'
alias et='el --tree'
alias elt='ell --tree'
alias lsize='eza -l --sort=size --reverse'
alias ls='eza --icons --group-directories-first'
alias ltime='eza -l --sort=modified'
alias l.='eza -d .*'
alias ..='cd ..'
alias -- -='cd -'
alias ...='cd ../..'
alias ....='cd ../../..'
alias .....='cd ../../../..'
alias ip='curl -s ifconfig.me'
alias localip='ipconfig getifaddr en0'
alias ping='ping -c 5'
alias py='python3'
alias pip='pip3'
alias path='echo $PATH | tr ":" "\n"'
alias reload='exec zsh'
alias nf='nextflow'
alias nfr='nextflow run'
alias nfc='nextflow clean -f'
alias nflog='cat .nextflow.log'
alias nfwc='rm -f .nextflow* work/ results/'
alias nfres='nextflow run -resume'
alias dsp='claude --dangerously-skip-permissions'
alias phx="ssh a1864358@phoenix-login1.adelaide.edu.au"
alias phx2="ssh a1864358@phoenix-login2.adelaide.edu.au"
compdef _files delta=git-diff

[[ -s "/opt/homebrew/etc/grc.zsh" ]] && source /opt/homebrew/etc/grc.zsh




__conda_setup="$('/Users/billytrim/miniconda3/bin/conda' 'shell.zsh' 'hook' 2> /dev/null)"
if [ $? -eq 0 ]; then
    eval "$__conda_setup"
else
    if [ -f "/Users/billytrim/miniconda3/etc/profile.d/conda.sh" ]; then
        . "/Users/billytrim/miniconda3/etc/profile.d/conda.sh"
    else
        export PATH="/Users/billytrim/miniconda3/bin:$PATH"
    fi
fi
unset __conda_setup
conda activate genom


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

def tables(text, delim):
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
        md = ["| " + " | ".join(rows[0]) + " |",
              "| " + " | ".join("---" for _ in range(w)) + " |"]
        md += ["| " + " | ".join(r) + " |" for r in rows[1:]]
        out.append("\n".join(md))
    return "\n\n".join(out)

args = sys.argv[1:] or ["-"]
chunks = []
for path in args:
    raw = sys.stdin.read() if path == "-" else open(path, newline="").read()
    if raw.startswith("\ufeff"):
        raw = raw[1:]
    sample = "\n".join(raw.splitlines()[:20])
    print(tables(raw, delim_for(path, sample)))
PY
}

export CURL_CA_BUNDLE="/Users/billytrim/miniconda3/ssl/cacert.pem"

export PATH="$PATH:/Users/billytrim/.local/bin"

export PATH="/opt/homebrew/opt/openjdk/bin:$PATH"


export PATH="$HOME/bin:$PATH"

source $ZSH/oh-my-zsh.sh
fpath=(~/.zsh.d/ $fpath)

# >>> Added by Spyder >>>
alias uninstall-spyder=/Users/billytrim/Library/spyder-6/uninstall-spyder.sh
# <<< Added by Spyder <<<


export FPATH="/Users/billytrim/completions/zsh:$FPATH"
eval "$(starship init zsh)"
export JAVA_HOME="/Library/Java/JavaVirtualMachines/temurin-26.jdk/Contents/Home"
export PATH="$JAVA_HOME/bin:$PATH"
xdg-user-dir() { echo "$HOME/${1^}"; }
xdg-user-dir() { echo "$HOME/$1"; }
xcolor() { echo "#ffffff"; }

export BAT_THEME="GitHub"
export BAT_THEME="Dracula"
