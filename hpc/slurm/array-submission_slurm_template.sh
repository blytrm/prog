#!/bin/bash
#SBATCH --job-name=array
#SBATCH --output=logs/job_%A_%a.out # job ID , array index
#SBATCH --error=logs/job_%A_%a.err
#SBATCH --array=1-10 # indicies 1-10
	#SBATCH --array 1-100%10 = 10 at a time


echo "this is task number ${SLURM_ARRAY_TASK_ID}"

# Define a list of parameters or files
SAMPLES=("sample_A" "sample_B" "sample_C" "sample_D")

# Use the task ID as an index for the Bash array
# Note: Bash arrays are 0-indexed, so ensure your SBATCH --array starts at 0
CURRENT_SAMPLE=${SAMPLES[$SLURM_ARRAY_TASK_ID]}

echo "Processing $CURRENT_SAMPLE"
./my_program --input "$CURRENT_SAMPLE"
