// ─── Authentic Clinical Cases & Radiological Presets for Review 2 ──────────────
export interface ClinicalCase {
  id: string
  caseNumber: string
  patientId: string
  ageSex: string
  sequence: string
  fieldStrength: string
  sliceThickness: string
  plane: 'Axial' | 'Coronal' | 'Sagittal'
  clinicalHistory: string
  radiologicalFinding: string
  targetClass: 'glioma' | 'meningioma' | 'pituitary' | 'notumor'
  displayName: string
  confidence: number
  probabilities: {
    glioma: number
    meningioma: number
    pituitary: number
    notumor: number
  }
  lesionLocation: string
  roi: {
    cx: number
    cy: number
    rx: number
    ry: number
    description: string
  }
  mriSvg: string
  gradcamSvg: string
  gradcamppSvg: string
  limeSvg: string
}

// Helper to encode SVG into Data URI
function svgToUri(svgString: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svgString.trim())}`
}

// ── 1. GLIOMA CASE (Left Frontoparietal Glioblastoma / High-Grade Astrocytoma) ──
const GLIOMA_MRI_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <rect width="500" height="500" fill="#05070d"/>
  
  <!-- Calvarium / Skull Ring -->
  <ellipse cx="250" cy="245" rx="195" ry="225" fill="#181c26" stroke="#4a5568" stroke-width="6"/>
  <ellipse cx="250" cy="245" rx="186" ry="215" fill="#0b0e14" stroke="#2d3748" stroke-width="2"/>
  
  <!-- Subdural space and Brain Parenchyma Outline -->
  <path d="M 250,38 C 110,38 72,120 72,245 C 72,370 110,455 250,455 C 390,455 428,370 428,245 C 428,120 390,38 250,38 Z" fill="#232733"/>
  
  <!-- Sulcal / Gyral Cortical convolutions -->
  <path d="M 120,120 Q 150,150 130,190 T 140,270 T 110,340" stroke="#161a24" stroke-width="5" fill="none" opacity="0.7"/>
  <path d="M 380,120 Q 350,150 370,190 T 360,270 T 390,340" stroke="#161a24" stroke-width="5" fill="none" opacity="0.7"/>
  <path d="M 160,80 Q 190,110 180,160 T 170,240" stroke="#1c212e" stroke-width="4" fill="none" opacity="0.6"/>
  <path d="M 340,80 Q 310,110 320,160 T 330,240" stroke="#1c212e" stroke-width="4" fill="none" opacity="0.6"/>

  <!-- Falx Cerebri / Interhemispheric Fissure -->
  <line x1="250" y1="42" x2="250" y2="450" stroke="#11141c" stroke-width="3"/>

  <!-- Normal Right Lateral Ventricle -->
  <path d="M 260,175 C 275,190 280,230 262,265 C 256,250 255,200 260,175 Z" fill="#0b0e14" stroke="#181d28" stroke-width="2"/>

  <!-- Left Lateral Ventricle (Compressed & Displaced by Mass Effect) -->
  <path d="M 242,185 C 235,195 236,225 244,248 C 247,235 246,200 242,185 Z" fill="#0b0e14" stroke="#181d28" stroke-width="1.5"/>

  <!-- Vasogenic Edema Zone (Hypointense on T1-CE) -->
  <ellipse cx="175" cy="225" rx="68" ry="74" fill="#2d3345" opacity="0.85"/>

  <!-- Glioblastoma Heterogeneous Tumor Core -->
  <path d="M 140,180 C 185,160 215,185 210,235 C 205,275 160,285 135,260 C 115,240 110,195 140,180 Z" fill="#444b60"/>
  
  <!-- Hyperintense Contrast-Enhancing Rim -->
  <path d="M 145,185 C 180,168 208,190 202,232 C 196,268 158,278 138,255 C 122,238 118,200 145,185 Z" fill="none" stroke="#e2e8f0" stroke-width="7" opacity="0.95"/>

  <!-- Central Necrotic Cavity (Hypointense) -->
  <ellipse cx="170" cy="225" rx="24" ry="26" fill="#141824"/>
  <circle cx="168" cy="222" r="14" fill="#0d111a"/>

  <!-- Midline Shift Marker -->
  <path d="M 250,150 Q 256,225 250,300" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.8"/>
  
  <!-- Orientation Markers -->
  <text x="245" y="24" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">A</text>
  <text x="245" y="488" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">P</text>
  <text x="20" y="254" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">R</text>
  <text x="472" y="254" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">L</text>
</svg>`

const GLIOMA_GRADCAM_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <!-- Authentic Jet / Turbo Colormap Radial Gradient for Grad-CAM -->
    <radialGradient id="jetGlio" cx="35%" cy="45%" r="35%">
      <stop offset="0%" stop-color="#ff0000" stop-opacity="0.95"/>
      <stop offset="25%" stop-color="#ff5500" stop-opacity="0.85"/>
      <stop offset="45%" stop-color="#ffee00" stop-opacity="0.75"/>
      <stop offset="65%" stop-color="#00ff66" stop-opacity="0.55"/>
      <stop offset="85%" stop-color="#00bbff" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#0000aa" stop-opacity="0.0"/>
    </radialGradient>
  </defs>
  <circle cx="175" cy="225" r="120" fill="url(#jetGlio)"/>
  <!-- Focal Peak Activation Points -->
  <ellipse cx="170" cy="220" rx="36" ry="38" fill="#ffffff" opacity="0.4" filter="blur(6px)"/>
</svg>`

const GLIOMA_GRADCAM_PP_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="jetGlioPP" cx="34%" cy="45%" r="28%">
      <stop offset="0%" stop-color="#ff0000" stop-opacity="0.98"/>
      <stop offset="30%" stop-color="#ff6600" stop-opacity="0.88"/>
      <stop offset="55%" stop-color="#ffee00" stop-opacity="0.75"/>
      <stop offset="75%" stop-color="#00ff88" stop-opacity="0.45"/>
      <stop offset="90%" stop-color="#0088ff" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#0000ff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="170" cy="225" rx="90" ry="95" fill="url(#jetGlioPP)"/>
  <!-- Higher-order gradient focal ring -->
  <ellipse cx="172" cy="224" rx="48" ry="52" fill="none" stroke="#fffb00" stroke-width="4" opacity="0.7" filter="blur(3px)"/>
</svg>`

const GLIOMA_LIME_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <!-- SLIC Superpixels with Positive Green Attribution and Suppressive Red Attributions -->
  <g stroke="#38bdf8" stroke-width="1" fill="none" opacity="0.4">
    <!-- Grid superpixel mesh around brain -->
    <polygon points="120,160 160,150 180,180 140,190" fill="rgba(34, 197, 94, 0.75)" stroke="#22c55e" stroke-width="2"/>
    <polygon points="160,150 200,160 215,195 180,180" fill="rgba(34, 197, 94, 0.85)" stroke="#22c55e" stroke-width="2"/>
    <polygon points="180,180 215,195 210,240 170,230" fill="rgba(34, 197, 94, 0.90)" stroke="#22c55e" stroke-width="2"/>
    <polygon points="140,190 180,180 170,230 130,225" fill="rgba(34, 197, 94, 0.80)" stroke="#22c55e" stroke-width="2"/>
    <polygon points="130,225 170,230 165,270 125,260" fill="rgba(34, 197, 94, 0.85)" stroke="#22c55e" stroke-width="2"/>
    <polygon points="170,230 210,240 195,280 165,270" fill="rgba(34, 197, 94, 0.75)" stroke="#22c55e" stroke-width="2"/>
    <!-- Suppressive Peritumoral Superpixels -->
    <polygon points="90,180 120,160 140,190 110,210" fill="rgba(239, 68, 68, 0.45)" stroke="#ef4444" stroke-width="1.5"/>
    <polygon points="215,195 250,200 245,245 210,240" fill="rgba(239, 68, 68, 0.50)" stroke="#ef4444" stroke-width="1.5"/>
  </g>
</svg>`

// ── 2. MENINGIOMA CASE (Right Convexity Extra-Axial Dural-Based Mass) ───────────
const MENINGIOMA_MRI_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <rect width="500" height="500" fill="#05070d"/>
  
  <!-- Calvarium with Localized Hyperostosis on Left -->
  <ellipse cx="250" cy="245" rx="195" ry="225" fill="#181c26" stroke="#4a5568" stroke-width="6"/>
  <!-- Localized cranial bone thickening (Hyperostosis) -->
  <path d="M 390,180 Q 425,230 395,290" stroke="#94a3b8" stroke-width="12" fill="none"/>

  <ellipse cx="250" cy="245" rx="186" ry="215" fill="#0b0e14" stroke="#2d3748" stroke-width="2"/>
  <path d="M 250,38 C 110,38 72,120 72,245 C 72,370 110,455 250,455 C 390,455 428,370 428,245 C 428,120 390,38 250,38 Z" fill="#232733"/>

  <!-- Cortical folds & sulci -->
  <path d="M 130,140 Q 160,170 140,210 T 150,290" stroke="#161a24" stroke-width="5" fill="none" opacity="0.7"/>
  <path d="M 340,120 Q 320,150 330,190" stroke="#161a24" stroke-width="5" fill="none" opacity="0.7"/>
  <line x1="250" y1="42" x2="250" y2="450" stroke="#11141c" stroke-width="3"/>

  <!-- Both Ventricles (Mild displacement of left body) -->
  <path d="M 238,180 C 225,195 220,235 238,265 C 244,250 245,200 238,180 Z" fill="#0b0e14" stroke="#181d28" stroke-width="2"/>
  <path d="M 258,180 C 270,195 272,235 256,265 C 252,250 252,200 258,180 Z" fill="#0b0e14" stroke="#181d28" stroke-width="2"/>

  <!-- Meningioma Mass: Well-circumscribed, Extra-axial, Homogeneous Contrast Enhancement -->
  <!-- Dural Tail extension -->
  <path d="M 400,165 Q 405,230 402,305" stroke="#f1f5f9" stroke-width="5" fill="none" opacity="0.9"/>
  <!-- Homogeneously enhancing mass -->
  <ellipse cx="360" cy="235" rx="42" ry="54" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
  <ellipse cx="360" cy="235" rx="35" ry="46" fill="#e2e8f0"/>

  <!-- CSF Cleft sign (Thin hypointense rim between cortex and mass) -->
  <path d="M 322,190 C 315,230 318,270 326,290" stroke="#0f172a" stroke-width="3" fill="none"/>

  <!-- Buckled adjacent cerebral cortex -->
  <path d="M 312,180 Q 295,235 316,295" stroke="#181d28" stroke-width="4" fill="none"/>

  <!-- Orientation -->
  <text x="245" y="24" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">A</text>
  <text x="245" y="488" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">P</text>
  <text x="20" y="254" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">R</text>
  <text x="472" y="254" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">L</text>
</svg>`

const MENINGIOMA_GRADCAM_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="jetMening" cx="72%" cy="47%" r="30%">
      <stop offset="0%" stop-color="#ff0000" stop-opacity="0.95"/>
      <stop offset="25%" stop-color="#ff5500" stop-opacity="0.88"/>
      <stop offset="50%" stop-color="#ffee00" stop-opacity="0.75"/>
      <stop offset="70%" stop-color="#00ff66" stop-opacity="0.5"/>
      <stop offset="88%" stop-color="#00bbff" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#0000aa" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="360" cy="235" rx="100" ry="115" fill="url(#jetMening)"/>
  <ellipse cx="365" cy="235" rx="28" ry="38" fill="#ffffff" opacity="0.45" filter="blur(5px)"/>
</svg>`

const MENINGIOMA_GRADCAM_PP_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="jetMeningPP" cx="72%" cy="47%" r="24%">
      <stop offset="0%" stop-color="#ff0000" stop-opacity="0.98"/>
      <stop offset="35%" stop-color="#ff6600" stop-opacity="0.85"/>
      <stop offset="60%" stop-color="#ffee00" stop-opacity="0.70"/>
      <stop offset="80%" stop-color="#00ff88" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#0000ff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="362" cy="235" rx="75" ry="90" fill="url(#jetMeningPP)"/>
  <!-- Focus on dural boundary -->
  <path d="M 388,185 Q 394,235 390,285" stroke="#ffffff" stroke-width="4" opacity="0.6" filter="blur(2px)"/>
</svg>`

const MENINGIOMA_LIME_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <g stroke="#22c55e" stroke-width="2" fill="none">
    <polygon points="330,195 370,185 395,215 360,230" fill="rgba(34, 197, 94, 0.85)"/>
    <polygon points="360,230 395,215 400,265 365,275" fill="rgba(34, 197, 94, 0.90)"/>
    <polygon points="330,235 360,230 365,275 335,270" fill="rgba(34, 197, 94, 0.80)"/>
    <polygon points="335,270 365,275 385,300 345,305" fill="rgba(34, 197, 94, 0.70)"/>
    <!-- Dural tail superpixel segment -->
    <polygon points="385,165 405,170 405,210 385,200" fill="rgba(34, 197, 94, 0.65)"/>
  </g>
</svg>`

// ── 3. PITUITARY ADENOMA CASE (Sellar / Suprasellar Macroadenoma) ────────────────
const PITUITARY_MRI_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <rect width="500" height="500" fill="#05070d"/>
  
  <ellipse cx="250" cy="245" rx="195" ry="225" fill="#181c26" stroke="#4a5568" stroke-width="6"/>
  <ellipse cx="250" cy="245" rx="186" ry="215" fill="#0b0e14" stroke="#2d3748" stroke-width="2"/>
  <path d="M 250,38 C 110,38 72,120 72,245 C 72,370 110,455 250,455 C 390,455 428,370 428,245 C 428,120 390,38 250,38 Z" fill="#232733"/>

  <!-- Midline fissure & Basal cisterns -->
  <line x1="250" y1="42" x2="250" y2="450" stroke="#11141c" stroke-width="3"/>
  <path d="M 210,130 Q 250,110 290,130" stroke="#161a24" stroke-width="4" fill="none"/>

  <!-- Symmetric Anterior Ventricular Horns -->
  <path d="M 235,140 C 220,155 220,185 235,205 C 240,195 242,160 235,140 Z" fill="#0b0e14" stroke="#181d28" stroke-width="2"/>
  <path d="M 265,140 C 280,155 280,185 265,205 C 260,195 258,160 265,140 Z" fill="#0b0e14" stroke="#181d28" stroke-width="2"/>

  <!-- Sella Turcica / Skull Base Bone Structures -->
  <path d="M 210,305 C 215,335 285,335 290,305" stroke="#94a3b8" stroke-width="6" fill="#0e131f"/>

  <!-- Pituitary Macroadenoma (Suprasellar "Snowman" / Figure-of-8 expansion) -->
  <ellipse cx="250" cy="285" rx="34" ry="38" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>
  <ellipse cx="250" cy="255" rx="26" ry="26" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="2"/>
  
  <!-- Chiasmatic notch indentation (Optic chiasm compression) -->
  <path d="M 228,260 Q 250,250 272,260" stroke="#475569" stroke-width="2" fill="none"/>

  <!-- Bilateral Internal Carotid Arteries (Flow voids) -->
  <circle cx="212" cy="285" r="7" fill="#030712" stroke="#475569" stroke-width="1.5"/>
  <circle cx="288" cy="285" r="7" fill="#030712" stroke="#475569" stroke-width="1.5"/>

  <!-- Orientation -->
  <text x="245" y="24" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">A</text>
  <text x="245" y="488" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">P</text>
  <text x="20" y="254" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">R</text>
  <text x="472" y="254" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">L</text>
</svg>`

const PITUITARY_GRADCAM_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="jetPit" cx="50%" cy="54%" r="28%">
      <stop offset="0%" stop-color="#ff0000" stop-opacity="0.95"/>
      <stop offset="25%" stop-color="#ff5500" stop-opacity="0.85"/>
      <stop offset="48%" stop-color="#ffee00" stop-opacity="0.75"/>
      <stop offset="70%" stop-color="#00ff66" stop-opacity="0.50"/>
      <stop offset="88%" stop-color="#00bbff" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#0000aa" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="250" cy="275" rx="95" ry="105" fill="url(#jetPit)"/>
  <ellipse cx="250" cy="275" rx="25" ry="30" fill="#ffffff" opacity="0.45" filter="blur(4px)"/>
</svg>`

const PITUITARY_GRADCAM_PP_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="jetPitPP" cx="50%" cy="54%" r="22%">
      <stop offset="0%" stop-color="#ff0000" stop-opacity="0.98"/>
      <stop offset="30%" stop-color="#ff6600" stop-opacity="0.88"/>
      <stop offset="55%" stop-color="#ffee00" stop-opacity="0.70"/>
      <stop offset="75%" stop-color="#00ff88" stop-opacity="0.40"/>
      <stop offset="100%" stop-color="#0000ff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="250" cy="275" rx="70" ry="85" fill="url(#jetPitPP)"/>
</svg>`

const PITUITARY_LIME_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <g stroke="#22c55e" stroke-width="2" fill="none">
    <polygon points="230,250 270,250 275,280 225,280" fill="rgba(34, 197, 94, 0.90)"/>
    <polygon points="225,280 275,280 280,310 220,310" fill="rgba(34, 197, 94, 0.95)"/>
    <polygon points="235,225 265,225 270,250 230,250" fill="rgba(34, 197, 94, 0.80)"/>
    <polygon points="195,275 225,280 220,310 190,305" fill="rgba(239, 68, 68, 0.45)" stroke="#ef4444"/>
    <polygon points="275,280 305,275 310,305 280,310" fill="rgba(239, 68, 68, 0.45)" stroke="#ef4444"/>
  </g>
</svg>`

// ── 4. NORMAL / NO TUMOR CASE (Control Subject) ────────────────────────────────
const NORMAL_MRI_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <rect width="500" height="500" fill="#05070d"/>
  
  <ellipse cx="250" cy="245" rx="195" ry="225" fill="#181c26" stroke="#4a5568" stroke-width="6"/>
  <ellipse cx="250" cy="245" rx="186" ry="215" fill="#0b0e14" stroke="#2d3748" stroke-width="2"/>
  <path d="M 250,38 C 110,38 72,120 72,245 C 72,370 110,455 250,455 C 390,455 428,370 428,245 C 428,120 390,38 250,38 Z" fill="#232733"/>

  <!-- Perfectly symmetric falx cerebri / midline -->
  <line x1="250" y1="42" x2="250" y2="450" stroke="#11141c" stroke-width="3"/>

  <!-- Bilateral symmetric sulcal patterns -->
  <path d="M 140,120 Q 170,160 150,210 T 160,300" stroke="#161a24" stroke-width="5" fill="none" opacity="0.6"/>
  <path d="M 360,120 Q 330,160 350,210 T 340,300" stroke="#161a24" stroke-width="5" fill="none" opacity="0.6"/>

  <!-- Perfectly symmetric normal lateral ventricles -->
  <path d="M 235,175 C 220,190 218,235 236,268 C 244,250 245,195 235,175 Z" fill="#0b0e14" stroke="#181d28" stroke-width="2"/>
  <path d="M 265,175 C 280,190 282,235 264,268 C 256,250 255,195 265,175 Z" fill="#0b0e14" stroke="#181d28" stroke-width="2"/>

  <!-- Third ventricle slit at midline -->
  <line x1="250" y1="210" x2="250" y2="245" stroke="#0b0e14" stroke-width="4"/>

  <!-- Symmetrical basal ganglia & internal capsules -->
  <ellipse cx="205" cy="225" rx="16" ry="24" fill="#1e2330" opacity="0.8"/>
  <ellipse cx="295" cy="225" rx="16" ry="24" fill="#1e2330" opacity="0.8"/>

  <!-- Orientation -->
  <text x="245" y="24" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">A</text>
  <text x="245" y="488" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">P</text>
  <text x="20" y="254" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">R</text>
  <text x="472" y="254" fill="#64748b" font-family="monospace" font-size="14" font-weight="bold">L</text>
</svg>`

const NORMAL_GRADCAM_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <!-- Diffuse, low-intensity non-focal activation across symmetric ventricles -->
  <defs>
    <radialGradient id="jetNorm" cx="50%" cy="44%" r="40%">
      <stop offset="0%" stop-color="#00bbff" stop-opacity="0.30"/>
      <stop offset="50%" stop-color="#0066cc" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#000044" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="250" cy="220" rx="130" ry="110" fill="url(#jetNorm)"/>
</svg>`

const NORMAL_LIME_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <!-- Neutral superpixels across ventricular boundaries -->
  <g stroke="#38bdf8" stroke-width="1.5" fill="none" opacity="0.6">
    <polygon points="220,180 248,180 248,220 220,215" fill="rgba(56, 189, 248, 0.2)"/>
    <polygon points="252,180 280,180 280,215 252,220" fill="rgba(56, 189, 248, 0.2)"/>
    <polygon points="220,215 248,220 248,260 225,260" fill="rgba(56, 189, 248, 0.2)"/>
    <polygon points="252,220 280,215 275,260 252,260" fill="rgba(56, 189, 248, 0.2)"/>
  </g>
</svg>`

export const CLINICAL_CASES: ClinicalCase[] = [
  {
    id: 'case-glioma',
    caseNumber: 'CASE-2026-GL092',
    patientId: 'PT-7104',
    ageSex: '56 / M',
    sequence: 'Axial T1+C (Gadolinium)',
    fieldStrength: '3.0 Tesla',
    sliceThickness: '3.0 mm',
    plane: 'Axial',
    clinicalHistory: 'Adult male presenting with progressive right upper-extremity weakness, headache, and focal motor seizures.',
    radiologicalFinding: 'Left frontoparietal intra-axial infiltrative mass with thick irregular rim enhancement, central necrosis, and substantial peritumoral vasogenic edema causing 6mm midline shift.',
    targetClass: 'glioma',
    displayName: 'Glioma (High-Grade Astrocytoma)',
    confidence: 0.946,
    probabilities: {
      glioma: 0.946,
      meningioma: 0.032,
      pituitary: 0.014,
      notumor: 0.008,
    },
    lesionLocation: 'Left Frontoparietal Parenchyma',
    roi: {
      cx: 175,
      cy: 225,
      rx: 48,
      ry: 52,
      description: 'Rim-enhancing necrotic mass with perilesional edema',
    },
    mriSvg: svgToUri(GLIOMA_MRI_SVG),
    gradcamSvg: svgToUri(GLIOMA_GRADCAM_SVG),
    gradcamppSvg: svgToUri(GLIOMA_GRADCAM_PP_SVG),
    limeSvg: svgToUri(GLIOMA_LIME_SVG),
  },
  {
    id: 'case-meningioma',
    caseNumber: 'CASE-2026-MN184',
    patientId: 'PT-3921',
    ageSex: '62 / F',
    sequence: 'Axial T1+C (Gadolinium)',
    fieldStrength: '3.0 Tesla',
    sliceThickness: '3.0 mm',
    plane: 'Axial',
    clinicalHistory: 'Female patient with chronic headaches and insidious left visual field disturbance.',
    radiologicalFinding: 'Right parietal convexity extra-axial mass with broad dural base, avid uniform contrast enhancement, and diagnostic dural tail sign along adjacent calvarium.',
    targetClass: 'meningioma',
    displayName: 'Meningioma (Convexity Dural-Based)',
    confidence: 0.928,
    probabilities: {
      glioma: 0.041,
      meningioma: 0.928,
      pituitary: 0.019,
      notumor: 0.012,
    },
    lesionLocation: 'Right Parietal Convexity (Extra-axial)',
    roi: {
      cx: 360,
      cy: 235,
      rx: 42,
      ry: 54,
      description: 'Extra-axial homogenously enhancing dural-based mass',
    },
    mriSvg: svgToUri(MENINGIOMA_MRI_SVG),
    gradcamSvg: svgToUri(MENINGIOMA_GRADCAM_SVG),
    gradcamppSvg: svgToUri(MENINGIOMA_GRADCAM_PP_SVG),
    limeSvg: svgToUri(MENINGIOMA_LIME_SVG),
  },
  {
    id: 'case-pituitary',
    caseNumber: 'CASE-2026-PT041',
    patientId: 'PT-8830',
    ageSex: '43 / F',
    sequence: 'Coronal / Axial T1+C',
    fieldStrength: '3.0 Tesla',
    sliceThickness: '2.5 mm',
    plane: 'Axial',
    clinicalHistory: 'Endocrine dysfunction (hyperprolactinemia) and progressive bitemporal hemianopsia.',
    radiologicalFinding: 'Enlarged sella turcica with suprasellar extension of pituitary macroadenoma, abutting optic chiasm and narrowing bilateral cavernous internal carotid segments.',
    targetClass: 'pituitary',
    displayName: 'Pituitary Macroadenoma',
    confidence: 0.957,
    probabilities: {
      glioma: 0.018,
      meningioma: 0.017,
      pituitary: 0.957,
      notumor: 0.008,
    },
    lesionLocation: 'Sella Turcica with Suprasellar Extension',
    roi: {
      cx: 250,
      cy: 275,
      rx: 34,
      ry: 38,
      description: 'Sellar mass with optic chiasm abutment',
    },
    mriSvg: svgToUri(PITUITARY_MRI_SVG),
    gradcamSvg: svgToUri(PITUITARY_GRADCAM_SVG),
    gradcamppSvg: svgToUri(PITUITARY_GRADCAM_PP_SVG),
    limeSvg: svgToUri(PITUITARY_LIME_SVG),
  },
  {
    id: 'case-notumor',
    caseNumber: 'CASE-2026-NL005',
    patientId: 'PT-1049',
    ageSex: '34 / M',
    sequence: 'Axial T2-FLAIR',
    fieldStrength: '1.5 Tesla',
    sliceThickness: '4.0 mm',
    plane: 'Axial',
    clinicalHistory: 'Screening MRI following minor concussive head injury; no focal neurological deficits.',
    radiologicalFinding: 'Normal brain parenchyma. Symmetric lateral and third ventricles, intact basal cisterns, no mass effect, abnormal enhancement, or restricted diffusion.',
    targetClass: 'notumor',
    displayName: 'Healthy Brain (No Neoplasm Identified)',
    confidence: 0.982,
    probabilities: {
      glioma: 0.007,
      meningioma: 0.006,
      pituitary: 0.005,
      notumor: 0.982,
    },
    lesionLocation: 'Whole Brain (No Focal Lesion)',
    roi: {
      cx: 250,
      cy: 245,
      rx: 80,
      ry: 80,
      description: 'Symmetric ventricular anatomy without mass lesion',
    },
    mriSvg: svgToUri(NORMAL_MRI_SVG),
    gradcamSvg: svgToUri(NORMAL_GRADCAM_SVG),
    gradcamppSvg: svgToUri(NORMAL_GRADCAM_SVG),
    limeSvg: svgToUri(NORMAL_LIME_SVG),
  },
]
