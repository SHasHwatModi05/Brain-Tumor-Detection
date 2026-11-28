import { useState } from 'react'
import { motion } from 'framer-motion'
import { PageHeader } from '@/components/layout/Navigation'
import { MetricsGrid, ClassMetricsTable } from '@/components/evaluation/MetricCards'
import { ConfusionMatrix } from '@/components/evaluation/ConfusionMatrix'
import { Card, CardTitle, CardDescription } from '@/components/ui/Card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs'
import { DemoBadge, Badge } from '@/components/ui/Badge'
import { DEMO_CNN_EVALUATION, DEMO_RESNET_EVALUATION, DATASET_INFO } from '@/data/demoData'
import type { ModelEvaluation } from '@/types'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, Cell,
} from 'recharts'

function TrainingChart({ data }: { data: ModelEvaluation['trainingHistory'] }) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-slate-700 mb-3">Accuracy over Epochs</p>
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 4, right: 16, bottom: 4, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="epoch" tick={{ fontSize: 11, fill: '#94a3b8' }} label={{ value: 'Epoch', position: 'insideBottom', offset: -2, fontSize: 11, fill: '#94a3b8' }} />
              <YAxis domain={[0.4, 1]} tickFormatter={v => `${(v * 100).toFixed(0)}%`} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip formatter={(v) => `${((v as number) * 100).toFixed(1)}%`} contentStyle={{ border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 11 }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="trainAccuracy" stroke="#0d9488" strokeWidth={2} dot={false} name="Train Accuracy" />
              <Line type="monotone" dataKey="valAccuracy"   stroke="#14b8a6" strokeWidth={2} dot={false} name="Val Accuracy" strokeDasharray="4 2" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-700 mb-3">Loss over Epochs</p>
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 4, right: 16, bottom: 4, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="epoch" tick={{ fontSize: 11, fill: '#94a3b8' }} label={{ value: 'Epoch', position: 'insideBottom', offset: -2, fontSize: 11, fill: '#94a3b8' }} />
              <YAxis domain={[0, 1.5]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip formatter={(v) => (v as number).toFixed(4)} contentStyle={{ border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 11 }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="trainLoss" stroke="#e11d48" strokeWidth={2} dot={false} name="Train Loss" />
              <Line type="monotone" dataKey="valLoss"   stroke="#d97706" strokeWidth={2} dot={false} name="Val Loss" strokeDasharray="4 2" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

function ClassPerfChart({ data }: { data: ModelEvaluation['classMetrics'] }) {
  const colors = ['#e11d48', '#d97706', '#7c3aed', '#059669']
  const chartData = data.map(c => ({
    name: c.label.replace(' Tumor', ''),
    Precision: Math.round(c.precision * 100),
    Recall:    Math.round(c.recall * 100),
    'F1-Score': Math.round(c.f1Score * 100),
  }))

  return (
    <div className="h-60">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 4, right: 16, bottom: 4, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} />
          <YAxis domain={[60, 100]} tickFormatter={v => `${v}%`} tick={{ fontSize: 11, fill: '#94a3b8' }} />
          <Tooltip formatter={(v) => `${v as number}%`} contentStyle={{ border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 11 }} />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="Precision"  fill="#0d9488" radius={[3,3,0,0]} />
          <Bar dataKey="Recall"     fill="#14b8a6" radius={[3,3,0,0]} />
          <Bar dataKey="F1-Score"   fill="#7c3aed" radius={[3,3,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

function ModelComparison() {
  const models = [DEMO_CNN_EVALUATION, DEMO_RESNET_EVALUATION]
  const metrics: (keyof typeof DEMO_CNN_EVALUATION.metrics)[] = ['accuracy', 'precision', 'recall', 'f1Score']
  const labels: Record<string, string> = { accuracy: 'Accuracy', precision: 'Precision', recall: 'Recall', f1Score: 'F1-Score' }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Metric</th>
            {models.map(m => (
              <th key={m.modelName} className="text-right py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {m.modelName}
              </th>
            ))}
            <th className="text-right py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Winner</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {metrics.map(metric => {
            const cnnVal = DEMO_CNN_EVALUATION.metrics[metric]
            const resVal = DEMO_RESNET_EVALUATION.metrics[metric]
            const winner = cnnVal > resVal ? 'Custom CNN' : 'ResNet50'
            return (
              <tr key={metric} className="hover:bg-slate-50 transition-colors">
                <td className="py-3 px-4 font-medium text-slate-700">{labels[metric]}</td>
                <td className={`py-3 px-4 text-right font-mono ${cnnVal > resVal ? 'text-blue-600 font-bold' : 'text-slate-500'}`}>
                  {(cnnVal * 100).toFixed(1)}%
                </td>
                <td className={`py-3 px-4 text-right font-mono ${resVal > cnnVal ? 'text-teal-600 font-bold' : 'text-slate-500'}`}>
                  {(resVal * 100).toFixed(1)}%
                </td>
                <td className="py-3 px-4 text-right">
                  <Badge variant={winner === 'Custom CNN' ? 'info' : 'success'} className="text-xs">
                    {winner}
                  </Badge>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export function EvaluationPage() {
  const [activeModel, setActiveModel] = useState<'cnn' | 'resnet'>('cnn')
  const currentEval = activeModel === 'cnn' ? DEMO_CNN_EVALUATION : DEMO_RESNET_EVALUATION

  return (
    <div className="px-6 lg:px-8 py-10 max-w-6xl mx-auto space-y-8">
      <PageHeader
        title="Model Evaluation"
        description="Performance metrics and evaluation results for the brain tumor classification models."
      >
        <DemoBadge />
      </PageHeader>

      {/* Model selector */}
      <div className="flex items-center gap-3 flex-wrap">
        <span className="text-sm font-medium text-slate-600">Model:</span>
        <Tabs defaultValue="cnn" onValueChange={v => setActiveModel(v as 'cnn' | 'resnet')}>
          <TabsList>
            <TabsTrigger value="cnn">Custom CNN</TabsTrigger>
            <TabsTrigger value="resnet">ResNet50 (Transfer)</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Metrics grid */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{currentEval.modelName}</h2>
            <p className="text-sm text-slate-500">Overall performance on the held-out test set</p>
          </div>
          <DemoBadge />
        </div>
        <MetricsGrid metrics={currentEval.metrics} />
      </section>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Confusion matrix */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div>
              <CardTitle>Confusion Matrix</CardTitle>
              <CardDescription>Test-set predictions vs. ground truth</CardDescription>
            </div>
            <DemoBadge />
          </div>
          <ConfusionMatrix data={currentEval.confusionMatrix} />
        </Card>

        {/* Class perf chart */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div>
              <CardTitle>Class-wise Performance</CardTitle>
              <CardDescription>Precision, Recall, F1-Score per class</CardDescription>
            </div>
            <DemoBadge />
          </div>
          <ClassPerfChart data={currentEval.classMetrics} />
        </Card>
      </div>

      {/* Class metrics table */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div>
            <CardTitle>Detailed Classification Report</CardTitle>
            <CardDescription>Per-class breakdown of precision, recall, F1, and support</CardDescription>
          </div>
          <DemoBadge />
        </div>
        <ClassMetricsTable classMetrics={currentEval.classMetrics} />
      </Card>

      {/* Training history */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div>
            <CardTitle>Training History</CardTitle>
            <CardDescription>Accuracy and loss curves across 20 training epochs</CardDescription>
          </div>
          <DemoBadge />
        </div>
        <TrainingChart data={currentEval.trainingHistory} />
      </Card>

      {/* Model comparison */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div>
            <CardTitle>Model Comparison</CardTitle>
            <CardDescription>Custom CNN vs ResNet50 head-to-head on all metrics</CardDescription>
          </div>
          <DemoBadge />
        </div>
        <ModelComparison />
        <p className="text-xs text-slate-400 mt-4 leading-relaxed border-t border-slate-100 pt-4">
          ResNet50 (transfer learning from ImageNet) outperforms the custom CNN on all metrics due to its deeper architecture and pre-learned feature representations. The custom CNN serves as the baseline and is more interpretable. Final model selection will be confirmed with real training results in Review 3.
        </p>
      </Card>

      {/* Dataset info */}
      <Card className="bg-slate-50 border-slate-200">
        <CardTitle className="mb-4">Dataset Information</CardTitle>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
          {[
            { label: 'Total Images', value: DATASET_INFO.totalImages.toLocaleString() },
            { label: 'Training Set',  value: DATASET_INFO.split.train.toLocaleString() },
            { label: 'Test Set',      value: DATASET_INFO.split.test.toLocaleString() },
            { label: 'Classes',       value: DATASET_INFO.classes.length },
          ].map(item => (
            <div key={item.label} className="text-center bg-white border border-slate-200 rounded-xl py-3 px-2">
              <p className="text-2xl font-bold text-blue-700">{item.value}</p>
              <p className="text-xs text-slate-400 mt-0.5">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {DATASET_INFO.classes.map(cls => (
            <div key={cls.name} className="text-center">
              <p className="text-sm font-semibold text-slate-700">{cls.name}</p>
              <p className="text-xs text-slate-400">{cls.train} train · {cls.test} test</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-400 mt-4">Source: Brain Tumor MRI Dataset — Kaggle (Masoud Nickparvar)</p>
      </Card>

      {/* Metric explanations */}
      <Card>
        <CardTitle className="mb-4">Understanding Evaluation Metrics</CardTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          {[
            { term: 'Accuracy',   def: 'The fraction of all predictions that were correct. Useful for balanced datasets; can be misleading when class distribution is skewed.' },
            { term: 'Precision',  def: 'Of all samples predicted as class X, what fraction truly belong to class X? High precision means few false positives.' },
            { term: 'Recall',     def: 'Of all true class X samples, what fraction did the model correctly identify? High recall (sensitivity) is critical in medical screening.' },
            { term: 'F1-Score',   def: 'The harmonic mean of precision and recall. Provides a single score that balances both metrics — preferred when both false positives and false negatives matter.' },
          ].map(item => (
            <div key={item.term} className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <p className="font-bold text-slate-800 mb-1">{item.term}</p>
              <p className="text-slate-500 text-xs leading-relaxed">{item.def}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
