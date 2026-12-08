import { useEffect, useState } from 'react'
import { Activity, AlertTriangle, CheckCircle2, Play, RotateCcw, ShieldCheck } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

type ScenarioKey = 'memory' | 'failure' | 'latency'

interface ScenarioDef {
  id: ScenarioKey
  label: string
  faultService: string
  diagnosis: string
  routeMode: string
  action: string
  requiresApproval: boolean
  series: Array<{ t: string; latency: number; memory: number; cpu: number }>
}

const SCENARIOS: Record<ScenarioKey, ScenarioDef> = {
  memory: {
    id: 'memory',
    label: 'High Memory Usage',
    faultService: 'orders-service',
    diagnosis: 'Memory leak pattern in Orders worker pool (L2 Cosine Similarity match: 0.91)',
    routeMode: 'L2 Memory → SafetyPolicy Allowlist',
    action: 'Graceful container restart: sentinelloop-orders',
    requiresApproval: false,
    series: [
      { t: '00s', latency: 42, memory: 185, cpu: 18 },
      { t: '10s', latency: 58, memory: 290, cpu: 26 },
      { t: '20s', latency: 145, memory: 430, cpu: 44 },
      { t: '30s', latency: 380, memory: 492, cpu: 62 },
      { t: '40s', latency: 62, memory: 192, cpu: 22 },
      { t: '50s', latency: 46, memory: 188, cpu: 19 },
    ],
  },
  failure: {
    id: 'failure',
    label: 'Service Failure',
    faultService: 'inventory-service',
    diagnosis: 'Container outage detected on Inventory dependency; Gateway & Orders cascade suppressed',
    routeMode: 'LocalSpecialistProvider (0 LLM calls)',
    action: 'Restart container: sentinelloop-inventory + 6/6 /work probes',
    requiresApproval: false,
    series: [
      { t: '00s', latency: 39, memory: 160, cpu: 15 },
      { t: '10s', latency: 44, memory: 164, cpu: 16 },
      { t: '20s', latency: 640, memory: 0, cpu: 0 },
      { t: '30s', latency: 590, memory: 0, cpu: 0 },
      { t: '40s', latency: 85, memory: 152, cpu: 28 },
      { t: '50s', latency: 48, memory: 158, cpu: 17 },
    ],
  },
  latency: {
    id: 'latency',
    label: 'Elevated Latency',
    faultService: 'orders:v2',
    diagnosis: 'Post-release p95 latency regression (>400ms) isolated to orders:v2 deployment',
    routeMode: 'Isolation Forest + Gemini RCA',
    action: 'Rollback orders:v2 → orders:v1 (Token Approval Gate)',
    requiresApproval: true,
    series: [
      { t: '00s', latency: 45, memory: 175, cpu: 20 },
      { t: '10s', latency: 290, memory: 215, cpu: 52 },
      { t: '20s', latency: 515, memory: 245, cpu: 78 },
      { t: '30s', latency: 495, memory: 242, cpu: 75 },
      { t: '40s', latency: 72, memory: 180, cpu: 24 },
      { t: '50s', latency: 51, memory: 176, cpu: 19 },
    ],
  },
}

const PIPELINE_STEPS = [
  'Telemetry Anomaly Detected',
  'Root Cause & Memory Lookup',
  'SafetyPolicy Authorization',
  'Corrective Action Executed',
  '6/6 /work Probes Verified',
]

export function SentinelDemo() {
  const [scenarioKey, setScenarioKey] = useState<ScenarioKey>('memory')
  const [stepIndex, setStepIndex] = useState<number>(0)
  const [running, setRunning] = useState<boolean>(false)
  const [approvedRollback, setApprovedRollback] = useState<boolean>(false)

  const scenario = SCENARIOS[scenarioKey]

  useEffect(() => {
    if (!running) return
    if (stepIndex >= PIPELINE_STEPS.length) {
      setRunning(false)
      return
    }
    if (scenario.requiresApproval && stepIndex === 2 && !approvedRollback) {
      return
    }
    const timer = setTimeout(() => {
      setStepIndex((prev) => prev + 1)
    }, 850)
    return () => clearTimeout(timer)
  }, [running, stepIndex, scenario.requiresApproval, approvedRollback])

  const triggerScenario = (key: ScenarioKey) => {
    setScenarioKey(key)
    setStepIndex(1)
    setApprovedRollback(false)
    setRunning(true)
  }

  const reset = () => {
    setRunning(false)
    setStepIndex(0)
    setApprovedRollback(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#101014] p-4">
        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => triggerScenario(key)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                scenarioKey === key
                  ? 'border-[#8B5CF6]/60 bg-[#8B5CF6]/20 text-[#F5F5F7]'
                  : 'border-white/[0.08] bg-[#09090D] text-[#A1A1AA] hover:text-[#F5F5F7]'
              }`}
            >
              <Play size={12} />
              <span>Simulate {SCENARIOS[key].label}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#09090D] px-3 py-2 font-mono text-xs text-[#A1A1AA] hover:text-[#F5F5F7]"
        >
          <RotateCcw size={13} />
          Reset
        </button>
      </div>

      {/* Pipeline State Timeline */}
      <div className="grid gap-3 sm:grid-cols-5">
        {PIPELINE_STEPS.map((label, idx) => {
          const done = stepIndex > idx
          const active = stepIndex === idx && running
          const awaiting = scenario.requiresApproval && idx === 2 && stepIndex === 2 && !approvedRollback

          return (
            <div
              key={label}
              className={`rounded-xl border p-3.5 transition ${
                done
                  ? 'border-[#34D399]/40 bg-[#34D399]/[0.07]'
                  : awaiting
                    ? 'border-[#F59E0B]/50 bg-[#F59E0B]/10'
                    : active
                      ? 'border-[#8B5CF6]/50 bg-[#8B5CF6]/10'
                      : 'border-white/[0.07] bg-[#101014]'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-[#71717A]">STAGE 0{idx + 1}</span>
                {done ? (
                  <CheckCircle2 size={13} className="text-[#34D399]" />
                ) : awaiting ? (
                  <AlertTriangle size={13} className="text-[#F59E0B]" />
                ) : (
                  <Activity size={13} className={active ? 'text-[#8B5CF6]' : 'text-[#71717A]'} />
                )}
              </div>
              <p className="mt-2 text-xs font-medium text-[#F5F5F7]">{label}</p>
            </div>
          )
        })}
      </div>

      {/* Human Rollback Approval Gate for Scenario 3 */}
      {scenario.requiresApproval && stepIndex === 2 && !approvedRollback && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#F59E0B]/40 bg-[#F59E0B]/10 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck size={20} className="mt-0.5 text-[#F59E0B]" />
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
                AWAITING_APPROVAL · Rollback Guardrail
              </p>
              <p className="mt-1 text-xs text-[#E4E4E7]">
                SafetyPolicy requires explicit authorization before executing rollback on{' '}
                <span className="font-mono">{scenario.faultService}</span>.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setApprovedRollback(true)
              setRunning(true)
            }}
            className="rounded-xl bg-[#F59E0B] px-4 py-2 text-xs font-semibold text-[#050505] transition hover:brightness-110"
          >
            Authorize Rollback to v1
          </button>
        </div>
      )}

      {/* Telemetry Chart & Incident Diagnosis */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="rounded-2xl border border-white/[0.08] bg-[#101014] p-5 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                Simulated Telemetry Trace
              </p>
              <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                {scenario.faultService} — Latency (ms) &amp; Memory (MB)
              </h3>
            </div>
            <span className="rounded-md border border-white/[0.08] bg-[#09090D] px-2.5 py-1 font-mono text-[10px] text-[#71717A]">
              ILLUSTRATIVE DATA
            </span>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={scenario.series}>
                <defs>
                  <linearGradient id="latGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="memGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="t" stroke="#71717A" fontSize={11} />
                <YAxis stroke="#71717A" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#09090D',
                    borderColor: 'rgba(255,255,255,0.12)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="latency" name="p95 Latency (ms)" stroke="#8B5CF6" fill="url(#latGrad)" />
                <Area type="monotone" dataKey="memory" name="Memory (MB)" stroke="#22D3EE" fill="url(#memGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-[#101014] p-5 lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#8B5CF6]">
            Incident Diagnosis &amp; Audit Log
          </p>
          <div className="rounded-xl border border-white/[0.07] bg-[#09090D] p-3.5 text-xs">
            <span className="font-mono text-[10px] text-[#71717A]">TARGET SERVICE</span>
            <p className="mt-1 font-mono font-semibold text-[#F5F5F7]">{scenario.faultService}</p>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-[#09090D] p-3.5 text-xs">
            <span className="font-mono text-[10px] text-[#71717A]">ROUTING DECISION</span>
            <p className="mt-1 text-[#22D3EE]">{scenario.routeMode}</p>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-[#09090D] p-3.5 text-xs">
            <span className="font-mono text-[10px] text-[#71717A]">ROOT CAUSE SUMMARY</span>
            <p className="mt-1 leading-relaxed text-[#A1A1AA]">{scenario.diagnosis}</p>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-[#09090D] p-3.5 text-xs">
            <span className="font-mono text-[10px] text-[#71717A]">PLANNED RECOVERY</span>
            <p className="mt-1 text-[#34D399]">{scenario.action}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
