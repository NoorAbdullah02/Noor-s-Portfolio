// Every fact and number here comes from the project's own repository README.
// Add only what is measured and documented there.

export const caseStudies = {
  "noor-drive": {
    project: "Noor Drive — Personal Cloud Vault",
    lead: "A personal cloud drive that keeps no files on its own server: uploads stream through memory into a private Telegram vault.",
    facts: [
      { value: "0 MB", label: "server disk used for files" },
      { value: "70+", label: "releases shipped" },
      { value: "5", label: "platforms: web, Android, Windows, macOS, Linux" },
    ],
    problem:
      "Cloud storage usually means a monthly plan, or a self-hosted server whose disk you keep paying for. Noor Drive asks whether one person can run a full drive without either.",
    pipeline: [
      { title: "Clients", text: "Next.js 15 web app and a Flutter app for Android and desktop" },
      { title: "API", text: "NestJS with passcode, JWT and TOTP two-factor sign-in" },
      { title: "Metadata", text: "Neon PostgreSQL through Prisma: folders, versions, shares" },
      { title: "Storage", text: "File chunks streamed to Telegram over MTProto" },
    ],
    highlights: {
      title: "What it does",
      items: [
        "Video seeking with HTTP 206 range requests, without downloading the whole file",
        "Share links with viewer or editor permission that expire after 60 days by default",
        "A locked vault, protected by biometrics or a PIN, that stays out of search and recent files",
        "WebDAV, so the drive mounts in Windows, macOS and Linux file managers",
        "Duplicate finder based on SHA-256 hashes",
      ],
    },
  },

  "breastmnist-ensemble": {
    project: "BreastMNIST Ensemble Classifier",
    lead: "Three different network families vote on a breast-ultrasound image, evaluated across five random seeds with paired significance tests.",
    facts: [
      { value: "0.954", label: "mean AUC over 5 seeds" },
      { value: "90.00%", label: "mean accuracy over 5 seeds" },
      { value: "156", label: "held-out test images" },
    ],
    problem:
      "Breast-ultrasound datasets are small and noisy, so a single training run can look better or worse by luck. The goal was a classifier whose results stay stable, reported honestly.",
    pipeline: [
      { title: "Input", text: "224×224 BreastMNIST images: 546 train, 78 validation, 156 test" },
      { title: "Three backbones", text: "ConvNeXt-Tiny, EfficientNetV2-S and Swin-Tiny, trained with MixUp" },
      { title: "Test-time augmentation", text: "Each model sees four views: original, horizontal flip, vertical flip and a 90° rotation" },
      { title: "Soft voting", text: "The three probabilities are averaged with equal weight" },
    ],
    table: {
      caption: "Mean ± SD over five seeds, with test-time augmentation",
      head: ["Model", "Accuracy", "AUC", "Sensitivity"],
      rows: [
        ["3-model ensemble", "90.00 ± 0.73%", "0.9541 ± 0.0069", "72.86 ± 3.19%"],
        ["EfficientNetV2-S", "89.74 ± 0.79%", "0.9316 ± 0.0063", "71.43 ± 2.92%"],
        ["ConvNeXt-Tiny", "89.49 ± 1.90%", "0.9234 ± 0.0232", "69.05 ± 10.10%"],
        ["Swin-Tiny", "88.72 ± 2.59%", "0.9366 ± 0.0125", "76.19 ± 4.76%"],
      ],
    },
    figures: [
      { src: "/images/case-studies/breast-roc.webp", width: 1400, height: 1196, caption: "ROC curves, primary seed" },
      { src: "/images/case-studies/breast-confusion.webp", width: 1400, height: 1060, caption: "Ensemble confusion matrix, primary seed" },
    ],
    highlights: {
      title: "What the numbers do and don't say",
      items: [
        "The ensemble has the highest mean AUC and a lower spread across seeds than ConvNeXt-Tiny or Swin-Tiny",
        "Its accuracy lead is not statistically significant (McNemar tests with Holm correction)",
        "Sensitivity to malignant cases is well below specificity",
        "Tested on one benchmark only. This is a research result, not a diagnostic tool",
      ],
    },
  },

  "mini-ddsm": {
    project: "Mini-DDSM Mammography Ensemble",
    lead: "A two-backbone ensemble for breast-cancer classification on mammograms, evaluated so that no patient appears in both training and test data.",
    facts: [
      { value: "0.891", label: "ROC-AUC, patient level" },
      { value: "2,417", label: "patient groups, 9,684 mammograms" },
      { value: "0", label: "patient groups shared between train and test" },
    ],
    problem:
      "Mini-DDSM holds several views per patient. If they are split between training and test sets, the model is partly tested on people it has already seen, and the score looks better than it should.",
    pipeline: [
      { title: "Audit", text: "Resolve patient IDs reused across classes and check for byte-identical images" },
      { title: "Preprocessing", text: "Otsu tissue mask, crop to the breast and resize to 512×512" },
      { title: "Two backbones", text: "EfficientNet-B4 and ConvNeXtV2-Tiny, each with four-view test-time augmentation" },
      { title: "Fusion", text: "Scores are averaged per patient, then across the two models with equal weight" },
    ],
    table: {
      caption: "Patient level, mean of three seeds, threshold 0.5",
      head: ["Model", "ROC-AUC", "PR-AUC", "Sensitivity", "Specificity"],
      rows: [
        ["Equal-average ensemble", "0.8912", "0.8304", "61.88%", "92.64%"],
        ["EfficientNet-B4", "0.8820", "0.8198", "65.15%", "89.92%"],
        ["ConvNeXtV2-Tiny", "0.8572", "0.7821", "55.17%", "91.15%"],
      ],
    },
    figures: [
      { src: "/images/case-studies/mini-ddsm-pipeline.webp", width: 1400, height: 543, caption: "Inference workflow from the paper" },
      { src: "/images/case-studies/mini-ddsm-site.webp", width: 900, height: 540, caption: "The companion website with the in-browser demo" },
    ],
    highlights: {
      title: "What the numbers do and don't say",
      items: [
        "At threshold 0.5 the ensemble misses many cancers; a threshold chosen on training data raises sensitivity to 78.75%",
        "EfficientNet-B4 alone is more sensitive than the ensemble at 0.5",
        "Platt scaling lowers the expected calibration error from 0.0745 to 0.0230",
        "Tested on one scanned-film dataset only. This is a research result, not a diagnostic tool",
      ],
    },
  },

  "gallstone-risk": {
    project: "Gallstone Risk Study",
    lead: "Predicting gallstone disease from clinical and laboratory data, with every preprocessing step kept inside the training folds.",
    facts: [
      { value: "0.890", label: "mean outer-fold ROC-AUC" },
      { value: "81.98%", label: "mean outer-fold accuracy" },
      { value: "319", label: "patients, 38 features" },
    ],
    problem:
      "On a small clinical dataset, fitting imputation, clipping, scaling or feature selection on all the data before cross-validation makes the model look better than it is.",
    pipeline: [
      { title: "Data", text: "UCI Gallstone dataset: 319 patients, 38 clinical and laboratory features" },
      { title: "Fold-local preprocessing", text: "Feature engineering, clipping, imputation, scaling and selection fit on training data only" },
      { title: "Nested cross-validation", text: "10 outer folds from two seeds; 18 candidate configurations chosen by 3-fold inner validation" },
      { title: "App", text: "FastAPI backend and Next.js dashboard with an interactive predictor" },
    ],
    table: {
      caption: "Mean over 10 held-out outer folds, regularized logistic regression (C=0.1)",
      head: ["Metric", "Value"],
      rows: [
        ["ROC-AUC", "0.8897 ± 0.0473"],
        ["Accuracy", "81.98%"],
        ["Sensitivity", "77.22%"],
        ["Specificity", "86.96%"],
        ["Brier score", "0.1252"],
      ],
    },
    figures: [
      { src: "/images/case-studies/gallstone-roc.webp", width: 1400, height: 1167, caption: "ROC curve, seed 42" },
      { src: "/images/case-studies/gallstone-calibration.webp", width: 1400, height: 1167, caption: "Calibration, seed 42" },
    ],
    highlights: {
      title: "What the numbers do and don't say",
      items: [
        "Logistic regression was selected in all 10 outer folds, over SVM and tree ensembles",
        "The dataset had been examined before, so these results are exploratory rather than confirmatory",
        "Not externally validated, and not for diagnosis",
      ],
    },
  },

  "xai-medcrossnet": {
    project: "XAI-MedCrossNet++ (Breast Cancer Classification)",
    lead: "A model that reads a mammogram together with radiomic and clinical features, and shows what it looked at.",
    facts: [
      { value: "3", label: "input modalities" },
      { value: "107", label: "PyRadiomics features" },
      { value: "5-fold", label: "patient-grouped cross-validation" },
    ],
    problem:
      "An image-only model ignores the measurements and patient details that sit next to a mammogram, and gives no reason for its answer.",
    pipeline: [
      { title: "Image branch", text: "512×512 mammogram through a pretrained ConvNeXt-Tiny" },
      { title: "Tabular branch", text: "107 radiomic and 2 clinical features through an MLP" },
      { title: "Cross-attention", text: "The image features query the tabular features with 4 heads" },
      { title: "Output", text: "Class prediction, uncertainty from Monte Carlo dropout, Grad-CAM++ and SHAP" },
    ],
    highlights: {
      title: "Design choices",
      items: [
        "Folds are grouped by patient, so no patient appears in both training and validation",
        "Focal loss to handle class imbalance",
        "A lower learning rate for the pretrained backbone than for the new fusion layers",
        "Built on the VinDr-Mammo dataset",
      ],
    },
  },

  "plant-disease": {
    project: "Plant Disease Recognition Across Three Datasets",
    lead: "How well do leaf-disease models trained on lab photographs work outdoors, and how much local data closes the gap?",
    facts: [
      { value: "230", label: "documented training runs" },
      { value: "99.33%", label: "Macro-F1 on lab images" },
      { value: "91.55%", label: "Macro-F1 on coffee leaves" },
    ],
    problem:
      "Six ImageNet-pretrained networks all reach 97.9–99.0 Macro-F1 on PlantVillage lab photographs, but only 52–67 on orchard photographs without fine-tuning.",
    pipeline: [
      { title: "Three datasets", text: "PlantVillage (lab), Plant Pathology 2020 (orchard), BRACOL (coffee)" },
      { title: "Fixed splits", text: "Stratified with one seed; test images never used for training or selection" },
      { title: "Studies", text: "Backbones, ablations, training-set size and fine-tuning" },
      { title: "Joint model", text: "One ConvNeXt-Small over 43 classes from all training splits" },
    ],
    table: {
      caption: "The joint model on three held-out test sets",
      head: ["Test set", "Images", "Macro-F1", "Accuracy"],
      rows: [
        ["PlantVillage (lab)", "10,858", "99.33%", "99.57%"],
        ["Plant Pathology 2020 (orchard)", "345", "98.80%", "98.84%"],
        ["BRACOL (coffee)", "268", "91.55%", "93.66%"],
      ],
    },
    figures: [
      { src: "/images/case-studies/plant-lab-vs-orchard.webp", width: 790, height: 581, caption: "The same disease in the lab and in an orchard" },
      { src: "/images/case-studies/plant-training-size.webp", width: 840, height: 398, caption: "Effect of training-set size" },
    ],
    highlights: {
      title: "Findings",
      items: [
        "117 labelled orchard images raise Macro-F1 there from 60.4 to 92.4",
        "PlantVillage pre-training helps when target data is scarce, and makes no difference with the full target split",
        "Training for 30 epochs instead of 15 shrinks the apparent pre-training gap from 7.31 to 2.61 points",
        "Augmentation changes lab scores by less than one point",
      ],
    },
  },
};

export const caseStudySlug = (projectTitle) =>
  Object.keys(caseStudies).find((slug) => caseStudies[slug].project === projectTitle);
