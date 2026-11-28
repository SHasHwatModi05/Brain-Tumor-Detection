import { useState } from 'react'
import { Eye, Layers, HelpCircle, Lock, Sliders, Split, Maximize2 } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs'
import { Card } from '@/components/ui/Card'
import { Badge, DemoBadge } from '@/components/ui/Badge'
import type { ExplanationTab, TumorClass } from '@/types'
import { CLINICAL_CASES, type ClinicalCase } from '@/data/clinicalCases'

interface ExplanationViewerProps {
  originalImageUrl: string
  tabs: ExplanationTab[]
  predictedClass?: TumorClass
  clinicalCaseId?: string
  customHeatmaps?: {
    gradcam?: string
    gradcampp?: string
    lime?: string
    shap?: string
  }
}

const METHOD_ICONS: Record<string, React.ReactNode> = {
  original: <Eye className="w-3.5 h-3.5" />,
  gradcam: <Layers className="w-3.5 h-3.5" />,
  lime: <HelpCircle className="w-3.5 h-3.5" />,
  shap: <Lock className="w-3.5 h-3.5" />,
}

export function ExplanationViewer({
  originalImageUrl,
  tabs,
  predictedClass = 'glioma',
  clinicalCaseId,
  customHeatmaps,
}: ExplanationViewerProps) {
  const [activeTab, setActiveTab] = useState<string>('gradcam')
  const [blendOpacity, setBlendOpacity] = useState<number>(0.65)
  const [viewMode, setViewMode] = useState<'overlay' | 'sideBySide'>('overlay')
  const [showRoi, setShowRoi] = useState<boolean>(true)

  // Find corresponding clinical case for authentic heatmaps
  const matchedCase: ClinicalCase =
    CLINICAL_CASES.find((c) => c.id === clinicalCaseId) ||
    CLINICAL_CASES.find((c) => c.targetClass === predictedClass) ||
    CLINICAL_CASES[0]

  const getHeatmapSvg = (method: string): string => {
    if (customHeatmaps) {
      if (method === 'gradcam' && customHeatmaps.gradcam) return customHeatmaps.gradcam
      if (method === 'lime' && customHeatmaps.lime) return customHeatmaps.lime
    }
    if (method === 'gradcam') return matchedCase.gradcamSvg
    if (method === 'lime') return matchedCase.limeSvg
    return ''
  }

  return (
    <div className="space-y-4">
      {/* Top Tabs & View Mode Toggles */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <TabsList className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-xl">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  disabled={!tab.available}
                  className="text-xs py-1.5 px-3"
                >
                  {METHOD_ICONS[tab.id]}
                  <span className="ml-1.5">{tab.label}</span>
                  {!tab.available && <Lock className="w-3 h-3 ml-1 opacity-50" />}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Side-by-side or Overlay switcher */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-mono">
              <button
                onClick={() => setViewMode('overlay')}
                className={`px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1 ${
                  viewMode === 'overlay' ? 'bg-white shadow-sm font-bold text-slate-800' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Maximize2 className="w-3 h-3" /> Overlay
              </button>
              <button
                onClick={() => setViewMode('sideBySide')}
                className={`px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1 ${
                  viewMode === 'sideBySide' ? 'bg-white shadow-sm font-bold text-slate-800' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Split className="w-3 h-3" /> Side-by-Side
              </button>
            </div>
          </div>

          {/* Opacity Slider for Overlay Mode */}
          {activeTab !== 'original' && viewMode === 'overlay' && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 mb-3 flex items-center justify-between gap-4 text-xs font-mono">
              <span className="text-slate-600 flex items-center gap-1.5 flex-shrink-0">
                <Sliders className="w-3.5 h-3.5 text-teal-600" />
                Heatmap Blend Opacity: <strong className="text-teal-700">{Math.round(blendOpacity * 100)}%</strong>
              </span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={blendOpacity}
                onChange={(e) => setBlendOpacity(parseFloat(e.target.value))}
                className="w-full max-w-xs accent-teal-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
              <label className="flex items-center gap-1 text-[11px] text-slate-600 cursor-pointer flex-shrink-0">
                <input
                  type="checkbox"
                  checked={showRoi}
                  onChange={(e) => setShowRoi(e.target.checked)}
                  className="accent-teal-600 rounded"
                />
                <span>Show ROI</span>
              </label>
            </div>
          )}

          {/* Tab Contents */}
          {tabs.map((tab) => {
            const isOriginal = tab.id === 'original'
            const heatmapUrl = getHeatmapSvg(tab.id)

            return (
              <TabsContent key={tab.id} value={tab.id} className="space-y-4">
                {viewMode === 'overlay' || isOriginal ? (
                  /* Overlay Viewport */
                  <div className="relative rounded-2xl overflow-hidden border border-slate-300 bg-slate-950 aspect-square max-w-[440px] mx-auto shadow-sm flex items-center justify-center">
                    {/* Base MRI */}
                    <img
                      src={originalImageUrl}
                      alt="Base MRI Scan"
                      className="absolute inset-0 w-full h-full object-contain select-none"
                    />

                    {/* Heatmap Layer */}
                    {!isOriginal && heatmapUrl && (
                      <img
                        src={heatmapUrl}
                        alt={`${tab.label} heatmap overlay`}
                        className="absolute inset-0 w-full h-full object-contain mix-blend-screen pointer-events-none transition-opacity duration-200"
                        style={{ opacity: blendOpacity }}
                      />
                    )}

                    {/* ROI Overlay */}
                    {!isOriginal && showRoi && matchedCase.targetClass !== 'notumor' && (
                      <svg
                        viewBox="0 0 500 500"
                        className="absolute inset-0 w-full h-full pointer-events-none"
                      >
                        <ellipse
                          cx={matchedCase.roi.cx}
                          cy={matchedCase.roi.cy}
                          rx={matchedCase.roi.rx}
                          ry={matchedCase.roi.ry}
                          fill="none"
                          stroke="#14b8a6"
                          strokeWidth="2"
                          strokeDasharray="6,4"
                          className="animate-pulse"
                        />
                      </svg>
                    )}

                    {/* Floating HUD tags */}
                    <div className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur border border-slate-700 text-[10px] font-mono px-2 py-0.5 rounded text-slate-200">
                      MODE: {tab.label.toUpperCase()}
                    </div>
                    <div className="absolute top-3 right-3">
                      <DemoBadge />
                    </div>
                    {!isOriginal && (
                      <div className="absolute bottom-3 left-3 bg-slate-900/85 backdrop-blur border border-slate-700 text-[10px] font-mono px-2 py-0.5 rounded text-emerald-400">
                        ATTRIBUTION: {matchedCase.lesionLocation}
                      </div>
                    )}
                  </div>
                ) : (
                  /* Side-by-Side Viewport */
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl overflow-hidden border border-slate-300 bg-slate-950 aspect-square relative flex items-center justify-center shadow-sm">
                      <img
                        src={originalImageUrl}
                        alt="Raw MRI"
                        className="w-full h-full object-contain"
                      />
                      <span className="absolute top-2 left-2 bg-slate-900/85 border border-slate-700 text-[10px] font-mono px-1.5 py-0.5 rounded text-slate-200">
                        RAW MRI
                      </span>
                    </div>

                    <div className="rounded-xl overflow-hidden border border-slate-300 bg-slate-950 aspect-square relative flex items-center justify-center shadow-sm">
                      <img
                        src={originalImageUrl}
                        alt="Raw MRI Base"
                        className="absolute inset-0 w-full h-full object-contain"
                      />
                      {heatmapUrl && (
                        <img
                          src={heatmapUrl}
                          alt={`${tab.label} heatmap`}
                          className="absolute inset-0 w-full h-full object-contain mix-blend-screen"
                          style={{ opacity: 0.85 }}
                        />
                      )}
                      <span className="absolute top-2 left-2 bg-slate-900/85 border border-slate-700 text-[10px] font-mono px-1.5 py-0.5 rounded text-teal-400 font-semibold">
                        {tab.label.toUpperCase()}
                      </span>
                    </div>
                  </div>
                )}

                {/* Explanation Method Card */}
                <Card className="bg-slate-50 border-slate-200">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-teal-50 border border-teal-200 rounded-lg flex items-center justify-center flex-shrink-0 text-teal-600">
                      {METHOD_ICONS[tab.id]}
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-slate-900 text-sm">{tab.label}</p>
                        <span className="font-mono text-[10px] text-slate-500">{tab.shortDesc}</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">{tab.longDesc}</p>
                      {!isOriginal && (
                        <div className="mt-2 pt-2 border-t border-slate-200 font-mono text-[11px] text-slate-700">
                          <strong>Radiological Localization:</strong> {matchedCase.radiologicalFinding}
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              </TabsContent>
            )
          })}
        </Tabs>
      </div>
    </div>
  )
}
