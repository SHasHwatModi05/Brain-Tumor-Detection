// ─── Tumor Classification Types ───────────────────────────────────────────────

export type TumorClass = 'glioma' | 'meningioma' | 'pituitary' | 'notumor'

export interface ClassProbability {
  label: TumorClass
  displayName: string
  probability: number
  percentage: number
}

export interface PredictionResult {
  predictedClass: TumorClass
  predictedLabel: string
  confidence: number
  probabilities: ClassProbability[]
  explanations: {
    gradcam: boolean
    lime: boolean
    shap: boolean
  }
  isDemoMode: boolean
  processedAt: string
  clinicalCaseId?: string
  metadata?: {
    patientId?: string
    caseNumber?: string
    sequence?: string
    ageSex?: string
    sliceThickness?: string
    fieldStrength?: string
    radiologicalFinding?: string
    lesionLocation?: string
  }
  customHeatmaps?: {
    gradcam?: string
    gradcampp?: string
    lime?: string
    shap?: string
  }
  modelUsed?: string
}

// ─── Upload State Types ────────────────────────────────────────────────────────

export interface UploadedFile {
  file: File
  previewUrl: string
  name: string
  size: number
  type: string
  width?: number
  height?: number
}

export interface UploadState {
  uploadedFile: UploadedFile | null
  isDragOver: boolean
  error: string | null
  isAnalyzing: boolean
}

// ─── Evaluation Metric Types ───────────────────────────────────────────────────

export interface ModelMetrics {
  accuracy: number
  precision: number
  recall: number
  f1Score: number
}

export interface ClassMetrics {
  label: string
  precision: number
  recall: number
  f1Score: number
  support: number
}

export interface ConfusionMatrixData {
  classes: string[]
  matrix: number[][]
}

export interface ModelEvaluation {
  modelName: string
  metrics: ModelMetrics
  classMetrics: ClassMetrics[]
  confusionMatrix: ConfusionMatrixData
  trainingHistory: TrainingEpoch[]
}

export interface TrainingEpoch {
  epoch: number
  trainAccuracy: number
  valAccuracy: number
  trainLoss: number
  valLoss: number
}

// ─── API Types (for future backend integration) ────────────────────────────────

export interface ApiPredictRequest {
  image: File
}

export interface ApiPredictResponse {
  predicted_class: TumorClass
  predicted_label: string
  confidence: number
  probabilities: Record<TumorClass, number>
  explanations_available: {
    gradcam: boolean
    lime: boolean
    shap: boolean
  }
}

export interface ApiHealthResponse {
  status: 'ok' | 'degraded' | 'down'
  model_loaded: boolean
  version: string
}

// ─── XAI Explanation Types ─────────────────────────────────────────────────────

export type ExplanationMethod = 'original' | 'gradcam' | 'lime' | 'shap'

export interface ExplanationTab {
  id: ExplanationMethod
  label: string
  shortDesc: string
  longDesc: string
  available: boolean
}
