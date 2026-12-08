import { useState } from 'react'
import { AlertCircle, Layers, Play, ShieldAlert } from 'lucide-react'

const INVESTIGATION_STEPS = [
  'Ingest Sentinel-2 Level-2A B04 (665nm) & B08 (842nm) imagery',
  'Apply SCL cloud & shadow mask across target corridor',
  'Extract bi-temporal NDVI delta & GeoJSON polygon CHG_POLY_001 (2.73 ha)',
  'Correlate corridor telemetry & verify timber permit registry (NOT_FOUND)',
  'Compute Explainable Investigation Risk Score: 91 / 100 (CRITICAL PRIORITY)',
]

const RISK_FACTORS = [
  { name: 'Change Severity (-59.2% NDVI)', points: 27, max: 30 },
  { name: 'Missing Timber Permit', points: 20, max: 20 },
  { name: 'Vegetation Density Loss (2.73 ha)', points: 18, max: 20 },
  { name: 'Route Corridor Anomaly', points: 14, max: 15 },
  { name: 'Historical Hotspot Matches (8)', points: 8, max: 10 },
  { name: 'Spatial Proximity (<3.0 km)', points: 4, max: 5 },
]

export function CanopixDemo() {
  const [slider, setSlider] = useState<number>(52)
  const [cloudMask, setCloudMask] = useState<boolean>(true)
  const [seqIndex, setSeqIndex] = useState<number>(0)

  const advanceSequence = () => {
    setSeqIndex((prev) => (prev >= INVESTIGATION_STEPS.length ? 1 : prev + 1))
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Before / After NDVI Comparison Viewer */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#101014] p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#2DD4BF]">
                Illustrative Sentinel-2 Bi-Temporal Comparison
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F5F7]">
                NDVI Canopy Slider &amp; Clearing Polygon
              </h3>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/[0.1] bg-[#09090D] px-3 py-1.5 font-mono text-[11px] text-[#A1A1AA]">
              <input
                type="checkbox"
                checked={cloudMask}
                onChange={(e) => setCloudMask(e.target.checked)}
                className="accent-[#14B8A6]"
              />
              <span>SCL Cloud Mask</span>
            </label>
          </div>

          {/* Interactive Split Canvas */}
          <div className="relative mt-4 h-64 w-full overflow-hidden rounded-xl border border-white/[0.1] bg-[#06120F]">
            {/* After (NDVI Loss) Layer */}
            <svg viewBox="0 0 500 240" className="h-full w-full" preserveAspectRatio="none">
              <rect width="500" height="240" fill="#071B17" />
              <circle cx="140" cy="110" r="80" fill="#0F3D33" />
              <circle cx="330" cy="120" r="95" fill="#114438" />
              {/* Loss Zone */}
              <polygon
                points="230,78 305,72 325,132 268,162 215,126"
                fill="rgba(251,113,133,0.45)"
                stroke="#FB7185"
                strokeWidth="2"
              />
              {!cloudMask && (
                <ellipse cx="385" cy="60" rx="58" ry="26" fill="rgba(255,255,255,0.45)" />
              )}
            </svg>

            <div className="pointer-events-none absolute bottom-3 right-3 rounded bg-black/70 px-2.5 py-1 font-mono text-[10px] text-[#FFE4E6] border border-[#FB7185]/40">
              CHG_POLY_001 · -59.2% NDVI · 2.73 ha
            </div>

            {/* Before (Healthy Canopy) Clipped Overlay */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-[#2DD4BF]"
              style={{ width: `${slider}%` }}
            >
              <svg viewBox="0 0 500 240" className="h-full w-[500px] max-w-none" preserveAspectRatio="none">
                <rect width="500" height="240" fill="#052E24" />
                <circle cx="140" cy="110" r="80" fill="#0D5C49" />
                <circle cx="330" cy="120" r="95" fill="#0F6B54" />
                <circle cx="270" cy="115" r="55" fill="#10B981" opacity="0.45" />
                <text x="24" y="28" fill="#A7F3D0" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  T0 BASELINE (DENSE CANOPY)
                </text>
              </svg>
            </div>

            <div className="pointer-events-none absolute right-3 top-3 rounded bg-black/60 px-2 py-1 font-mono text-[10px] text-[#FB7185]">
              T1 POST-EVENT (SIMULATED)
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <span className="font-mono text-[11px] text-[#71717A]">T0</span>
            <input
              type="range"
              min={5}
              max={95}
              value={slider}
              aria-label="Before and after vegetation comparison slider"
              onChange={(e) => setSlider(Number(e.target.value))}
              className="w-full accent-[#14B8A6]"
            />
            <span className="font-mono text-[11px] text-[#2DD4BF]">T1</span>
          </div>
        </div>

        {/* Investigation Sequence & Explainable Risk */}
        <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#101014] p-5 lg:col-span-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-xs text-[#2DD4BF]">
              <Layers size={14} />
              <span>INVESTIGATION PIPELINE</span>
            </div>
            <button
              type="button"
              onClick={advanceSequence}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#14B8A6] px-3 py-1.5 text-xs font-semibold text-[#050505] transition hover:brightness-110"
            >
              <Play size={12} />
              <span>{seqIndex === 0 ? 'Run Sequence' : seqIndex >= INVESTIGATION_STEPS.length ? 'Restart' : 'Next Step'}</span>
            </button>
          </div>

          <div className="space-y-2">
            {INVESTIGATION_STEPS.map((step, i) => (
              <div
                key={step}
                className={`rounded-xl border px-3 py-2 text-xs transition ${
                  seqIndex > i
                    ? 'border-[#14B8A6]/45 bg-[#14B8A6]/10 text-[#F5F5F7]'
                    : 'border-white/[0.06] bg-[#09090D] text-[#71717A]'
                }`}
              >
                <span className="mr-2 font-mono text-[10px]">0{i + 1}</span>
                {step}
              </div>
            ))}
          </div>

          {/* Risk Factor Breakdown */}
          <div className="rounded-xl border border-white/[0.08] bg-[#09090D] p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                EXPLAINABLE RISK SCORE
              </span>
              <span className="font-display text-lg font-bold text-[#FB7185]">
                {seqIndex >= INVESTIGATION_STEPS.length ? '91 / 100' : 'Pending'}
              </span>
            </div>
            <div className="mt-3 space-y-1.5">
              {RISK_FACTORS.map((f) => (
                <div key={f.name} className="flex items-center justify-between font-mono text-[10px] text-[#A1A1AA]">
                  <span>{f.name}</span>
                  <span className="text-[#2DD4BF]">+{f.points}/{f.max}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/[0.07] p-3 text-[11px] text-[#E4E4E7]">
            <ShieldAlert size={15} className="mt-0.5 shrink-0 text-[#F59E0B]" />
            <span>
              Alert classification: <strong>Suspicious Forest Change — Field Investigation Required</strong>. Automated detection never issues legal determinations.
            </span>
          </div>
          <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#71717A]">
            <AlertCircle size={11} /> Synthetic NDVI &amp; corridor values shown for interactive walkthrough.
          </p>
        </div>
      </div>
    </div>
  )
}
