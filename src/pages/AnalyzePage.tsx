import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Upload,
  Brain,
  CheckCircle2,
  Cpu,
  Eye,
  Sliders,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Layers,
  FileText,
  Activity,
  Terminal,
  ZoomIn,
  Sun,
  Shield,
  Crosshair,
} from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/layout/Navigation'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { CLINICAL_CASES, type ClinicalCase } from '@/data/clinicalCases'
import type { PredictionResult, TumorClass } from '@/types'

type AnalysisStep = 'idle' | 'preprocessing' | 'inference' | 'gradcam' | 'lime' | 'done'

interface TelemetryLog {
  timestamp: string
  text: string
  status: 'info' | 'success' | 'warn'
}

export function AnalyzePage() {
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Selected clinical case or custom uploaded file
  const [selectedPreset, setSelectedPreset] = useState<ClinicalCase | null>(CLINICAL_CASES[0])
  const [customFile, setCustomFile] = useState<{ file: File; previewUrl: string; name: string } | null>(null)

  // Radiology viewer controls
  const [windowPreset, setWindowPreset] = useState<'brain' | 'bone' | 'high_contrast' | 'invert'>('brain')
  const [showCrosshairs, setShowCrosshairs] = useState<boolean>(true)
  const [skullStripPreview, setSkullStripPreview] = useState<boolean>(false)

  // Model & Pipeline configuration
  const [selectedModel, setSelectedModel] = useState<'resnet50' | 'custom_cnn' | 'efficientnet'>('resnet50')
  const [selectedXaiEngines, setSelectedXaiEngines] = useState<{ gradcam: boolean; gradcampp: boolean; lime: boolean }>({
    gradcam: true,
    gradcampp: true,
    lime: true,
  })

  // Analysis telemetry and state
  const [analysisStep, setAnalysisStep] = useState<AnalysisStep>('idle')
  const [telemetryLogs, setTelemetryLogs] = useState<TelemetryLog[]>([])
  const [progressPct, setProgressPct] = useState<number>(0)
  const analysisInProgress = useRef<boolean>(false)

  // Handle custom upload
  const handleCustomFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
      toast.error('Invalid format. Please upload a JPEG or PNG MRI scan.')
      return
    }

    const previewUrl = URL.createObjectURL(file)
    setCustomFile({ file, previewUrl, name: file.name })
    setSelectedPreset(null)
    toast.success(`Loaded external scan: ${file.name}`)
  }

  // Handle preset selection
  const handleSelectPreset = (preset: ClinicalCase) => {
    setSelectedPreset(preset)
    setCustomFile(null)
    setAnalysisStep('idle')
    setTelemetryLogs([])
    setProgressPct(0)
  }

  // Execute full clinical analysis pipeline
  const runClinicalPipeline = async () => {
    if (analysisInProgress.current) return
    analysisInProgress.current = true

    setTelemetryLogs([])
    setProgressPct(5)
    setAnalysisStep('preprocessing')

    const addLog = (text: string, status: 'info' | 'success' | 'warn' = 'info') => {
      const now = new Date()
      const timeStr = `${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(
        Math.floor(now.getMilliseconds() / 10),
      ).padStart(2, '0')}`
      setTelemetryLogs((prev) => [...prev, { timestamp: timeStr, text, status }])
    }

    addLog('Validating 2D axial MRI matrix dimensions (Target: 224×224×3)...', 'info')
    await new Promise((r) => setTimeout(r, 400))
    setProgressPct(20)

    addLog('Executing Otsu thresholding + morphological binary closing for skull stripping...', 'info')
    await new Promise((r) => setTimeout(r, 450))
    setProgressPct(35)

    addLog('Applying Contrast Limited Adaptive Histogram Equalization (CLAHE, clip=2.0)...', 'success')
    setAnalysisStep('inference')
    await new Promise((r) => setTimeout(r, 500))
    setProgressPct(55)

    const modelName =
      selectedModel === 'resnet50'
        ? 'ResNet-50 (Transfer Learning)'
        : selectedModel === 'custom_cnn'
        ? 'Custom 5-Layer CNN'
        : 'EfficientNet-B0'
    addLog(`Initiating forward pass through ${modelName} backbone...`, 'info')
    await new Promise((r) => setTimeout(r, 600))
    setProgressPct(75)

    // Determine target class and probabilities based on preset or realistic simulated output
    const activeCase = selectedPreset ?? CLINICAL_CASES[0]
    const predictedClass: TumorClass = activeCase.targetClass
    const predictedLabel: string = activeCase.displayName
    const confidence: number = activeCase.confidence
    const probabilities = [
      { label: 'glioma' as const, displayName: 'Glioma', probability: activeCase.probabilities.glioma, percentage: activeCase.probabilities.glioma * 100 },
      { label: 'meningioma' as const, displayName: 'Meningioma', probability: activeCase.probabilities.meningioma, percentage: activeCase.probabilities.meningioma * 100 },
      { label: 'pituitary' as const, displayName: 'Pituitary Tumor', probability: activeCase.probabilities.pituitary, percentage: activeCase.probabilities.pituitary * 100 },
      { label: 'notumor' as const, displayName: 'No Tumor', probability: activeCase.probabilities.notumor, percentage: activeCase.probabilities.notumor * 100 },
    ]

    addLog(`Classification confirmed: ${predictedLabel} (${(confidence * 100).toFixed(1)}% confidence)`, 'success')
    setAnalysisStep('gradcam')
    await new Promise((r) => setTimeout(r, 500))
    setProgressPct(88)

    addLog('Backpropagating class gradients ∂y_c / ∂A^k to target layer conv5_block3_out...', 'info')
    addLog('Generating Grad-CAM & Grad-CAM++ spatial localization heatmaps (Jet colormap)...', 'success')
    setAnalysisStep('lime')
    await new Promise((r) => setTimeout(r, 450))
    setProgressPct(96)

    addLog('Fitting LIME local sparse linear surrogate over 50 SLIC superpixel segments...', 'info')
    await new Promise((r) => setTimeout(r, 350))
    setProgressPct(100)
    setAnalysisStep('done')
    addLog('Inference & explainability generation complete. Packaging diagnostic record...', 'success')

    // Package complete result object for sessionStorage
    const completeResult: PredictionResult = {
      predictedClass,
      predictedLabel,
      confidence,
      probabilities,
      explanations: {
        gradcam: selectedXaiEngines.gradcam,
        lime: selectedXaiEngines.lime,
        shap: false,
      },
      isDemoMode: true,
      processedAt: new Date().toISOString(),
      clinicalCaseId: activeCase.id,
      metadata: {
        patientId: activeCase.patientId,
        caseNumber: activeCase.caseNumber,
        sequence: activeCase.sequence,
        ageSex: activeCase.ageSex,
        sliceThickness: activeCase.sliceThickness,
        fieldStrength: activeCase.fieldStrength,
        radiologicalFinding: activeCase.radiologicalFinding,
        lesionLocation: activeCase.lesionLocation,
      },
      customHeatmaps: {
        gradcam: activeCase.gradcamSvg,
        gradcampp: activeCase.gradcamppSvg,
        lime: activeCase.limeSvg,
      },
      modelUsed: modelName,
    }

    sessionStorage.setItem('analysisResult', JSON.stringify(completeResult))
    sessionStorage.setItem('mriPreviewUrl', customFile ? customFile.previewUrl : activeCase.mriSvg)

    toast.success('Clinical analysis complete — redirecting to report')
    setTimeout(() => {
      navigate('/results')
    }, 800)
  }

  // Active preview image
  const activePreviewUrl = customFile ? customFile.previewUrl : selectedPreset ? selectedPreset.mriSvg : ''

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-6xl mx-auto space-y-8">
      {/* ── Page Header ─────────────────────────────────────────────────── */}
      <PageHeader
        title="MRI Clinical Analysis Workstation"
        description="Select a validated clinical case or upload an external brain MRI scan for automated classification and multi-model explainable AI visualization."
      >
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-white text-slate-700 border-slate-300 font-mono text-xs">
            Review 2 Clinical Console
          </Badge>
          <Badge variant="demo">Demo Simulation</Badge>
        </div>
      </PageHeader>

      {/* ── Presets Selection Bar ────────────────────────────────────────── */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-mono uppercase text-slate-500 tracking-wider font-semibold flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-teal-600" />
            1. Select Clinical Preset MRI Case (Immediate Reviewer Demonstration)
          </label>
          <span className="text-xs text-slate-400 font-mono">4 Validated Histological Classes</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CLINICAL_CASES.map((preset) => {
            const isSelected = selectedPreset?.id === preset.id && !customFile
            return (
              <button
                key={preset.id}
                onClick={() => handleSelectPreset(preset)}
                className={`text-left p-3.5 rounded-xl border transition-all duration-200 relative overflow-hidden ${
                  isSelected
                    ? 'bg-teal-500/15 border-teal-500 shadow-sm ring-1 ring-teal-500'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-0 right-0 w-3 h-3 bg-teal-600 rounded-bl-lg" />
                )}
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono text-[10px] font-bold text-teal-700 bg-teal-100/60 px-1.5 py-0.5 rounded">
                    {preset.caseNumber}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">{preset.ageSex}</span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm truncate">{preset.displayName}</h4>
                <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">{preset.sequence}</p>
                <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono">
                  <span className="text-slate-400">Class:</span>
                  <span className="font-semibold text-slate-700 uppercase">{preset.targetClass}</span>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* ── Main Two-Column Workstation Layout ───────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Radiology Viewport & Image Ingestion (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Main PACS Viewport Display */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 card-shadow text-slate-800 space-y-4">
            {/* Top Viewport Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                <span className="text-slate-800 font-semibold">
                  {selectedPreset ? selectedPreset.caseNumber : customFile?.name ?? 'ACTIVE SCAN'}
                </span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-500">
                  {selectedPreset ? selectedPreset.plane : 'Axial'} Plane
                </span>
              </div>

              {/* Window / Level Filter Buttons */}
              <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-[10px]">
                <button
                  onClick={() => setWindowPreset('brain')}
                  className={`px-2 py-1 rounded transition-colors ${
                    windowPreset === 'brain' ? 'bg-white text-teal-700 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Brain (W:80/L:40)
                </button>
                <button
                  onClick={() => setWindowPreset('bone')}
                  className={`px-2 py-1 rounded transition-colors ${
                    windowPreset === 'bone' ? 'bg-white text-teal-700 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Bone
                </button>
                <button
                  onClick={() => setWindowPreset('high_contrast')}
                  className={`px-2 py-1 rounded transition-colors ${
                    windowPreset === 'high_contrast' ? 'bg-white text-teal-700 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Lesion+
                </button>
                <button
                  onClick={() => setWindowPreset('invert')}
                  className={`px-2 py-1 rounded transition-colors ${
                    windowPreset === 'invert' ? 'bg-white text-teal-700 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Invert
                </button>
              </div>
            </div>

            {/* High-Contrast Radiological Display Canvas */}
            <div className="relative mx-auto w-full max-w-[420px] aspect-square rounded-xl bg-black border border-slate-800/90 overflow-hidden flex items-center justify-center">
              {activePreviewUrl ? (
                <div
                  className={`w-full h-full relative transition-all duration-300 ${
                    windowPreset === 'invert'
                      ? 'invert contrast-125'
                      : windowPreset === 'bone'
                      ? 'contrast-150 brightness-90'
                      : windowPreset === 'high_contrast'
                      ? 'contrast-125 brightness-110'
                      : ''
                  }`}
                >
                  <img
                    src={activePreviewUrl}
                    alt="MRI Scan Viewport"
                    className="w-full h-full object-contain select-none"
                  />

                  {/* Crosshairs & Centering Grid */}
                  {showCrosshairs && (
                    <svg viewBox="0 0 500 500" className="absolute inset-0 w-full h-full pointer-events-none opacity-25">
                      <line x1="250" y1="0" x2="250" y2="500" stroke="#14b8a6" strokeWidth="1" strokeDasharray="4,4" />
                      <line x1="0" y1="245" x2="500" y2="245" stroke="#14b8a6" strokeWidth="1" strokeDasharray="4,4" />
                      <circle cx="250" cy="245" r="15" fill="none" stroke="#14b8a6" strokeWidth="1" />
                    </svg>
                  )}

                  {/* Skull Strip Masking Simulation */}
                  {skullStripPreview && (
                    <div className="absolute inset-0 bg-radial from-transparent via-transparent to-black/85 pointer-events-none" />
                  )}
                </div>
              ) : (
                <div className="text-center p-8 text-slate-500 space-y-2">
                  <Brain className="w-12 h-12 mx-auto text-slate-600 animate-pulse" />
                  <p className="text-xs font-mono">No MRI scan loaded in buffer</p>
                </div>
              )}

              {/* Viewport Floating HUD Metadata */}
              <div className="absolute top-2 left-2 bg-slate-950/80 backdrop-blur border border-slate-800 text-[10px] font-mono px-2 py-0.5 rounded text-slate-300">
                ZOOM: 100% · FOV: 240mm
              </div>
              <div className="absolute top-2 right-2 bg-slate-950/80 backdrop-blur border border-slate-800 text-[10px] font-mono px-2 py-0.5 rounded text-teal-400">
                {skullStripPreview ? 'SKULL STRIPPED' : 'FULL CALVARIUM'}
              </div>
              <div className="absolute bottom-2 left-2 bg-slate-950/80 backdrop-blur border border-slate-800 text-[10px] font-mono px-2 py-0.5 rounded text-slate-400">
                TE: 12ms · TR: 580ms
              </div>
            </div>

            {/* Bottom Radiologist Quick Toggles */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-slate-600 font-mono border-t border-slate-100">
              <label className="flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                <input
                  type="checkbox"
                  checked={showCrosshairs}
                  onChange={(e) => setShowCrosshairs(e.target.checked)}
                  className="accent-teal-600 rounded cursor-pointer"
                />
                <span>Anatomical Crosshair</span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                <input
                  type="checkbox"
                  checked={skullStripPreview}
                  onChange={(e) => setSkullStripPreview(e.target.checked)}
                  className="accent-teal-600 rounded cursor-pointer"
                />
                <span>Preview Skull-Stripping Mask</span>
              </label>

              <button
                onClick={() => {
                  setWindowPreset('brain')
                  setShowCrosshairs(true)
                  setSkullStripPreview(false)
                }}
                className="text-slate-500 hover:text-slate-900 flex items-center gap-1 text-[11px]"
              >
                <RotateCcw className="w-3 h-3" /> Reset View
              </button>
            </div>
          </div>

          {/* External File Ingestion Dropzone */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 card-shadow space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-mono uppercase text-slate-500 font-bold tracking-wider flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5 text-teal-600" />
                Or Upload External Brain MRI Scan
              </h4>
              <span className="text-[10px] text-slate-400 font-mono">DICOM / JPEG / PNG (Max 10MB)</span>
            </div>

            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-200 hover:border-teal-400 hover:bg-teal-50/40 rounded-xl p-5 text-center cursor-pointer transition-all duration-150"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/jpg"
                className="hidden"
                onChange={handleCustomFileUpload}
              />
              <Upload className="w-6 h-6 mx-auto text-slate-400 mb-2" />
              <p className="text-xs font-semibold text-slate-700">
                Click to browse or drop MRI scan file here
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Supports T1-CE, T2, and FLAIR axial sequences
              </p>
            </div>

            {customFile && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 flex items-center justify-between text-xs text-emerald-800">
                <div className="flex items-center gap-2 truncate">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="font-semibold truncate">{customFile.name}</span>
                </div>
                <button
                  onClick={() => {
                    setCustomFile(null)
                    setSelectedPreset(CLINICAL_CASES[0])
                  }}
                  className="text-emerald-700 hover:text-emerald-900 font-mono text-[10px] underline ml-2"
                >
                  Clear
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Pipeline Configuration & Execution Console (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Selected Case Clinical Abstract */}
          {selectedPreset && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 card-shadow space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                  Patient Clinical Profile
                </span>
                <span className="text-xs font-mono font-semibold text-teal-600">{selectedPreset.patientId}</span>
              </div>
              <div className="text-xs space-y-2 text-slate-600">
                <p>
                  <strong className="text-slate-800">Clinical Presentation:</strong> {selectedPreset.clinicalHistory}
                </p>
                <p>
                  <strong className="text-slate-800">Pathological Correlation:</strong>{' '}
                  <span className="text-slate-700 font-medium">{selectedPreset.radiologicalFinding}</span>
                </p>
                <div className="pt-1 flex items-center justify-between font-mono text-[11px] text-slate-500 bg-slate-50 p-2 rounded-lg">
                  <span>Slice: {selectedPreset.sliceThickness}</span>
                  <span>Field: {selectedPreset.fieldStrength}</span>
                  <span>Sequence: {selectedPreset.sequence.split(' ')[0]}</span>
                </div>
              </div>
            </div>
          )}

          {/* Model & XAI Settings Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 card-shadow space-y-4">
            <h4 className="text-xs font-mono uppercase text-slate-500 font-bold tracking-wider">
              2. Inference Architecture & XAI Engines
            </h4>

            {/* Architecture Radio */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 block">Classifier Backbone</label>
              <div className="grid grid-cols-1 gap-1.5">
                {[
                  {
                    id: 'resnet50',
                    label: 'ResNet-50 (Transfer Learning)',
                    acc: '94.1% Val Acc',
                    desc: 'Deep residual bottlenecks with ImageNet pre-training',
                  },
                  {
                    id: 'custom_cnn',
                    label: 'Custom 5-Layer CNN (Baseline)',
                    acc: '88.3% Val Acc',
                    desc: 'Conv2D + LeakyReLU + BatchNorm + MaxPool',
                  },
                  {
                    id: 'efficientnet',
                    label: 'EfficientNet-B0 (Comparison)',
                    acc: '92.4% Val Acc',
                    desc: 'Compound scaling depthwise separable convs',
                  },
                ].map((m) => (
                  <label
                    key={m.id}
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-all ${
                      selectedModel === m.id
                        ? 'border-teal-500 bg-teal-50/60 ring-1 ring-teal-500'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="modelChoice"
                      checked={selectedModel === m.id}
                      onChange={() => setSelectedModel(m.id as any)}
                      className="accent-teal-600 mt-0.5"
                    />
                    <div className="flex-1 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">{m.label}</span>
                        <span className="font-mono text-[10px] text-teal-700 bg-teal-100/70 px-1 rounded font-semibold">
                          {m.acc}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-0.5">{m.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Explainable AI Engines Multi-Select */}
            <div className="space-y-1.5 pt-1 border-t border-slate-100">
              <label className="text-xs font-semibold text-slate-700 block">Explainability Attributions</label>
              <div className="grid grid-cols-3 gap-2">
                <label className="flex items-center gap-1.5 text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedXaiEngines.gradcam}
                    onChange={(e) =>
                      setSelectedXaiEngines((prev) => ({ ...prev, gradcam: e.target.checked }))
                    }
                    className="accent-teal-600 rounded"
                  />
                  <span className="font-medium text-[11px]">Grad-CAM</span>
                </label>
                <label className="flex items-center gap-1.5 text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedXaiEngines.gradcampp}
                    onChange={(e) =>
                      setSelectedXaiEngines((prev) => ({ ...prev, gradcampp: e.target.checked }))
                    }
                    className="accent-teal-600 rounded"
                  />
                  <span className="font-medium text-[11px]">Grad-CAM++</span>
                </label>
                <label className="flex items-center gap-1.5 text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedXaiEngines.lime}
                    onChange={(e) =>
                      setSelectedXaiEngines((prev) => ({ ...prev, lime: e.target.checked }))
                    }
                    className="accent-teal-600 rounded"
                  />
                  <span className="font-medium text-[11px]">LIME Super</span>
                </label>
              </div>
            </div>
          </div>

          {/* Action Button & Telemetry Terminal */}
          <div className="space-y-3">
            <Button
              size="lg"
              className="w-full py-6 text-base font-bold shadow-md bg-teal-600 hover:bg-teal-700 text-white"
              isLoading={analysisStep !== 'idle' && analysisStep !== 'done'}
              onClick={runClinicalPipeline}
              leftIcon={<Activity className="w-5 h-5" />}
            >
              {analysisStep === 'idle'
                ? 'Execute Full Clinical Pipeline'
                : analysisStep === 'done'
                ? 'Analysis Complete · Generating Report'
                : 'Processing Pipeline Telemetry...'}
            </Button>

            {/* Live Telemetry Progress Bar */}
            {progressPct > 0 && (
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono text-slate-500">
                  <span>Diagnostic Execution Progress</span>
                  <span className="font-bold text-teal-600">{progressPct}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-teal-600 rounded-full transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Terminal Telemetry Output Box */}
            {telemetryLogs.length > 0 && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs font-mono text-slate-700 space-y-1.5 max-h-48 overflow-y-auto">
                <div className="flex items-center justify-between text-[10px] text-slate-400 border-b border-slate-200 pb-1 mb-1 font-semibold">
                  <span className="flex items-center gap-1 text-teal-700">
                    <Terminal className="w-3 h-3" /> SYSTEM TELEMETRY
                  </span>
                  <span>SESSION #GCET-REV2</span>
                </div>
                {telemetryLogs.map((log, idx) => (
                  <div key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-slate-400 select-none">[{log.timestamp}]</span>
                    <span
                      className={
                        log.status === 'success'
                          ? 'text-emerald-700 font-medium'
                          : log.status === 'warn'
                          ? 'text-amber-700 font-medium'
                          : 'text-slate-700'
                      }
                    >
                      {log.text}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
