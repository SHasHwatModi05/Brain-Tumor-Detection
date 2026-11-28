import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RotateCcw, Download, Info, FileText, CheckCircle2, User, Stethoscope } from 'lucide-react'
import { PageHeader } from '@/components/layout/Navigation'
import { PredictionSummary } from '@/components/results/PredictionSummary'
import { ExplanationViewer } from '@/components/results/ExplanationViewer'
import { Button } from '@/components/ui/Button'
import { Card, CardTitle, CardDescription } from '@/components/ui/Card'
import { DemoBadge, Badge } from '@/components/ui/Badge'
import { DEMO_PREDICTION, EXPLANATION_TABS } from '@/data/demoData'
import { CLINICAL_CASES } from '@/data/clinicalCases'
import type { PredictionResult } from '@/types'

export function ResultsPage() {
  const navigate = useNavigate()
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [imageUrl, setImageUrl] = useState<string>(CLINICAL_CASES[0].mriSvg)
  const [isDemo, setIsDemo] = useState(true)

  useEffect(() => {
    const stored = sessionStorage.getItem('analysisResult')
    const storedUrl = sessionStorage.getItem('mriPreviewUrl')

    if (stored) {
      try {
        const parsed = JSON.parse(stored) as PredictionResult
        setResult(parsed)
        setIsDemo(false)
      } catch {
        setResult(DEMO_PREDICTION)
      }
    } else {
      setResult(DEMO_PREDICTION)
      setIsDemo(true)
    }

    if (storedUrl) {
      setImageUrl(storedUrl)
    } else {
      setImageUrl(CLINICAL_CASES[0].mriSvg)
    }
  }, [])

  if (!result) {
    return (
      <div className="px-6 lg:px-8 py-10 max-w-6xl mx-auto">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-10 h-10 border-2 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-slate-500 text-sm font-mono">Loading clinical results record…</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-6xl mx-auto space-y-6">
      <PageHeader
        title="Diagnostic & Explainability Report"
        description="Convolutional neural network classification and multi-model Explainable AI (XAI) feature localization."
      >
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-mono text-xs bg-white text-slate-700 border-slate-300">
            {result.modelUsed ?? 'ResNet-50 Transfer Learning'}
          </Badge>
          <DemoBadge />
          <Link to="/analyze">
            <Button variant="outline" size="sm" leftIcon={<RotateCcw className="w-3.5 h-3.5" />}>
              Analyze Another Scan
            </Button>
          </Link>
        </div>
      </PageHeader>

      {/* Patient & Acquisition Header Card if metadata available */}
      {result.metadata && (
        <div className="bg-white text-slate-800 rounded-2xl p-4 sm:p-5 border border-slate-200 text-xs font-mono card-shadow flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700">
              <User className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-sm">{result.metadata.patientId}</span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-600">{result.metadata.caseNumber}</span>
              </div>
              <p className="text-slate-500 text-[11px] mt-0.5">Demographics: {result.metadata.ageSex}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-slate-700">
            <div>
              <span className="text-slate-400 block text-[10px]">SEQUENCE</span>
              <span className="font-semibold text-slate-800">{result.metadata.sequence}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">SLICE / FIELD</span>
              <span className="font-semibold text-slate-800">
                {result.metadata.sliceThickness} · {result.metadata.fieldStrength}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">TIMESTAMP</span>
              <span className="font-semibold text-slate-800">{new Date(result.processedAt).toLocaleTimeString()}</span>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column — Submitted MRI Scan & Probability Summary */}
        <div className="space-y-6">
          <Card padding="none" className="overflow-hidden border border-slate-200 shadow-sm">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-white">
              <div>
                <CardTitle className="text-sm">Submitted MRI Scan</CardTitle>
                <CardDescription className="text-xs">Preprocessed axial slice (224 × 224 × 3)</CardDescription>
              </div>
              <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-semibold">
                NORMALIZED [0, 1]
              </span>
            </div>
            <div className="bg-slate-950 flex items-center justify-center p-4" style={{ minHeight: 300 }}>
              <img
                src={imageUrl}
                alt="Submitted MRI scan"
                className="max-h-72 max-w-full object-contain"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).src = CLINICAL_CASES[0].mriSvg
                }}
              />
            </div>
            {result.metadata?.radiologicalFinding && (
              <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 text-xs text-slate-600 font-mono">
                <span className="font-semibold text-slate-800">Observation:</span> {result.metadata.radiologicalFinding}
              </div>
            )}
          </Card>

          {/* Prediction summary */}
          <PredictionSummary result={result} />
        </div>

        {/* Right Column — XAI Interactive Explanation Workbench */}
        <div className="space-y-6">
          <Card padding="none" className="border border-slate-200 shadow-sm">
            <div className="px-5 py-4 border-b border-slate-100 bg-white">
              <CardTitle className="text-sm">Explainable AI (XAI) Attribution Workbench</CardTitle>
              <CardDescription className="text-xs">
                Visual gradient & perturbation heatmaps localizing anatomical regions driving prediction
              </CardDescription>
            </div>
            <div className="p-5">
              <ExplanationViewer
                originalImageUrl={imageUrl}
                tabs={EXPLANATION_TABS}
                predictedClass={result.predictedClass}
                clinicalCaseId={result.clinicalCaseId}
                customHeatmaps={result.customHeatmaps}
              />
            </div>
          </Card>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/analyze" className="flex-1">
              <Button variant="primary" size="md" className="w-full shadow-sm" leftIcon={<RotateCcw className="w-4 h-4" />}>
                Test Another Case
              </Button>
            </Link>
            <Link to="/evaluation" className="flex-1">
              <Button variant="outline" size="md" className="w-full" leftIcon={<Download className="w-4 h-4" />}>
                View Model Performance Metrics
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
