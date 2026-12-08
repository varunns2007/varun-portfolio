import { useState } from 'react'
import { Activity, Cpu, Eye, Layers, MapPin, Radio, ShieldCheck, Sparkles, Wifi } from 'lucide-react'
import type { ProjectId } from '../../data/projects'

export function SentinelVisual() {
  const [phase, setPhase] = useState<'nominal' | 'anomaly' | 'recovered'>('nominal')

  return (
    <div className="relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07070B] p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(139,92,246,0.16),transparent_55%),radial-gradient(circle_at_25%_85%,rgba(59,130,246,0.12),transparent_50%)]"
      />

      {/* Top HUD */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
          <Activity size={13} className="text-[#8B5CF6]" />
          <span>SENTINELLOOP // TOPOLOGY</span>
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#101014] p-0.5 font-mono text-[10px]">
          {(['nominal', 'anomaly', 'recovered'] as const).map((state) => (
            <button
              key={state}
              type="button"
              onClick={() => setPhase(state)}
              className={`rounded-md px-2 py-1 uppercase transition ${
                phase === state
                  ? state === 'anomaly'
                    ? 'bg-[#FB7185]/20 text-[#FB7185]'
                    : state === 'recovered'
                      ? 'bg-[#34D399]/20 text-[#34D399]'
                      : 'bg-[#8B5CF6]/25 text-[#F5F5F7]'
                  : 'text-[#71717A] hover:text-[#A1A1AA]'
              }`}
            >
              {state}
            </button>
          ))}
        </div>
      </div>

      {/* 3-Tier Microservice SVG Diagram */}
      <div className="relative z-10 my-4 space-y-3">
        <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
          <div className="rounded-lg border border-white/[0.06] bg-[#101014]/90 px-2.5 py-2">
            <span className="block text-[#71717A]">TELEMETRY</span>
            <span className={phase === 'anomaly' ? 'text-[#F59E0B]' : 'text-[#34D399]'}>
              {phase === 'anomaly' ? 'ANOMALY (2.0s)' : '2.0s NOMINAL'}
            </span>
          </div>
          <div className="rounded-lg border border-white/[0.06] bg-[#101014]/90 px-2.5 py-2">
            <span className="block text-[#71717A]">P95 LATENCY</span>
            <span className={phase === 'anomaly' ? 'text-[#FB7185]' : 'text-[#F5F5F7]'}>
              {phase === 'anomaly' ? '515 ms' : phase === 'recovered' ? '48.2 ms' : '42.0 ms'}
            </span>
          </div>
          <div className="rounded-lg border border-white/[0.06] bg-[#101014]/90 px-2.5 py-2">
            <span className="block text-[#71717A]">MEMORY HIT</span>
            <span className="text-[#22D3EE]">
              {phase === 'recovered' ? 'L1 CACHED' : 'L2/L3 SYNC'}
            </span>
          </div>
        </div>
        <svg viewBox="0 0 460 170" className="w-full" role="img" aria-label="Three-tier microservice dependency diagram">
          {/* Connections */}
          <path
            d="M115 65 L195 65"
            stroke={phase === 'anomaly' ? '#F59E0B' : '#8B5CF6'}
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <path
            d="M265 65 L345 65"
            stroke={phase === 'anomaly' ? '#FB7185' : '#34D399'}
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          {/* Memory Feedback Loop */}
          <path
            d="M380 96 C380 142, 80 142, 80 96"
            fill="none"
            stroke="rgba(34,211,238,0.45)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <text x="230" y="149" textAnchor="middle" fill="#22D3EE" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            L1 TTL → L2 COSINE → L3 SQLITE · SAFETY POLICY GATE
          </text>

          {/* Gateway Node */}
          <g transform="translate(20,30)">
            <rect width="95" height="68" rx="12" fill="#101018" stroke="rgba(139,92,246,0.5)" strokeWidth="1.2" />
            <text x="12" y="24" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace">TIER 01</text>
            <text x="12" y="42" fill="#F5F5F7" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">Gateway</text>
            <text x="12" y="57" fill="#34D399" fontSize="9.5" fontFamily="JetBrains Mono, monospace">p95: {phase === 'anomaly' ? '312ms' : '48ms'}</text>
          </g>

          {/* Orders Node */}
          <g transform="translate(182,30)">
            <rect
              width="95"
              height="68"
              rx="12"
              fill="#101018"
              stroke={phase === 'anomaly' ? '#F59E0B' : 'rgba(59,130,246,0.55)'}
              strokeWidth="1.4"
            />
            <text x="12" y="24" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace">TIER 02</text>
            <text x="12" y="42" fill="#F5F5F7" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">Orders</text>
            <text
              x="12"
              y="57"
              fill={phase === 'anomaly' ? '#F59E0B' : '#34D399'}
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {phase === 'anomaly' ? 'CASCADE WARN' : '6/6 PROBES OK'}
            </text>
          </g>

          {/* Inventory Node */}
          <g transform="translate(344,30)">
            <rect
              width="95"
              height="68"
              rx="12"
              fill="#101018"
              stroke={
                phase === 'anomaly'
                  ? '#FB7185'
                  : phase === 'recovered'
                    ? '#34D399'
                    : 'rgba(34,211,238,0.5)'
              }
              strokeWidth="1.4"
            />
            <text x="12" y="24" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace">TIER 03</text>
            <text x="12" y="42" fill="#F5F5F7" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">Inventory</text>
            <text
              x="12"
              y="57"
              fill={phase === 'anomaly' ? '#FB7185' : '#34D399'}
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {phase === 'anomaly' ? 'CONTAINER DOWN' : phase === 'recovered' ? 'RESTARTED' : 'UP · 24ms'}
            </text>
          </g>
        </svg>
      </div>

      {/* Bottom Status Strip */}
      <div className="relative z-10 grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="rounded-lg border border-white/[0.06] bg-[#101014] px-2.5 py-2">
          <span className="block text-[#71717A]">DETECTION</span>
          <span className="text-[#F5F5F7]">Isolation Forest</span>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-[#101014] px-2.5 py-2">
          <span className="block text-[#71717A]">RCA ENGINE</span>
          <span className="text-[#A78BFA]">RF + Gemini</span>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-[#101014] px-2.5 py-2">
          <span className="block text-[#71717A]">GUARDRAIL</span>
          <span className="flex items-center gap-1 text-[#34D399]">
            <ShieldCheck size={11} /> SafetyPolicy
          </span>
        </div>
      </div>
    </div>
  )
}

export function SmartWasteVisual() {
  const [view, setView] = useState<'grid' | 'yolo'>('grid')

  const bins = [
    { id: 'BIN-01', stream: 'Wet', fill: 88, priority: true },
    { id: 'BIN-02', stream: 'Recyclable', fill: 79, priority: true },
    { id: 'BIN-03', stream: 'Dry', fill: 42, priority: false },
    { id: 'BIN-04', stream: 'Wet', fill: 84, priority: true },
  ]

  return (
    <div className="relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#070A09] p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(52,211,153,0.16),transparent_55%),radial-gradient(circle_at_15%_85%,rgba(34,211,238,0.1),transparent_50%)]"
      />

      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
          <MapPin size={13} className="text-[#34D399]" />
          <span>SMARTWASTE // LOGISTICS &amp; CV</span>
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#101014] p-0.5 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => setView('grid')}
            className={`rounded-md px-2 py-1 transition ${
              view === 'grid' ? 'bg-[#34D399]/20 text-[#34D399]' : 'text-[#71717A] hover:text-[#A1A1AA]'
            }`}
          >
            SMART-CITY GRID
          </button>
          <button
            type="button"
            onClick={() => setView('yolo')}
            className={`rounded-md px-2 py-1 transition ${
              view === 'yolo' ? 'bg-[#34D399]/20 text-[#34D399]' : 'text-[#71717A] hover:text-[#A1A1AA]'
            }`}
          >
            REPO YOLO OUTPUT
          </button>
        </div>
      </div>

      {view === 'grid' ? (
        <div className="relative z-10 my-4 grid gap-3 sm:grid-cols-2">
          <div className="space-y-2">
            {bins.map((bin) => (
              <div
                key={bin.id}
                className="rounded-xl border border-white/[0.07] bg-[#101014]/90 px-3 py-2"
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-[#F5F5F7]">{bin.id} · {bin.stream}</span>
                  <span className={bin.priority ? 'text-[#34D399]' : 'text-[#71717A]'}>
                    {bin.fill}% {bin.priority ? '· DISPATCH' : ''}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className={`h-full rounded-full ${bin.priority ? 'bg-[#34D399]' : 'bg-[#71717A]'}`}
                    style={{ width: `${bin.fill}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#0B1110] p-3">
            <svg viewBox="0 0 180 120" className="w-full" role="img" aria-label="Optimized waste collection route graph">
              <path
                d="M22 92 L58 34 L122 28 L156 84"
                fill="none"
                stroke="#34D399"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              <circle cx="22" cy="92" r="5" fill="#22D3EE" />
              <circle cx="58" cy="34" r="5" fill="#34D399" />
              <circle cx="122" cy="28" r="5" fill="#34D399" />
              <rect x="148" y="76" width="16" height="16" rx="4" fill="#10B981" />
              <text x="15" y="110" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono, monospace">DEPOT</text>
              <text x="132" y="110" fill="#34D399" fontSize="8" fontFamily="JetBrains Mono, monospace">WTE PLANT</text>
            </svg>
            <div className="mt-2 flex items-center justify-between border-t border-white/[0.06] pt-2 font-mono text-[10px]">
              <span className="text-[#71717A]">SOLVER</span>
              <span className="text-[#34D399]">MILP + OSRM ROUTE</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative z-10 my-4 overflow-hidden rounded-xl border border-white/[0.1] bg-[#09090D]">
          <img
            src="/images/projects/smartwastegrid-yolo.jpg"
            alt="Verified YOLO bounding-box detection and 3x3 sector grid output from SmartWasteGrid repository"
            className="h-44 w-full object-cover object-center"
            loading="lazy"
          />
          <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#101014] px-3 py-1.5 font-mono text-[10px] text-[#A1A1AA]">
            <span>Verified repo output (output_prediction.jpg)</span>
            <span className="text-[#34D399]">mAP50: 0.7409</span>
          </div>
        </div>
      )}

      <div className="relative z-10 grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="rounded-lg border border-white/[0.06] bg-[#101014] px-2.5 py-2">
          <span className="block text-[#71717A]">VISION MODEL</span>
          <span className="text-[#F5F5F7]">YOLO11s / v8</span>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-[#101014] px-2.5 py-2">
          <span className="block text-[#71717A]">CLASSES</span>
          <span className="text-[#34D399]">Wet · Dry · Recyc</span>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-[#101014] px-2.5 py-2">
          <span className="block text-[#71717A]">THRESHOLD</span>
          <span className="text-[#22D3EE]">&gt;75% Priority</span>
        </div>
      </div>
    </div>
  )
}

export function CanopixVisual() {
  const [layer, setLayer] = useState<'ndvi' | 'polygon' | 'risk'>('ndvi')

  return (
    <div className="relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060B0B] p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(20,184,166,0.18),transparent_55%),radial-gradient(circle_at_25%_80%,rgba(52,211,153,0.1),transparent_50%)]"
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
          <Layers size={13} className="text-[#14B8A6]" />
          <span>CANOPIX // SENTINEL-2 AOI</span>
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#101014] p-0.5 font-mono text-[10px]">
          {(['ndvi', 'polygon', 'risk'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setLayer(m)}
              className={`rounded-md px-2 py-1 uppercase transition ${
                layer === m ? 'bg-[#14B8A6]/25 text-[#2DD4BF]' : 'text-[#71717A] hover:text-[#A1A1AA]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Satellite Grid Visualization */}
      <div className="relative z-10 my-4 overflow-hidden rounded-xl border border-white/[0.08] bg-[#071110] p-4">
        <svg viewBox="0 0 420 155" className="w-full" role="img" aria-label="Sentinel-2 NDVI forest change detection overlay">
          {/* Topographic contour lines */}
          <path d="M10 35 Q120 10, 230 42 T410 30" fill="none" stroke="rgba(45,212,191,0.16)" strokeWidth="1" />
          <path d="M10 75 Q140 50, 260 85 T410 72" fill="none" stroke="rgba(45,212,191,0.14)" strokeWidth="1" />
          <path d="M10 115 Q130 98, 250 124 T410 110" fill="none" stroke="rgba(45,212,191,0.12)" strokeWidth="1" />

          {/* Forest canopy cluster */}
          <rect x="26" y="20" width="165" height="110" rx="10" fill="rgba(20,184,166,0.12)" stroke="rgba(45,212,191,0.28)" />
          {layer === 'ndvi' && (
            <>
              <circle cx="95" cy="70" r="34" fill="rgba(52,211,153,0.28)" />
              <circle cx="132" cy="86" r="24" fill="rgba(245,158,11,0.34)" />
              <circle cx="136" cy="88" r="13" fill="rgba(251,113,133,0.48)" />
            </>
          )}

          {/* Extracted GeoJSON Polygon */}
          <polygon
            points="116,66 154,62 164,95 130,108 108,88"
            fill={layer === 'polygon' ? 'rgba(251,113,133,0.35)' : 'rgba(251,113,133,0.18)'}
            stroke="#FB7185"
            strokeWidth="1.6"
            strokeDasharray={layer === 'polygon' ? '0' : '3 2'}
          />

          {/* Telemetry & Risk Panel inside SVG */}
          <g transform="translate(215, 20)">
            <rect width="185" height="110" rx="10" fill="rgba(16,16,20,0.9)" stroke="rgba(255,255,255,0.08)" />
            <text x="14" y="24" fill="#2DD4BF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
              {layer === 'risk' ? 'RISK BREAKDOWN (91/100)' : 'POLYGON: CHG_POLY_001'}
            </text>
            {layer === 'risk' ? (
              <>
                <text x="14" y="45" fill="#F5F5F7" fontSize="10" fontFamily="JetBrains Mono, monospace">+27 Change Severity</text>
                <text x="14" y="62" fill="#F5F5F7" fontSize="10" fontFamily="JetBrains Mono, monospace">+20 Missing Permit</text>
                <text x="14" y="79" fill="#F5F5F7" fontSize="10" fontFamily="JetBrains Mono, monospace">+18 Density Loss · +14 Route</text>
                <text x="14" y="96" fill="#F59E0B" fontSize="9" fontFamily="JetBrains Mono, monospace">INVESTIGATION REQUIRED</text>
              </>
            ) : (
              <>
                <text x="14" y="46" fill="#F5F5F7" fontSize="10.5" fontFamily="JetBrains Mono, monospace">NDVI Delta: -59.2%</text>
                <text x="14" y="65" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">Area: 2.73 ha · 10m GSD</text>
                <text x="14" y="84" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">Bands: B04 (665) / B08 (842)</text>
                <text x="14" y="101" fill="#2DD4BF" fontSize="9" fontFamily="JetBrains Mono, monospace">SCL CLOUD MASK APPLIED</text>
              </>
            )}
          </g>
        </svg>
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="rounded-lg border border-white/[0.06] bg-[#101014] px-2.5 py-2">
          <span className="block text-[#71717A]">SENSOR</span>
          <span className="text-[#F5F5F7]">Sentinel-2 MSI</span>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-[#101014] px-2.5 py-2">
          <span className="block text-[#71717A]">RESOLUTION</span>
          <span className="text-[#2DD4BF]">10 m / pixel</span>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-[#101014] px-2.5 py-2">
          <span className="block text-[#71717A]">3D ENGINE</span>
          <span className="text-[#34D399]">Three.js Canopy</span>
        </div>
      </div>
    </div>
  )
}

export function LensGuardVisual() {
  const [view, setView] = useState<'concept' | 'hardware'>('concept')

  return (
    <div className="relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#09080D] p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(251,113,133,0.16),transparent_55%),radial-gradient(circle_at_20%_85%,rgba(34,211,238,0.12),transparent_50%)]"
      />

      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
          <Eye size={13} className="text-[#FB7185]" />
          <span>LENSGUARD // HARDWARE + BLE</span>
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#101014] p-0.5 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => setView('concept')}
            className={`rounded-md px-2 py-1 transition ${
              view === 'concept' ? 'bg-[#FB7185]/20 text-[#FB7185]' : 'text-[#71717A] hover:text-[#A1A1AA]'
            }`}
          >
            COMPANION UI
          </button>
          <button
            type="button"
            onClick={() => setView('hardware')}
            className={`rounded-md px-2 py-1 transition ${
              view === 'hardware' ? 'bg-[#FB7185]/20 text-[#FB7185]' : 'text-[#71717A] hover:text-[#A1A1AA]'
            }`}
          >
            REAL PROTOTYPE
          </button>
        </div>
      </div>

      {view === 'concept' ? (
        <div className="relative z-10 my-4 grid items-center gap-3 sm:grid-cols-2">
          {/* Smart Case Concept Illustration */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.08] bg-[#101018]/90 p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#22D3EE]/60 bg-[#050505] shadow-[0_0_20px_rgba(34,211,238,0.2)]">
                <span className="font-mono text-xs font-semibold text-[#22D3EE]">L</span>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FB7185]/60 bg-[#050505] shadow-[0_0_20px_rgba(251,113,133,0.2)]">
                <span className="font-mono text-xs font-semibold text-[#FB7185]">R</span>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 font-mono text-[10px] text-[#A1A1AA]">
              <Radio size={12} className="text-[#FB7185]" />
              <span>ESP32 · IR + TURBIDITY</span>
            </div>
          </div>

          {/* Floating Mobile UI Card */}
          <div className="rounded-xl border border-white/[0.1] bg-[#12121B]/95 p-3.5 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#22D3EE] flex items-center gap-1">
                <Wifi size={11} /> BLE FFE0/FFE1
              </span>
              <span className="rounded-full bg-[#34D399]/15 px-2 py-0.5 font-mono text-[9px] text-[#34D399]">
                CLOSED
              </span>
            </div>
            <p className="mt-2 font-display text-lg font-bold text-[#F5F5F7]">06h 18m</p>
            <p className="text-[11px] text-[#A1A1AA]">Tracked wear window (concept UI)</p>
            <div className="mt-2.5 flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#09090D] px-2.5 py-1.5 font-mono text-[10px]">
              <span className="text-[#71717A]">AGITATION</span>
              <span className="text-[#FB7185]">30s CYCLE READY</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative z-10 my-4 overflow-hidden rounded-xl border border-white/[0.1] bg-[#09090D]">
          <img
            src="/images/projects/lensguard-hardware.png"
            alt="Verified ESP32 breadboard prototype with IR sensor, turbidity sensor, vibration motor, and buzzer"
            className="h-44 w-full object-cover object-center"
            loading="lazy"
          />
          <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#101014] px-3 py-1.5 font-mono text-[10px] text-[#A1A1AA]">
            <span>Verified hardware prototype (Image/image.png)</span>
            <span className="text-[#FB7185]">ESP32 + Sensors</span>
          </div>
        </div>
      )}

      <div className="relative z-10 grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="rounded-lg border border-white/[0.06] bg-[#101014] px-2.5 py-2">
          <span className="block text-[#71717A]">MCU</span>
          <span className="text-[#F5F5F7] flex items-center gap-1"><Cpu size={11} /> ESP32 BLE</span>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-[#101014] px-2.5 py-2">
          <span className="block text-[#71717A]">MOBILE</span>
          <span className="text-[#22D3EE]">Flutter Riverpod</span>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-[#101014] px-2.5 py-2">
          <span className="block text-[#71717A]">SAFETY</span>
          <span className="text-[#FB7185] flex items-center gap-1"><Sparkles size={11} /> 120s Alarm</span>
        </div>
      </div>
    </div>
  )
}

export function ProjectVisual({ projectId }: { projectId: ProjectId }) {
  switch (projectId) {
    case 'sentinel':
      return <SentinelVisual />
    case 'smartwastegrid':
      return <SmartWasteVisual />
    case 'canopix':
      return <CanopixVisual />
    case 'lensguard':
      return <LensGuardVisual />
  }
}
