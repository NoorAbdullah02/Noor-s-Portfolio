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
      { title: "Test-time augmentation", text: "Each model sees the image and its horizontal flip" },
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
