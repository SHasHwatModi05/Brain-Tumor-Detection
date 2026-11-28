import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, type Variants } from 'framer-motion'
import {
  Brain,
  Upload,
  Cpu,
  Eye,
  BarChart3,
  ArrowRight,
  Shield,
  Layers,
  Zap,
  CheckCircle2,
  Activity,
  Sliders,
  Sparkles,
  ChevronRight,
  BookOpen,
  Stethoscope,
  Microscope,
  Binary,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { CLINICAL_CASES, type ClinicalCase } from '@/data/clinicalCases'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export function HomePage() {
  const [selectedCase, setSelectedCase] = useState<ClinicalCase>(CLINICAL_CASES[0])
  const [heatmapOpacity, setHeatmapOpacity] = useState<number>(0.65)
  const [activeXaiTab, setActiveXaiTab] = useState<'gradcam' | 'gradcampp' | 'lime'>('gradcam')
  const [showRoi, setShowRoi] = useState<boolean>(true)

  const getHeatmapSource = () => {
    switch (activeXaiTab) {
      case 'gradcampp':
        return selectedCase.gradcamppSvg
      case 'lime':
        return selectedCase.limeSvg
      case 'gradcam':
      default:
        return selectedCase.gradcamSvg
    }
  }

  return (
    <div className="space-y-16 pb-16">
      {/* ── Top Academic Affiliation Banner (Full Light Theme) ─────────── */}
      <section className="bg-slate-100 border-b border-slate-200 text-slate-700 py-2.5 px-4 sm:px-8 text-xs font-mono">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-teal-600 animate-pulse" />
            <span className="text-slate-900 font-semibold">GALGOTIAS COLLEGE OF ENGINEERING & TECHNOLOGY</span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-600">Department of Computer Science & Engineering (AI)</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-white text-teal-800 px-2 py-0.5 rounded border border-slate-200 font-medium shadow-xs">
              B.Tech Major Project · Review 2
            </span>
            <span className="text-slate-500 hidden sm:inline">Academic Session 2026–2027</span>
          </div>
        </div>
      </section>

      {/* ── Main Hero Section ───────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 text-center max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-teal-50 text-teal-800 border border-teal-200">
              <Microscope className="w-3.5 h-3.5 text-teal-600" />
              Neuro-Oncology AI Decision Support
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Shield className="w-3.5 h-3.5 text-emerald-600" />
              Explainable AI (Grad-CAM · Grad-CAM++ · LIME)
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
              <Binary className="w-3.5 h-3.5 text-slate-600" />
              ResNet-50 & Custom CNN
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight"
          >
            An Explainable Deep Learning Framework for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600">
              Brain Tumor Detection
            </span>{' '}
            from MRI Images
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto font-normal"
          >
            Automated multi-class classification of axial, coronal, and sagittal brain MRI scans into{' '}
            <strong className="text-slate-800">Glioma</strong>,{' '}
            <strong className="text-slate-800">Meningioma</strong>,{' '}
            <strong className="text-slate-800">Pituitary Tumor</strong>, and{' '}
            <strong className="text-slate-800">Healthy Control</strong> with visual spatial feature attribution
            designed to mitigate the black-box dilemma in clinical neuro-radiology.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link to="/analyze">
              <Button size="lg" className="px-6 shadow-sm bg-teal-600 hover:bg-teal-700 text-white" leftIcon={<Activity className="w-4 h-4" />}>
                Launch MRI Analysis Workstation
              </Button>
            </Link>
            <Link to="/methodology">
              <Button variant="outline" size="lg" className="px-6 border-slate-300 text-slate-700 hover:bg-slate-50" leftIcon={<BookOpen className="w-4 h-4" />}>
                Review 2 Technical Methodology
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Interactive Clinical Radiology Sandbox (Full Light Theme) ───── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden text-slate-900">
          {/* Header of Sandbox */}
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-rose-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-teal-500" />
              <span className="font-mono text-xs text-slate-600 tracking-wider uppercase ml-2 font-semibold">
                PACS Interactive Decision Console · Review 2 Sandbox
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
              <span className="text-teal-700 font-semibold">● ACTIVE SESSION</span>
              <span>·</span>
              <span>Slice: {selectedCase.sliceThickness}</span>
              <span>·</span>
              <span>{selectedCase.sequence}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {/* Left Controls & Preset Case Switcher (5 cols) */}
            <div className="lg:col-span-5 p-6 space-y-6 bg-white">
              <div>
                <label className="text-xs font-mono uppercase text-slate-500 tracking-wider block mb-2 font-semibold">
                  Select Validated Clinical Preset Case
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {CLINICAL_CASES.map((c) => {
                    const isSelected = selectedCase.id === c.id
                    return (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCase(c)}
                        className={`text-left p-3 rounded-xl border text-xs transition-all duration-150 ${
                          isSelected
                            ? 'bg-teal-50/70 border-teal-500 text-slate-900 shadow-xs ring-1 ring-teal-500'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-mono font-bold text-[10px] text-teal-700 bg-teal-100/70 px-1 rounded">
                            {c.caseNumber}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">{c.ageSex}</span>
                        </div>
                        <p className="font-semibold text-slate-900 truncate">{c.displayName}</p>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Case Metadata Box */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs space-y-2 font-mono text-slate-600">
                <div className="flex justify-between border-b border-slate-200/80 pb-1.5">
                  <span className="text-slate-500">Patient Identifier:</span>
                  <span className="text-slate-900 font-semibold">{selectedCase.patientId}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/80 pb-1.5">
                  <span className="text-slate-500">Acquisition:</span>
                  <span className="text-slate-800">{selectedCase.sequence}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/80 pb-1.5">
                  <span className="text-slate-500">Field Strength:</span>
                  <span className="text-slate-800">{selectedCase.fieldStrength}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Pathology Location:</span>
                  <span className="text-teal-700 font-semibold truncate max-w-[190px]">{selectedCase.lesionLocation}</span>
                </div>
              </div>

              {/* XAI Attribution Method Switcher */}
              <div>
                <label className="text-xs font-mono uppercase text-slate-500 tracking-wider block mb-2 font-semibold">
                  Explainable AI (XAI) Attribution Engine
                </label>
                <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
                  <button
                    onClick={() => setActiveXaiTab('gradcam')}
                    className={`py-1.5 text-xs font-medium rounded-lg transition-colors ${
                      activeXaiTab === 'gradcam'
                        ? 'bg-teal-600 text-white font-semibold shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Grad-CAM
                  </button>
                  <button
                    onClick={() => setActiveXaiTab('gradcampp')}
                    className={`py-1.5 text-xs font-medium rounded-lg transition-colors ${
                      activeXaiTab === 'gradcampp'
                        ? 'bg-teal-600 text-white font-semibold shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Grad-CAM++
                  </button>
                  <button
                    onClick={() => setActiveXaiTab('lime')}
                    className={`py-1.5 text-xs font-medium rounded-lg transition-colors ${
                      activeXaiTab === 'lime'
                        ? 'bg-teal-600 text-white font-semibold shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    LIME Superpixels
                  </button>
                </div>
              </div>

              {/* Heatmap Alpha Opacity Slider */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-600 flex items-center gap-1">
                    <Sliders className="w-3.5 h-3.5 text-teal-600" />
                    Heatmap Blend Opacity
                  </span>
                  <span className="text-teal-700 font-bold">{Math.round(heatmapOpacity * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={heatmapOpacity}
                  onChange={(e) => setHeatmapOpacity(parseFloat(e.target.value))}
                  className="w-full accent-teal-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>Raw MRI (0%)</span>
                  <span>Balanced Overlay</span>
                  <span>Full Map (100%)</span>
                </div>
              </div>

              {/* ROI Toggle */}
              <div className="flex items-center justify-between pt-1">
                <label className="text-xs text-slate-700 flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showRoi}
                    onChange={(e) => setShowRoi(e.target.checked)}
                    className="accent-teal-600 rounded cursor-pointer"
                  />
                  <span>Show Radiologist ROI Annotation Bounding Ellipse</span>
                </label>
              </div>
            </div>

            {/* Right Display Area: MRI Viewport + Classification HUD (7 cols) */}
            <div className="lg:col-span-7 p-6 flex flex-col justify-between space-y-6 bg-slate-50/40">
              {/* MRI Viewport Aperture */}
              <div className="relative mx-auto w-full max-w-[380px] aspect-square rounded-xl bg-slate-950 border border-slate-300 overflow-hidden shadow-sm flex items-center justify-center">
                {/* Layer 1: Base MRI */}
                <img
                  src={selectedCase.mriSvg}
                  alt={selectedCase.displayName}
                  className="absolute inset-0 w-full h-full object-contain select-none pointer-events-none"
                />

                {/* Layer 2: XAI Heatmap Blend */}
                <img
                  src={getHeatmapSource()}
                  alt="XAI Explanation Map"
                  className="absolute inset-0 w-full h-full object-contain mix-blend-screen pointer-events-none transition-opacity duration-200"
                  style={{ opacity: heatmapOpacity }}
                />

                {/* Layer 3: ROI Bounding Overlay */}
                {showRoi && selectedCase.targetClass !== 'notumor' && (
                  <svg
                    viewBox="0 0 500 500"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                  >
                    <ellipse
                      cx={selectedCase.roi.cx}
                      cy={selectedCase.roi.cy}
                      rx={selectedCase.roi.rx}
                      ry={selectedCase.roi.ry}
                      fill="none"
                      stroke="#14b8a6"
                      strokeWidth="2"
                      strokeDasharray="6,4"
                      className="animate-pulse"
                    />
                    <text
                      x={selectedCase.roi.cx - selectedCase.roi.rx}
                      y={selectedCase.roi.cy - selectedCase.roi.ry - 8}
                      fill="#14b8a6"
                      fontSize="12"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      ROI: {selectedCase.targetClass.toUpperCase()}
                    </text>
                  </svg>
                )}

                {/* HUD Overlay Tags */}
                <div className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur border border-slate-700 text-[10px] font-mono px-2 py-1 rounded text-slate-200">
                  FOV: 240mm · M: 512×512
                </div>
                <div className="absolute top-3 right-3 bg-slate-900/85 backdrop-blur border border-slate-700 text-[10px] font-mono px-2 py-1 rounded text-teal-400 font-semibold">
                  {activeXaiTab.toUpperCase()} ACTIVE
                </div>
                <div className="absolute bottom-3 left-3 bg-slate-900/85 backdrop-blur border border-slate-700 text-[10px] font-mono px-2 py-1 rounded text-emerald-400 font-semibold">
                  CONF: {(selectedCase.confidence * 100).toFixed(1)}%
                </div>
              </div>

              {/* Classification Prediction Bar (Light Card) */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-600" />
                    <span className="font-mono text-slate-500 uppercase tracking-wider text-[11px]">
                      Predicted Neoplasm Category:
                    </span>
                    <span className="font-bold text-slate-900 text-sm">{selectedCase.displayName}</span>
                  </div>
                  <span className="font-mono font-bold text-teal-700 text-sm">
                    {(selectedCase.confidence * 100).toFixed(1)}% Confidence
                  </span>
                </div>

                {/* 4-Class Probability Breakdown */}
                <div className="grid grid-cols-4 gap-2 pt-1">
                  {(
                    [
                      { key: 'glioma', label: 'Glioma', val: selectedCase.probabilities.glioma },
                      { key: 'meningioma', label: 'Meningioma', val: selectedCase.probabilities.meningioma },
                      { key: 'pituitary', label: 'Pituitary', val: selectedCase.probabilities.pituitary },
                      { key: 'notumor', label: 'No Tumor', val: selectedCase.probabilities.notumor },
                    ] as const
                  ).map((p) => (
                    <div key={p.key} className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-center">
                      <p className="text-[10px] font-mono text-slate-500 truncate">{p.label}</p>
                      <p
                        className={`text-xs font-mono font-bold mt-0.5 ${
                          p.key === selectedCase.targetClass ? 'text-teal-700' : 'text-slate-600'
                        }`}
                      >
                        {(p.val * 100).toFixed(1)}%
                      </p>
                      <div className="mt-1 h-1 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            p.key === selectedCase.targetClass ? 'bg-teal-600' : 'bg-slate-400'
                          }`}
                          style={{ width: `${p.val * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-1 flex items-center justify-between text-xs text-slate-600 border-t border-slate-100 font-mono">
                  <span className="truncate max-w-[320px]">Finding: {selectedCase.radiologicalFinding}</span>
                  <Link
                    to="/analyze"
                    className="text-teal-700 hover:text-teal-900 flex items-center gap-1 font-semibold flex-shrink-0 ml-4"
                  >
                    Open in Full Workstation <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Core Research Pillars ───────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Engineered for Clinical Transparency & Diagnostic Rigor
          </h2>
          <p className="text-sm text-slate-600">
            Addressing the critical clinical deficit of black-box convolutional neural networks through multi-tiered
            explainable AI interpretability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 card-shadow space-y-4">
            <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Multi-Class Neoplasm Detection</h3>
              <p className="text-xs text-teal-700 font-mono font-semibold mt-0.5">WHO CNS5 Pathology Guidelines</p>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Differentiates between intra-axial high-grade infiltrative gliomas, extra-axial dural-based meningiomas,
              and sellar pituitary neuroendocrine tumors, alongside healthy control validation.
            </p>
            <ul className="text-xs space-y-2 text-slate-600 border-t border-slate-100 pt-3">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                <span>Fine-tuned ResNet-50 Transfer Learning</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                <span>Custom 5-Layer CNN baseline benchmark</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                <span>7,023 patient-stratified MRI slices</span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 card-shadow space-y-4">
            <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-600">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Multi-Method XAI Attribution</h3>
              <p className="text-xs text-orange-600 font-mono font-semibold mt-0.5">Dual Gradient & Perturbation</p>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Produces high-resolution visual gradient maps (Grad-CAM, Grad-CAM++) and local linear superpixel
              surrogate explanations (LIME) confirming that classification relies on real pathological tissue.
            </p>
            <ul className="text-xs space-y-2 text-slate-600 border-t border-slate-100 pt-3">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 flex-shrink-0" />
                <span>Target layer conv5_block3_out backpropagation</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 flex-shrink-0" />
                <span>SLIC superpixel regional segmentation</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-orange-600 flex-shrink-0" />
                <span>Mitigates artifactual shortcut learning</span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 card-shadow space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Clinical PACS Ergonomics</h3>
              <p className="text-xs text-emerald-600 font-mono font-semibold mt-0.5">Radiology Workstation Design</p>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Provides interactive radiological controls including window/level contrast adjustments (Brain, Bone,
              Subdural), interactive opacity blending, region of interest bounding, and automated clinical summaries.
            </p>
            <ul className="text-xs space-y-2 text-slate-600 border-t border-slate-100 pt-3">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                <span>Jet, Inferno, and Turbo colormap presets</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                <span>DICOM metadata schema integration</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                <span>Zero real-model requirement for Review 2 demo</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── Systematic 7-Stage Pipeline Diagram ─────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900">System Pipeline Architecture</h3>
              <p className="text-xs text-slate-500 font-mono mt-0.5">
                End-to-End Execution Flow from Raw Acquisition to Explainable Report
              </p>
            </div>
            <Link to="/methodology">
              <span className="text-xs font-semibold text-teal-700 hover:text-teal-900 flex items-center gap-1">
                Read Mathematical Specifications <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {[
              { step: '01', title: 'MRI Ingestion', desc: 'DICOM / T1-CE / T2 / FLAIR', icon: Upload },
              { step: '02', title: 'Preprocessing', desc: 'Skull strip, CLAHE, 224×224', icon: Microscope },
              { step: '03', title: 'Feature Extraction', desc: 'ResNet50 Deep Residuals', icon: Cpu },
              { step: '04', title: 'Softmax Head', desc: '4-Class Prob Vector', icon: BarChart3 },
              { step: '05', title: 'Grad-CAM', desc: 'Gradients @ Layer 5', icon: Layers },
              { step: '06', title: 'LIME Engine', desc: 'SLIC Perturbations', icon: Zap },
              { step: '07', title: 'Clinical Report', desc: 'PACS Diagnostic HUD', icon: Stethoscope },
            ].map((s) => {
              const Icon = s.icon
              return (
                <div key={s.step} className="bg-white border border-slate-200 rounded-xl p-3.5 text-center space-y-2 card-shadow">
                  <div className="w-8 h-8 mx-auto rounded-lg bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-400">STAGE {s.step}</span>
                    <h4 className="text-xs font-bold text-slate-900 mt-0.5">{s.title}</h4>
                    <p className="text-[10px] text-slate-500 mt-1 leading-snug">{s.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Review 2 Academic Milestone Card (Full Light Theme) ─────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-teal-50/80 via-slate-50 to-white text-slate-900 rounded-2xl p-8 border border-teal-200/80 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-teal-100 text-teal-800 text-xs font-mono font-bold">
              MAJOR PROJECT REVIEW 2 SCOPE
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Frontend Radiology Console Prototype</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Review 2 focuses on interface usability, clinical workflow simulation, XAI heatmap ergonomics, and model
              benchmarking metrics. Deep-learning backend integration via FastAPI/PyTorch is designated for Review 3.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <Link to="/analyze" className="w-full sm:w-auto">
              <Button size="lg" className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold shadow-xs">
                Test Live Workstation
              </Button>
            </Link>
            <Link to="/evaluation" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full border-slate-300 text-slate-700 hover:bg-white hover:text-slate-900"
              >
                Model Benchmarks
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
