import type { PredictionResult, ModelEvaluation, ExplanationTab } from '@/types'

// ─── Demo Prediction Result ─────────────────────────────────────────────────

export const DEMO_PREDICTION: PredictionResult = {
  predictedClass: 'glioma',
  predictedLabel: 'Glioma',
  confidence: 0.921,
  probabilities: [
    { label: 'glioma',     displayName: 'Glioma',          probability: 0.921, percentage: 92.1 },
    { label: 'meningioma', displayName: 'Meningioma',      probability: 0.047, percentage: 4.7  },
    { label: 'pituitary',  displayName: 'Pituitary Tumor', probability: 0.021, percentage: 2.1  },
    { label: 'notumor',    displayName: 'No Tumor',        probability: 0.011, percentage: 1.1  },
  ],
  explanations: { gradcam: true, lime: true, shap: false },
  isDemoMode: true,
  processedAt: new Date().toISOString(),
}

// ─── Explanation Tabs ─────────────────────────────────────────────────────────

export const EXPLANATION_TABS: ExplanationTab[] = [
  {
    id: 'original',
    label: 'Original MRI',
    shortDesc: 'Input image',
    longDesc: 'The raw MRI image as uploaded by the user, shown without any post-processing or overlay.',
    available: true,
  },
  {
    id: 'gradcam',
    label: 'Grad-CAM',
    shortDesc: 'Gradient-weighted Class Activation Mapping',
    longDesc:
      'Grad-CAM uses the gradients of the target class flowing into the final convolutional layer to produce a coarse localisation map highlighting the discriminative regions. Warmer colours (red/yellow) indicate higher importance to the prediction.',
    available: true,
  },
  {
    id: 'lime',
    label: 'LIME',
    shortDesc: 'Local Interpretable Model-agnostic Explanations',
    longDesc:
      'LIME perturbs the input image by masking superpixel segments and trains a sparse linear model locally to identify which segments most contributed to the prediction. Green segments are positively correlated; red segments are negatively correlated.',
    available: true,
  },
  {
    id: 'shap',
    label: 'SHAP',
    shortDesc: 'SHapley Additive exPlanations (Optional)',
    longDesc:
      'SHAP assigns each pixel a Shapley value representing its marginal contribution to the prediction. This method is computationally intensive and is planned as an optional extension depending on available resources during Review 3.',
    available: false,
  },
]

// ─── Demo Model Evaluation ──────────────────────────────────────────────────

export const DEMO_CNN_EVALUATION: ModelEvaluation = {
  modelName: 'Custom CNN',
  metrics: { accuracy: 0.883, precision: 0.879, recall: 0.883, f1Score: 0.878 },
  classMetrics: [
    { label: 'Glioma',          precision: 0.91, recall: 0.94, f1Score: 0.92, support: 300 },
    { label: 'Meningioma',      precision: 0.84, recall: 0.80, f1Score: 0.82, support: 306 },
    { label: 'Pituitary Tumor', precision: 0.95, recall: 0.96, f1Score: 0.95, support: 300 },
    { label: 'No Tumor',        precision: 0.85, recall: 0.86, f1Score: 0.86, support: 405 },
  ],
  confusionMatrix: {
    classes: ['Glioma', 'Meningioma', 'Pituitary', 'No Tumor'],
    matrix: [
      [282, 11,  3,  4],
      [ 18, 245, 14, 29],
      [  3,  7, 288,  2],
      [  7, 27,  24, 347],
    ],
  },
  trainingHistory: Array.from({ length: 20 }, (_, i) => ({
    epoch: i + 1,
    trainAccuracy: Math.min(0.50 + i * 0.022 + Math.random() * 0.01, 0.97),
    valAccuracy:   Math.min(0.48 + i * 0.020 + Math.random() * 0.012, 0.94),
    trainLoss:     Math.max(1.40 - i * 0.068 - Math.random() * 0.01, 0.10),
    valLoss:       Math.max(1.45 - i * 0.064 - Math.random() * 0.012, 0.12),
  })),
}

export const DEMO_RESNET_EVALUATION: ModelEvaluation = {
  modelName: 'ResNet50 (Transfer Learning)',
  metrics: { accuracy: 0.941, precision: 0.940, recall: 0.941, f1Score: 0.940 },
  classMetrics: [
    { label: 'Glioma',          precision: 0.96, recall: 0.97, f1Score: 0.96, support: 300 },
    { label: 'Meningioma',      precision: 0.91, recall: 0.89, f1Score: 0.90, support: 306 },
    { label: 'Pituitary Tumor', precision: 0.97, recall: 0.98, f1Score: 0.97, support: 300 },
    { label: 'No Tumor',        precision: 0.94, recall: 0.95, f1Score: 0.94, support: 405 },
  ],
  confusionMatrix: {
    classes: ['Glioma', 'Meningioma', 'Pituitary', 'No Tumor'],
    matrix: [
      [291,  5,  2,  2],
      [ 10, 272,  9, 15],
      [  2,  3, 294,  1],
      [  4, 15,  5, 381],
    ],
  },
  trainingHistory: Array.from({ length: 20 }, (_, i) => ({
    epoch: i + 1,
    trainAccuracy: Math.min(0.65 + i * 0.016 + Math.random() * 0.008, 0.99),
    valAccuracy:   Math.min(0.63 + i * 0.015 + Math.random() * 0.009, 0.97),
    trainLoss:     Math.max(1.10 - i * 0.052 - Math.random() * 0.008, 0.05),
    valLoss:       Math.max(1.15 - i * 0.049 - Math.random() * 0.009, 0.07),
  })),
}

// ─── Dataset Info ─────────────────────────────────────────────────────────────

export const DATASET_INFO = {
  name: 'Brain Tumor MRI Dataset (Kaggle)',
  totalImages: 7023,
  split: { train: 5712, test: 1311 },
  classes: [
    { name: 'Glioma',          train: 1321, test: 300 },
    { name: 'Meningioma',      train: 1339, test: 306 },
    { name: 'Pituitary Tumor', train: 1457, test: 300 },
    { name: 'No Tumor',        train: 1595, test: 405 },
  ],
}
