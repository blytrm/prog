#!/usr/bin/env python3
"""Human-readable Slurm queue summary for the current user."""

# Filters to eligible Priority jobs in the same partition (ignores held/dependency-blocked/other-partition jobs).
# Shows running jobs in a separate === RUNNING === section with node, CPUs/RAM, and elapsed/limit time once they start.


import os
import subprocess
import sys
from collections import Counter


def run(cmd):
    p = subprocess.run(cmd, capture_output=True, text=True)
    return p.stdout.strip().splitlines()


def main():
    user = sys.argv[1] if len(sys.argv) > 1 else os.environ.get("USER", "")
    sep = "\t"
    fmt = sep.join(["%i", "%j", "%P", "%t", "%Q", "%C", "%m", "%M", "%l", "%S", "%R"])
    my_lines = run(["squeue", "-u", user, "--noheader", "-o", fmt])

    if not my_lines:
        print(f"No Slurm jobs in queue for {user}.")
        return

    # Parse own jobs
    jobs = []
    pd_partitions = set()
    for line in my_lines:
        parts = line.split(sep)
        if len(parts) < 11:
            continue
        job = {
            "id": parts[0].strip(),
            "name": parts[1].strip(),
            "part": parts[2].strip(),
            "state": parts[3].strip(),
            "prio": int(parts[4].strip()) if parts[4].strip().isdigit() else 0,
            "cpus": parts[5].strip(),
            "mem": parts[6].strip(),
            "elapsed": parts[7].strip(),
            "limit": parts[8].strip(),
            "start": parts[9].strip(),
            "reason": parts[10].strip(),
        }
        jobs.append(job)
        if job["state"] == "PD":
            pd_partitions.add(job["part"])

    # Fetch pending eligible jobs per relevant partition (one squeue call per partition)
    part_pd = {}
    for part in pd_partitions:
        lines = run([
            "squeue", "-p", part, "-t", "PD", "--noheader",
            "-o", "%Q\t%u\t%r",
        ])
        entries = []
        for l in lines:
            p = l.split("\t")
            if len(p) >= 3 and p[0].strip().isdigit():
                entries.append((int(p[0].strip()), p[1].strip(), p[2].strip()))
        part_pd[part] = entries

    running = [j for j in jobs if j["state"] == "R"]
    pending = [j for j in jobs if j["state"] == "PD"]
    other = [j for j in jobs if j["state"] not in ("R", "PD")]

    if running:
        print(f"=== RUNNING ({len(running)}) ===")
        for j in running:
            print(
                f"  {j['id']}  {j['name'][:26]:<26}  [{j['part']}]  "
                f"{j['cpus']}c/{j['mem']}  {j['elapsed']}/{j['limit']}  node={j['reason']}"
            )
        print()

    if pending:
        print(f"=== PENDING ({len(pending)}) ===")
        for j in pending:
            ahead_users = Counter()
            for prio, u, reason in part_pd.get(j["part"], []):
                if prio > j["prio"] and reason == "Priority" and u != user:
                    ahead_users[u] += 1

            n_users = len(ahead_users)
            n_jobs = sum(ahead_users.values())
            top3 = ", ".join(f"{u}:{c}" for u, c in ahead_users.most_common(3))
            top_str = f" (top: {top3})" if top3 else ""

            print(
                f"  {j['id']}  {j['name'][:26]:<26}  [{j['part']}]  "
                f"{j['cpus']}c/{j['mem']}/{j['limit']}"
            )
            print(
                f"    prio={j['prio']}  est_start={j['start']}  reason={j['reason']}"
            )
            print(
                f"    ahead: {n_users} users ({n_jobs} eligible jobs){top_str}"
            )
        print()

    if other:
        print(f"=== OTHER ({len(other)}) ===")
        for j in other:
            print(f"  {j['id']}  {j['name'][:26]:<26}  state={j['state']}  {j['reason']}")


if __name__ == "__main__":
    main()
