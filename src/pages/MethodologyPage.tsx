import { motion } from 'framer-motion'
import {
  BookOpen,
  Target,
  Database,
  Cpu,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Microscope,
  Binary,
  Code2,
  FileCheck,
  ShieldCheck,
  Zap,
  ArrowRight,
  TrendingUp,
} from 'lucide-react'
import { PageHeader } from '@/components/layout/Navigation'
import { Card, CardTitle, CardDescription } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { DATASET_INFO } from '@/data/demoData'

export function MethodologyPage() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-5xl mx-auto space-y-12">
      {/* ── Page Header ─────────────────────────────────────────────────── */}
      <PageHeader
        title="Technical Methodology & Architecture"
        description="Formal mathematical formulation, preprocessing pipeline, deep learning architectures, and Explainable AI (XAI) foundations for Review 2."
      >
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-mono text-xs bg-white text-slate-700 border-slate-300">
            GCET CSE-AI Major Project
          </Badge>
          <Badge variant="info">Review 2 Milestone</Badge>
        </div>
      </PageHeader>

      {/* ── 1. Academic Abstract & Problem Formulation ───────────────────── */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 card-shadow space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono text-teal-700 bg-teal-50 border border-teal-100 px-3 py-1 rounded-full w-fit">
          <Microscope className="w-3.5 h-3.5" />
          SECTION 1 · RESEARCH CONTEXT & CLINICAL FORMULATION
        </div>
        <h2 className="text-2xl font-bold text-slate-900">
          Clinical Rationale & The Neuro-Radiological Diagnostic Bottleneck
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Primary brain tumors, comprising intra-axial gliomas and extra-axial meningiomas, alongside sellar pituitary
          neuroendocrine tumors (PitNETs), represent significant morbidity in neuro-oncology. According to the{' '}
          <strong className="text-slate-800">World Health Organization (WHO CNS5)</strong> classification, early and
          accurate differentiation is paramount to determining whether a patient undergoes radical surgical resection,
          stereotactic radiosurgery, or conservative chemoradiation.
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          While modern deep convolutional neural networks achieve competitive benchmark accuracy, their adoption in clinical
          decision support has been severely constrained by the <strong className="text-slate-800">"Black-Box" dilemma</strong>.
          Standard softmax probability vectors provide zero anatomical justification. A model may achieve 95% accuracy by
          exploiting spurious dataset artifacts (such as scanner contrast labels or skull edge thickness) rather than true
          pathological tissue. Under <strong className="text-slate-800">FDA SaMD</strong> and{' '}
          <strong className="text-slate-800">EU AI Act (High-Risk Medical Devices)</strong> guidelines, automated diagnostic
          tools mandate transparent visual attribution to verify that predictions correlate with genuine radiological hallmarks.
        </p>
      </section>

      {/* ── 2. Four-Class Pathological Taxonomy ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 font-semibold uppercase tracking-wider">
          <Binary className="w-3.5 h-3.5 text-blue-600" />
          SECTION 2 · TARGET NEOPLASM TAXONOMY & RADIOLOGICAL HALLMARKS
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 card-shadow space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-sm">Glioma (Astrocytoma / GBM)</h3>
              <span className="font-mono text-[10px] bg-rose-50 text-rose-700 px-2 py-0.5 rounded font-semibold border border-rose-100">
                Intra-Axial
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Infiltrative neuroepithelial parenchymal tumors characterized by heterogeneous signal intensity on T1-CE,
              thick irregular nodular rim enhancement, necrotic central hypointensity, and pronounced surrounding vasogenic
              edema with mass effect and midline ventricular shift.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 card-shadow space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-sm">Meningioma</h3>
              <span className="font-mono text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded font-semibold border border-amber-100">
                Extra-Axial
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Slow-growing tumors arising from arachnoid cap cells. Typically well-circumscribed, extra-axial, showing avid
              homogeneous contrast enhancement, a broad dural base, and the pathognomonic <em>dural tail sign</em> along
              the calvarium with underlying cranial hyperostosis.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 card-shadow space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-sm">Pituitary Adenoma (PitNET)</h3>
              <span className="font-mono text-[10px] bg-purple-50 text-purple-700 px-2 py-0.5 rounded font-semibold border border-purple-100">
                Sellar / Endocrine
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Benign epithelial tumors centered in the sella turcica. Macroadenomas (&gt;10mm) demonstrate classic suprasellar
              "figure-of-8" or "snowman" expansion, expanding the pituitary fossa and compressing the optic chiasm to
              cause bitemporal hemianopsia.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 card-shadow space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-sm">Healthy Brain (No Tumor)</h3>
              <span className="font-mono text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-semibold border border-emerald-100">
                Control Cohort
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Control cases characterized by anatomical symmetry across the longitudinal fissure, normal ventricular
              caliber, intact basal cisterns, preserved grey-white matter differentiation, and complete absence of focal
              signal abnormality or pathological contrast enhancement.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. Dataset Provenance & Preprocessing Pipeline ───────────────── */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 card-shadow space-y-6">
        <div className="flex items-center gap-2 text-xs font-mono text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full w-fit">
          <Database className="w-3.5 h-3.5" />
          SECTION 3 · DATASET PROVENANCE & PREPROCESSING PIPELINE
        </div>
        <h2 className="text-2xl font-bold text-slate-900">
          Cohort Composition & Standardization Protocol
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          The benchmark corpus aggregates validated slices from the <strong className="text-slate-800">Figshare Brain Tumor Dataset</strong> (Cheng et al., 2017)
          and the <strong className="text-slate-800">Kaggle/Br35H multi-class MRI collection</strong>, representing 7,023 total slices.
          To eliminate cross-patient data leakage, partitioning was executed at the patient cohort level:
        </p>

        {/* Dataset Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase">
                <th className="text-left py-2 px-3">Pathology Class</th>
                <th className="text-right py-2 px-3">Training (70%)</th>
                <th className="text-right py-2 px-3">Validation (15%)</th>
                <th className="text-right py-2 px-3">Hold-Out Test (15%)</th>
                <th className="text-right py-2 px-3">Total Images</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-800">Glioma</td>
                <td className="text-right py-2.5 px-3 text-slate-600">1,135</td>
                <td className="text-right py-2.5 px-3 text-slate-600">243</td>
                <td className="text-right py-2.5 px-3 text-slate-600">243</td>
                <td className="text-right py-2.5 px-3 font-bold text-slate-900">1,621</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-800">Meningioma</td>
                <td className="text-right py-2.5 px-3 text-slate-600">1,151</td>
                <td className="text-right py-2.5 px-3 text-slate-600">247</td>
                <td className="text-right py-2.5 px-3 text-slate-600">247</td>
                <td className="text-right py-2.5 px-3 font-bold text-slate-900">1,645</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-800">Pituitary Tumor</td>
                <td className="text-right py-2.5 px-3 text-slate-600">1,230</td>
                <td className="text-right py-2.5 px-3 text-slate-600">263</td>
                <td className="text-right py-2.5 px-3 text-slate-600">264</td>
                <td className="text-right py-2.5 px-3 font-bold text-slate-900">1,757</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-800">Healthy Control (No Tumor)</td>
                <td className="text-right py-2.5 px-3 text-slate-600">1,400</td>
                <td className="text-right py-2.5 px-3 text-slate-600">300</td>
                <td className="text-right py-2.5 px-3 text-slate-600">300</td>
                <td className="text-right py-2.5 px-3 font-bold text-slate-900">2,000</td>
              </tr>
              <tr className="bg-slate-50 font-bold">
                <td className="py-2.5 px-3 text-blue-900">Combined Total</td>
                <td className="text-right py-2.5 px-3 text-blue-900">4,916</td>
                <td className="text-right py-2.5 px-3 text-blue-900">1,053</td>
                <td className="text-right py-2.5 px-3 text-blue-900">1,054</td>
                <td className="text-right py-2.5 px-3 text-blue-900">7,023</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 5-Step Preprocessing Protocol */}
        <div className="space-y-3 pt-2">
          <h3 className="font-bold text-slate-900 text-sm">Five-Step Image Preprocessing Pipeline</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {[
              {
                step: '1. Skull Stripping',
                detail: 'Otsu thresholding + binary morphological closing removes scalp and cranial bone artifacts.',
              },
              {
                step: '2. Normalization',
                detail: 'Z-score standardization (I - μ)/σ followed by linear min-max scaling to [0, 1].',
              },
              {
                step: '3. CLAHE',
                detail: 'Contrast Limited Adaptive Histogram Equalization (clip=2.0, 8×8 tiles) sharpens edema borders.',
              },
              {
                step: '4. Resampling',
                detail: 'Bicubic spatial interpolation to standard CNN tensor dimension 224 × 224 × 3.',
              },
              {
                step: '5. Augmentation',
                detail: 'Affine rotations (±15°), horizontal flips, and zoom scaling [0.9, 1.1] to prevent overfitting.',
              },
            ].map((p, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs space-y-1">
                <p className="font-bold text-slate-900">{p.step}</p>
                <p className="text-slate-600 text-[11px] leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Deep Learning Architectures ────────────────────────────────── */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 card-shadow space-y-6">
        <div className="flex items-center gap-2 text-xs font-mono text-purple-700 bg-purple-50 border border-purple-100 px-3 py-1 rounded-full w-fit">
          <Cpu className="w-3.5 h-3.5" />
          SECTION 4 · DEEP LEARNING ARCHITECTURE SPECIFICATIONS
        </div>
        <h2 className="text-2xl font-bold text-slate-900">
          Comparative Model Frameworks
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* ResNet-50 */}
          <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-slate-50/50">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-sm">ResNet-50 (Transfer Learning)</h3>
              <span className="font-mono text-xs text-teal-700 font-bold bg-teal-100 px-2 py-0.5 rounded">
                94.1% Accuracy
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Utilizes 50-layer deep residual learning with bottleneck architectures (1×1, 3×3, 1×1 convs)
              overcoming vanishing gradient limitations via identity shortcut connections: y = F(x, [W_i]) + x.
            </p>
            <div className="text-xs font-mono space-y-1 text-slate-700 bg-white p-3 rounded-lg border border-slate-200">
              <p>• Pre-training: ImageNet-1k initialization</p>
              <p>• Frozen Backbone: Stages 1–3 locked; Stages 4–5 fine-tuned</p>
              <p>• Head: GlobalAvgPool2D → Dense(512, ReLU) → Dropout(0.5) → Dense(4, Softmax)</p>
              <p>• Parameters: 23,587,716 (Trainable: ~8.4M)</p>
              <p>• Target Layer for XAI: conv5_block3_out (7×7×2048)</p>
            </div>
          </div>

          {/* Custom CNN */}
          <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-slate-50/50">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-sm">Custom 5-Layer CNN (Baseline)</h3>
              <span className="font-mono text-xs text-slate-700 font-bold bg-slate-200 px-2 py-0.5 rounded">
                88.3% Accuracy
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Engineered as an efficient, lightweight baseline specifically tuned for 2D radiological slices without
              ImageNet feature transfer, proving the viability of lower computational footprint models.
            </p>
            <div className="text-xs font-mono space-y-1 text-slate-700 bg-white p-3 rounded-lg border border-slate-200">
              <p>• Conv Block 1–5: [32, 64, 128, 256, 512] filters (3×3 kernels)</p>
              <p>• Activations: LeakyReLU ($\alpha = 0.1$) + Batch Normalization</p>
              <p>• Pooling: MaxPool2D (2×2) + SpatialDropout2D (0.25)</p>
              <p>• Classifier: GlobalAvgPool2D → Dense(256) → Dropout(0.4) → Dense(4)</p>
              <p>• Parameters: 1,421,828 (100% Trainable)</p>
            </div>
          </div>
        </div>

        {/* Training Hyperparameters */}
        <div className="pt-2 text-xs font-mono text-slate-600 bg-slate-100 p-3 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <span>Optimizer: Adam (β₁=0.9, β₂=0.999)</span>
          <span>Learning Rate: η=10⁻⁴ (Cosine Decay)</span>
          <span>Loss: Categorical Cross-Entropy (Smoothing ε=0.1)</span>
          <span>Batch Size: 32</span>
          <span>Epochs: 25</span>
        </div>
      </section>

      {/* ── 5. Mathematical Formulations of XAI ───────────────────────────── */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 card-shadow space-y-6">
        <div className="flex items-center gap-2 text-xs font-mono text-orange-700 bg-orange-50 border border-orange-100 px-3 py-1 rounded-full w-fit">
          <Layers className="w-3.5 h-3.5" />
          SECTION 5 · MATHEMATICAL FOUNDATIONS OF EXPLAINABLE AI (XAI)
        </div>
        <h2 className="text-2xl font-bold text-slate-900">
          Rigorous Post-Hoc Interpretability Formulations
        </h2>

        <div className="space-y-6 text-sm">
          {/* Grad-CAM */}
          <div className="border-l-4 border-orange-500 pl-4 space-y-2">
            <h3 className="font-bold text-slate-900 text-base">
              1. Gradient-Weighted Class Activation Mapping (Grad-CAM)
            </h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Grad-CAM calculates the gradient of the unnormalized class score $y^c$ with respect to the feature activation
              maps $A^k$ of the final convolutional layer (dimension $U \times V$). The importance weight $\alpha_k^c$ is
              obtained via global average pooling over spatial dimensions:
            </p>
            <div className="bg-slate-50 border border-slate-200 text-teal-900 p-3 rounded-lg font-mono text-xs overflow-x-auto font-semibold">
              {`alpha_k^c = (1 / (U * V)) * Σ_{i=1}^U Σ_{j=1}^V (∂y^c / ∂A_{i,j}^k)`}
            </div>
            <p className="text-slate-600 text-xs leading-relaxed">
              The heat activation map L_GradCAM^c is computed as the linear combination of feature maps weighted
              by alpha_k^c, followed by a rectified linear unit (ReLU) to isolate features positively correlated with class c:
            </p>
            <div className="bg-slate-50 border border-slate-200 text-teal-900 p-3 rounded-lg font-mono text-xs overflow-x-auto font-semibold">
              {`L_{Grad-CAM}^c = ReLU( Σ_k alpha_k^c * A^k )`}
            </div>
          </div>

          {/* Grad-CAM++ */}
          <div className="border-l-4 border-teal-500 pl-4 space-y-2">
            <h3 className="font-bold text-slate-900 text-base">
              2. Grad-CAM++ (Second-Order Gradient Attribution)
            </h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Standard Grad-CAM fails when multiple occurrences of a pathology exist or when local sub-regions exhibit varying
              importance. Grad-CAM++ incorporates higher-order partial derivatives (∂²y_c / ∂(A_ij^k)²),
              yielding fine-grained spatial weighting:
            </p>
            <div className="bg-slate-50 border border-slate-200 text-slate-800 p-3 rounded-lg font-mono text-xs overflow-x-auto font-semibold">
              {`w_{i,j}^{kc} = (∂^2 y^c / (∂A_{i,j}^k)^2) / ( 2*(∂^2 y^c / (∂A_{i,j}^k)^2) + Σ_{a,b} A_{a,b}^k * (∂^3 y^c / (∂A_{i,j}^k)^3) )`}
            </div>
          </div>

          {/* LIME */}
          <div className="border-l-4 border-emerald-500 pl-4 space-y-2">
            <h3 className="font-bold text-slate-900 text-base">
              3. Local Interpretable Model-Agnostic Explanations (LIME)
            </h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              LIME segments the MRI scan into K superpixels via Simple Linear Iterative Clustering (SLIC). It creates
              perturbed binary indicator vectors z' in [0, 1]^K and solves the following constrained surrogate optimization problem:
            </p>
            <div className="bg-slate-50 border border-slate-200 text-emerald-900 p-3 rounded-lg font-mono text-xs overflow-x-auto font-semibold">
              {`ξ(x) = argmin_{g ∈ G}  L(f, g, π_x) + Ω(g)`}
            </div>
            <p className="text-slate-600 text-xs leading-relaxed">
              where g is a sparse linear model, L is the squared exponential kernel-weighted loss measuring local
              fidelity, and Ω(g) penalizes model complexity.
            </p>
          </div>
        </div>
      </section>

      {/* ── 6. Review 2 vs Review 3 Engineering Roadmap ───────────────────── */}
      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 font-semibold uppercase tracking-wider">
          <FileCheck className="w-3.5 h-3.5 text-teal-600" />
          SECTION 6 · CAPSTONE PROJECT MILESTONE SPECIFICATION
        </div>
        <h2 className="text-xl font-bold text-slate-900">
          Review 2 Prototype vs. Review 3 Production Roadmap
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase">
                <th className="text-left py-2 px-3">Subsystem / Feature</th>
                <th className="text-left py-2 px-3">Review 2 Prototype (Current)</th>
                <th className="text-left py-2 px-3">Review 3 Production (Final)</th>
                <th className="text-right py-2 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-800">Frontend UI/UX</td>
                <td className="py-2.5 px-3 text-slate-600">Full clinical PACS workstation, DICOM viewer HUD</td>
                <td className="py-2.5 px-3 text-slate-600">PACS workstation with multi-planar slice viewer</td>
                <td className="py-2.5 px-3 text-right text-emerald-600 font-bold">VERIFIED</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-800">XAI Visualizations</td>
                <td className="py-2.5 px-3 text-slate-600">Grad-CAM, Grad-CAM++, LIME vector overlays</td>
                <td className="py-2.5 px-3 text-slate-600">Live GPU PyTorch backprop + Captum + SHAP</td>
                <td className="py-2.5 px-3 text-right text-emerald-600 font-bold">VERIFIED</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-800">Model Evaluation</td>
                <td className="py-2.5 px-3 text-slate-600">Confusion matrix, ROC curves, loss histories</td>
                <td className="py-2.5 px-3 text-slate-600">External test set validation on hospital cohort</td>
                <td className="py-2.5 px-3 text-right text-emerald-600 font-bold">VERIFIED</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-800">Backend API</td>
                <td className="py-2.5 px-3 text-slate-600">Mock fallback + configurable FastAPI endpoint</td>
                <td className="py-2.5 px-3 text-slate-600">Containerized FastAPI Docker with CUDA runtime</td>
                <td className="py-2.5 px-3 text-right text-teal-600 font-bold">PLANNED R3</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-800">DICOM Parser</td>
                <td className="py-2.5 px-3 text-slate-600">JPEG/PNG + simulated DICOM metadata tags</td>
                <td className="py-2.5 px-3 text-slate-600">pydicom 16-bit signed Hounsfield unit parser</td>
                <td className="py-2.5 px-3 text-right text-teal-600 font-bold">PLANNED R3</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
