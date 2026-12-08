import { useEffect, useState } from 'react'
import { Bell, Bluetooth, BluetoothConnected, Droplets, Play, ShieldAlert, Timer } from 'lucide-react'

export function LensGuardDemo() {
  const [bleConnected, setBleConnected] = useState<boolean>(true)
  const [caseOpen, setCaseOpen] = useState<boolean>(false)
  const [wearSeconds, setWearSeconds] = useState<number>(21840) // 06h 04m sample
  const [cleaningSeconds, setCleaningSeconds] = useState<number>(0)
  const [turbidityRaw, setTurbidityRaw] = useState<number>(340)
  const [openDurationSec, setOpenDurationSec] = useState<number>(0)

  // Wear timer increments when lenses are out (case closed after removal) or simulated
  useEffect(() => {
    if (!bleConnected) return
    const interval = setInterval(() => {
      if (!caseOpen) {
        setWearSeconds((s) => s + 1)
        setOpenDurationSec(0)
      } else {
        setOpenDurationSec((s) => s + 1)
      }
      if (cleaningSeconds > 0) {
        setCleaningSeconds((c) => Math.max(0, c - 1))
      }
    }, 1000)
    return () => clearInterval(interval)
  }, [bleConnected, caseOpen, cleaningSeconds])

  const formatDuration = (sec: number) => {
    const h = Math.floor(sec / 3600)
    const m = Math.floor((sec % 3600) / 60)
    const s = sec % 60
    return `${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`
  }

  const solutionStatus =
    turbidityRaw < 450 ? 'Clear Solution' : turbidityRaw < 750 ? 'Moderate Turbidity' : 'Replace Solution'

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-12">
        {/* ESP32 Smart Case Hardware Simulator */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#101014] p-5 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#FB7185]">
                ESP32 Smart Case Telemetry (Mock BLE)
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F5F7]">
                LensGuard-ESP32 Hardware State
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setBleConnected((c) => !c)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs transition ${
                bleConnected
                  ? 'border-[#22D3EE]/50 bg-[#22D3EE]/15 text-[#22D3EE]'
                  : 'border-white/[0.1] bg-[#09090D] text-[#71717A]'
              }`}
            >
              {bleConnected ? <BluetoothConnected size={14} /> : <Bluetooth size={14} />}
              <span>{bleConnected ? 'BLE Connected' : 'Reconnect BLE'}</span>
            </button>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setCaseOpen((o) => !o)}
              className={`rounded-xl border p-4 text-left transition ${
                caseOpen
                  ? 'border-[#FB7185]/50 bg-[#FB7185]/10'
                  : 'border-[#34D399]/40 bg-[#34D399]/10'
              }`}
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                IR SENSOR (GPIO 13)
              </span>
              <p className="mt-1 font-display text-base font-bold text-[#F5F5F7]">
                {caseOpen ? 'Case: OPEN' : 'Case: CLOSED'}
              </p>
              <p className="mt-1 text-[11px] text-[#A1A1AA]">
                Click to simulate {caseOpen ? 'inserting / closing case' : 'opening / removing lens'}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setCleaningSeconds(30)}
              disabled={!bleConnected || cleaningSeconds > 0}
              className="rounded-xl border border-white/[0.1] bg-[#09090D] p-4 text-left transition hover:border-[#22D3EE]/50 disabled:opacity-60"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                VIBRATION MOTOR (GPIO 5)
              </span>
              <p className="mt-1 flex items-center gap-2 font-display text-base font-bold text-[#22D3EE]">
                <Play size={14} />
                {cleaningSeconds > 0 ? `Cleaning: ${cleaningSeconds}s` : 'Start 30s Care Cycle'}
              </p>
              <p className="mt-1 text-[11px] text-[#A1A1AA]">
                Sends BLE START_CLEANING command
              </p>
            </button>
          </div>

          {/* Turbidity Slider */}
          <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#09090D] p-4">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="flex items-center gap-1.5 text-[#A1A1AA]">
                <Droplets size={14} className="text-[#22D3EE]" />
                Turbidity Sensor (GPIO 34)
              </span>
              <span className="text-[#F5F5F7]">
                {turbidityRaw} ADC · {solutionStatus}
              </span>
            </div>
            <input
              type="range"
              min={150}
              max={950}
              value={turbidityRaw}
              aria-label="Simulated solution turbidity reading"
              onChange={(e) => setTurbidityRaw(Number(e.target.value))}
              className="mt-3 w-full accent-[#22D3EE]"
            />
          </div>

          {caseOpen && openDurationSec >= 5 && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#F59E0B]/40 bg-[#F59E0B]/10 p-3 text-xs text-[#FDE68A]">
              <Bell size={15} className="shrink-0 text-[#F59E0B]" />
              <span>
                Open-case reminder active ({openDurationSec}s open — ESP32 hardware buzzer triggers at 120s).
              </span>
            </div>
          )}
        </div>

        {/* Flutter Companion App Simulation */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#101014] p-5 lg:col-span-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
            Flutter Companion App View (Simulated)
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F5F7]">
            Wear-Time &amp; Care History
          </h3>

          <div className="mt-4 space-y-3 rounded-2xl border border-white/[0.1] bg-[#09090D] p-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
                <Timer size={14} className="text-[#FB7185]" />
                Current Wear Session
              </span>
              <span className="rounded-full border border-white/[0.1] px-2.5 py-0.5 font-mono text-[10px] text-[#34D399]">
                Limit: 10h 00m
              </span>
            </div>
            <p className="font-display text-3xl font-bold text-[#F5F5F7]">
              {formatDuration(wearSeconds)}
            </p>

            <div className="grid grid-cols-2 gap-2.5 pt-2 font-mono text-[11px]">
              <div className="rounded-xl border border-white/[0.07] bg-[#101014] p-3">
                <span className="block text-[10px] text-[#71717A]">LAST CLEANING</span>
                <span className="text-[#F5F5F7]">
                  {cleaningSeconds > 0 ? 'In progress...' : 'Completed · 30s cycle'}
                </span>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#101014] p-3">
                <span className="block text-[10px] text-[#71717A]">REPLACEMENT SCHEDULE</span>
                <span className="text-[#22D3EE]">Day 11 of 14</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl border border-white/[0.08] bg-[#09090D] p-3.5 text-[11px] text-[#A1A1AA]">
            <ShieldAlert size={15} className="mt-0.5 shrink-0 text-[#FB7185]" />
            <span>
              Illustrative companion workflow only. Assisted vibration agitation and turbidity monitoring are not clinically validated disinfection and do not constitute medical advice.
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
