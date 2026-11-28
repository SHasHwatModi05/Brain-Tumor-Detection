/**
 * API Service Module
 * ------------------
 * Prepared for future FastAPI backend integration.
 * Currently: All functions return demo data and do NOT make real network calls.
 *
 * To connect a real backend:
 * 1. Set VITE_API_BASE_URL in your .env file
 * 2. Uncomment the fetch() calls below
 * 3. Remove the demo simulation blocks
 */

import type { ApiPredictResponse, ApiHealthResponse } from '@/types'
import { DEMO_PREDICTION } from '@/data/demoData'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''

// ─── Health Check ─────────────────────────────────────────────────────────────

export async function checkBackendHealth(): Promise<ApiHealthResponse | null> {
  if (!API_BASE_URL) return null
  try {
    const res = await fetch(`${API_BASE_URL}/api/health`, { signal: AbortSignal.timeout(3000) })
    if (!res.ok) return null
    return res.json() as Promise<ApiHealthResponse>
  } catch {
    return null
  }
}

// ─── Prediction ───────────────────────────────────────────────────────────────

export async function predictMRI(_image: File): Promise<ApiPredictResponse> {
  if (API_BASE_URL) {
    // Real backend path (uncomment when backend is ready)
    // const formData = new FormData()
    // formData.append('image', image)
    // const res = await fetch(`${API_BASE_URL}/api/predict`, { method: 'POST', body: formData })
    // if (!res.ok) throw new Error('Prediction failed')
    // return res.json() as Promise<ApiPredictResponse>
  }

  // ── DEMO MODE ── simulated latency only ──────────────────────────────────
  await new Promise(resolve => setTimeout(resolve, 2800))

  const p = DEMO_PREDICTION
  return {
    predicted_class:  p.predictedClass,
    predicted_label:  p.predictedLabel,
    confidence:       p.confidence,
    probabilities: {
      glioma:     p.probabilities[0].probability,
      meningioma: p.probabilities[1].probability,
      pituitary:  p.probabilities[2].probability,
      notumor:    p.probabilities[3].probability,
    },
    explanations_available: p.explanations,
  }
}
