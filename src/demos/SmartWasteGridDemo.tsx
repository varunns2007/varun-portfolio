import { useMemo, useState } from 'react'
import { Route, Sparkles, Truck } from 'lucide-react'

type WasteCategory = 'wet' | 'dry' | 'recyclable'

interface SimulatedBin {
  id: string
  zone: string
  x: number
  y: number
  fill: number
  stream: WasteCategory
}

const STREAM_PROFILES: Record<
  WasteCategory,
  { label: string; confidence: number; lhv: string; kwhPerTon: number; co2OffsetKg: number }
> = {
  wet: {
    label: 'Wet / Organic Stream (Class 0)',
    confidence: 0.89,
    lhv: '6.8 MJ/kg (Biomethanation target)',
    kwhPerTon: 410,
    co2OffsetKg: 315,
  },
  dry: {
    label: 'Dry Combustible Stream (Class 1)',
    confidence: 0.84,
    lhv: '14.2 MJ/kg (RDF / WtE target)',
    kwhPerTon: 620,
    co2OffsetKg: 480,
  },
  recyclable: {
    label: 'Recyclable Polymer & Metal (Class 2)',
    confidence: 0.91,
    lhv: 'Material Recovery Facility (MRF)',
    kwhPerTon: 530,
    co2OffsetKg: 690,
  },
}

const INITIAL_BINS: SimulatedBin[] = [
  { id: 'BIN-A1', zone: 'North Market', x: 55, y: 45, fill: 86, stream: 'wet' },
  { id: 'BIN-B2', zone: 'Tech Park', x: 145, y: 38, fill: 78, stream: 'recyclable' },
  { id: 'BIN-C3', zone: 'Transit Hub', x: 225, y: 95, fill: 62, stream: 'dry' },
  { id: 'BIN-D4', zone: 'Residential East', x: 115, y: 125, fill: 84, stream: 'wet' },
]

export function SmartWasteGridDemo() {
  const [selectedStream, setSelectedStream] = useState<WasteCategory>('wet')
  const [bins, setBins] = useState<SimulatedBin[]>(INITIAL_BINS)
  const [routeOptimized, setRouteOptimized] = useState<boolean>(false)

  const profile = STREAM_PROFILES[selectedStream]
  const priorityBins = useMemo(() => bins.filter((b) => b.fill >= 75), [bins])

  const updateFill = (id: string, fill: number) => {
    setRouteOptimized(false)
    setBins((prev) => prev.map((b) => (b.id === id ? { ...b, fill } : b)))
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Vision Stream Classifier Simulator */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#101014] p-5 lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#34D399]">
            1. Simulated Conveyor Classification
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F5F7]">
            Select Illustrative Waste Stream
          </h3>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {(['wet', 'dry', 'recyclable'] as WasteCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedStream(cat)}
                className={`rounded-xl border px-3 py-2.5 font-mono text-xs uppercase transition ${
                  selectedStream === cat
                    ? 'border-[#34D399] bg-[#34D399]/15 text-[#34D399]'
                    : 'border-white/[0.08] bg-[#09090D] text-[#A1A1AA] hover:text-[#F5F5F7]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-5 space-y-2.5 rounded-xl border border-white/[0.08] bg-[#09090D] p-4 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[#71717A]">DETECTED CLASS</span>
              <span className="font-mono font-semibold text-[#34D399]">
                {(profile.confidence * 100).toFixed(0)}% conf (sample)
              </span>
            </div>
            <p className="font-medium text-[#F5F5F7]">{profile.label}</p>
            <div className="grid grid-cols-2 gap-2 border-t border-white/[0.07] pt-3 font-mono">
              <div>
                <span className="block text-[10px] text-[#71717A]">EST. ENERGY</span>
                <span className="text-[#F5F5F7]">{profile.kwhPerTon} kWh/t</span>
              </div>
              <div>
                <span className="block text-[10px] text-[#71717A]">CO2E OFFSET</span>
                <span className="text-[#22D3EE]">{profile.co2OffsetKg} kg/t</span>
              </div>
            </div>
            <p className="pt-1 font-mono text-[11px] text-[#A1A1AA]">{profile.lhv}</p>
          </div>
        </div>

        {/* Bin Fill Sliders & Routing */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#101014] p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                2. Simulated Bin Fill Thresholds (&gt;75%) &amp; Dispatch
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F5F7]">
                Adjust Fill Levels &amp; Trigger Route Schedule
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setRouteOptimized(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#34D399] px-4 py-2 text-xs font-semibold text-[#050505] transition hover:brightness-110"
            >
              <Route size={14} />
              <span>Compute Sample Route</span>
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {bins.map((bin) => {
              const high = bin.fill >= 75
              return (
                <div
                  key={bin.id}
                  className="rounded-xl border border-white/[0.07] bg-[#09090D] p-3.5"
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-[#F5F5F7]">
                      {bin.id} · {bin.zone}
                    </span>
                    <span className={high ? 'text-[#34D399]' : 'text-[#71717A]'}>
                      {bin.fill}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={100}
                    value={bin.fill}
                    aria-label={`${bin.id} fill level percentage`}
                    onChange={(e) => updateFill(bin.id, Number(e.target.value))}
                    className="mt-2.5 w-full accent-[#34D399]"
                  />
                  <p className="mt-1 font-mono text-[10px] text-[#71717A]">
                    {high ? 'Queued for collection (>75%)' : 'Deferred — below threshold'}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Route Map Visualization */}
          <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#070B0A] p-4">
            <div className="mb-2 flex items-center justify-between font-mono text-[11px]">
              <span className="flex items-center gap-1.5 text-[#A1A1AA]">
                <Truck size={13} className="text-[#34D399]" />
                {routeOptimized
                  ? `MILP / Heuristic Allocation: ${priorityBins.length} priority stops scheduled`
                  : 'Click "Compute Sample Route" to generate dispatch path'}
              </span>
              <span className="text-[#71717A]">SIMULATED GRAPH</span>
            </div>

            <svg viewBox="0 0 320 155" className="w-full" role="img" aria-label="Simulated municipal waste route">
              {/* Depot */}
              <rect x="14" y="114" width="22" height="22" rx="5" fill="#22D3EE" opacity="0.2" stroke="#22D3EE" />
              <text x="25" y="148" textAnchor="middle" fill="#22D3EE" fontSize="8" fontFamily="JetBrains Mono, monospace">DEPOT</text>

              {/* Processing Plant */}
              <rect x="272" y="26" width="26" height="26" rx="6" fill="#34D399" opacity="0.2" stroke="#34D399" />
              <text x="285" y="65" textAnchor="middle" fill="#34D399" fontSize="8" fontFamily="JetBrains Mono, monospace">PLANT</text>

              {/* Path */}
              {routeOptimized && priorityBins.length > 0 && (
                <polyline
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="2"
                  strokeDasharray="5 3"
                  points={`25,125 ${priorityBins.map((b) => `${b.x},${b.y}`).join(' ')} 285,39`}
                />
              )}

              {bins.map((bin) => {
                const high = bin.fill >= 75
                return (
                  <g key={bin.id}>
                    <circle
                      cx={bin.x}
                      cy={bin.y}
                      r={high ? 8 : 6}
                      fill={high ? '#34D399' : '#3F3F46'}
                    />
                    <text
                      x={bin.x}
                      y={bin.y - 12}
                      textAnchor="middle"
                      fill={high ? '#F5F5F7' : '#71717A'}
                      fontSize="8.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {bin.id} ({bin.fill}%)
                    </text>
                  </g>
                )
              })}
            </svg>

            <p className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-[#71717A]">
              <Sparkles size={11} className="text-[#34D399]" />
              Note: Demonstrates classical MILP / threshold scheduling logic — not live quantum hardware execution.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
