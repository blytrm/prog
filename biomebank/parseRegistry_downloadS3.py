#!/usr/bin/env python3

"""
download genomes from csv with:
  - one column = s3 URI
  - another column = TRUE
"""

import csv
import subprocess
from pathlib import Path


class S3Downloader:
    def __init__(self, csv_path: str, dest: str = "."):
        self.csv_path = Path(csv_path)
        self.dest = dest

    def s3_paths(self, only_passed: bool = True) -> list[str]:
        with self.csv_path.open(newline="") as f:
            return [
                row["s3_path"].strip()
                for row in csv.DictReader(f)
                if not only_passed or row["fastq_pass"].strip().upper() == "TRUE"
            ]

    def commands(self) -> list[list[str]]:
        return [["aws", "s3", "cp", p, self.dest + "/"] for p in self.s3_paths()]

if __name__ == "__main__":
    dl = S3Downloader("MobieSummary(dnaapler).csv", dest="genomes")
    Path(dl.dest).mkdir(parents=True, exist_ok=True)
    for cmd in dl.commands():
        subprocess.run(cmd, check=True)
