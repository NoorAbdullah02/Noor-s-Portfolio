# 🧬 XAI-MedCrossNet++

> Tri-modal breast-cancer screening on VinDr-Mammo: images, radiomics and clinical metadata fused with cross-attention — and explained with Grad-CAM++ and SHAP.

[![PyTorch](https://img.shields.io/badge/PyTorch-2.0%2B-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white)](https://pytorch.org/)
[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

**[Source](https://github.com/NoorAbdullah02/cancer)**

## The problem

A mammogram alone is not how radiologists decide. They read the image, the quantitative texture features and the patient's history together. Most deep-learning papers throw away two of those three signals — and then cannot explain the prediction they do make.

## What I built

- **Three input modalities, one model**
  - 512×512 RGB mammograms through a pretrained **ConvNeXt-Tiny** backbone.
  - **107 IBSI PyRadiomics** texture/shape features.
  - Clinical metadata, projected into a **109-dim tabular vector** through a `109 → 512 → 256` MLP.
- **Multi-head cross-attention** (4 heads) — the image is the query; radiomics + clinical data are keys/values, so the model learns which tabular evidence matters for each scan.
- **Focal loss** (γ = 2.0) for class imbalance, plus **Monte Carlo dropout** (10 forward passes) for epistemic uncertainty.
- **Explainability built in** — **Grad-CAM++** heatmaps on the image branch and **SHAP** importance on the radiomics branch.
- **Checkpoint selection on validation AUC**, not on the test set.

## Why it matters

The output is not just "malignant / benign". It is a prediction with a heatmap showing *where* the model looked and a ranked list showing *which* radiomic features drove the score — the kind of evidence a clinician can argue with.

## Stack

`PyTorch` · `CUDA` · `PyRadiomics` · `SHAP` · `Grad-CAM++` · `NumPy` · `pandas`

## Run it

```bash
git clone https://github.com/NoorAbdullah02/cancer.git
cd cancer
pip install -r requirements.txt
python train.py   # dataset paths and hyper-parameters in the repo README
```
