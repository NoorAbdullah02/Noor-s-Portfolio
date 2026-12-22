# 🔬 BreastMNIST Ensemble Classifier

> IEEE CSDE 2026 paper — heterogeneous deep ensembles with test-time augmentation for breast-ultrasound classification, shipped as a live demo.

[![IEEE CSDE 2026](https://img.shields.io/badge/IEEE%20CSDE-2026%20Accepted-blue?style=for-the-badge)](https://csde2026.ieee.org/)
[![PyTorch](https://img.shields.io/badge/PyTorch-2.x-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white)](https://pytorch.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

**[Live demo](https://breastmnist-csde2026.vercel.app)** · **[Source](https://github.com/NoorAbdullah02/BrestMinist)**

## The problem

Breast ultrasound (BUS) is cheap and widely available, but it is also noisy: speckle, acoustic shadows and ambiguous lesion borders make single-model predictions unstable. A model that changes its answer when you re-train it is not a clinical tool.

## What I built

- **Heterogeneous 3-model ensemble** — ConvNeXt-Tiny plus two architecturally distinct backbones, so the members make *different* mistakes.
- **Test-time augmentation** — averaged predictions over augmented views instead of trusting one crop.
- **5-seed repeated evaluation** with mean ± SD, not a single lucky run.
- **Paired statistical testing** — McNemar tests with Holm correction and 1,000-resample bootstrap confidence intervals.
- **Full ablation study** — architecture choice, MixUp, and weighting strategy.
- **Deployed demo** — upload a scan and read the prediction in the browser.

## Results

| Metric | Value |
|---|---|
| Test AUC (ensemble + TTA) | **0.9541** |
| Test accuracy | **89.74%** |
| Accuracy SD across seeds | ±0.73% |
| AUC SD across seeds | ±0.0069 |
| Test set | 156 images (BreastMNIST, 224×224) |

The paper is deliberately honest about the small test set: the ensemble's accuracy gain is **not** statistically significant after Holm adjustment, while its AUC and seed-to-seed stability are. That distinction is reported explicitly rather than hidden.

## Stack

`PyTorch` · `MedMNIST v2 (BreastMNIST)` · `ConvNeXt` · `NumPy` · `SciPy` · `Vercel`

## Reproduce

```bash
git clone https://github.com/NoorAbdullah02/BrestMinist.git
cd BrestMinist
pip install -r requirements.txt
# see the reproduction guide in the repo for the exact seed-42 protocol
```
