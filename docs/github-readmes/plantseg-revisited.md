# 🌿 Revisiting the PlantSeg Benchmark

> A leakage-free protocol and a single-disease prior for in-the-wild multiclass plant-disease segmentation — and a corrected leaderboard for PlantSeg v7.

[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white)](https://pytorch.org/)
[![Paper](https://img.shields.io/badge/Paper-LaTeX%20draft-4B5563?style=for-the-badge)](paper/latex/main.pdf)

**[Source](https://github.com/NoorAbdullah02/plantseg-revisited)** · **[Paper draft](paper/latex/main.pdf)**

## Headline result

| | mIoU | mAcc |
|---|---:|---:|
| Published best (ConvNeXt-L, Wei et al. 2026) | 46.24 | 59.97 |
| Our reproduced baseline (3 seeds, no TTA) | 45.97 ± 0.16 | 59.97 ± 0.87 |
| **Ours (3 seeds, + TTA)** | **48.42 ± 0.33** | **62.63 ± 1.24** |

Locked, single-pass test evaluation. Full tables in [`results/tables/paper_tables.md`](results/tables/paper_tables.md).

## The problem

PlantSeg v7 is the standard in-the-wild plant-disease segmentation benchmark — 7,774 field images, 115 diseases, 34 crops. But the benchmark leaks: the official training config validates on the **test** split, **230 of 1,561 test images (14.7%)** duplicate a train/val image (some with conflicting labels), and **17 images** are misaligned with their masks under a loader that ignores EXIF rotation. Reported gains can be an artefact of the split.

## What I built

1. **A dataset audit** — duplicates, label conflicts and mask misalignment, all documented in [`results/audit/dataset_audit.md`](results/audit/dataset_audit.md).
2. **A leakage-free protocol** — validation-only model selection under a rule fixed *before* any test result is seen, one locked test evaluation, three seeds, and a duplicate-free test score.
3. **A single-disease prior** — every PlantSeg mask contains exactly one disease, so I add an image-level disease-classification head and a pixel-relabelling rule at inference. It improves both mIoU and mAcc with statistical support, transfers to a second backbone, and the gain decomposes mostly into **correcting disease identity** rather than lesion localisation.
4. **A corrected leaderboard**, ablations, robustness checks, cross-dataset transfer to RiceSeg-5932 and **Seg-Grad-CAM** explainability.

## Repository layout

```text
src/        training, evaluation, model, loss and dataset code
scripts/    audit, figure/table generation, orchestration
configs/    YAML for every run (A0-A5 ablations, B1-B3 leaderboard)
tests/      pytest unit tests (metrics, loader, model, losses)
results/    audit outputs, locked test results, paper tables
paper/      LaTeX source and compiled PDF
```

## Stack

`PyTorch` · `Segmentation models` · `PlantSeg v7` · `RiceSeg-5932` · `pytest` · `LaTeX`

## Reproduce

```bash
git clone https://github.com/NoorAbdullah02/plantseg-revisited.git
cd plantseg-revisited
pip install -r requirements.txt
bash scripts/chain_eval.sh   # see configs/ for the exact locked protocol
```
