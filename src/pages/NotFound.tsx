import { Link } from 'react-router-dom'
import { ArrowLeft, Terminal } from 'lucide-react'

export function NotFound() {
  return (
    <main className="relative z-10 flex min-h-[75vh] items-center justify-center px-4 pt-24">
      <div className="max-w-md rounded-2xl border border-white/[0.1] bg-[#101014] p-8 text-center shadow-obsidian">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.1] bg-[#09090D] text-[#22D3EE]">
          <Terminal size={22} />
        </div>
        <p className="mt-4 font-mono text-xs uppercase tracking-widest text-[#71717A]">
          ERROR 404 // ROUTE NOT FOUND
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F5F5F7]">
          Signal Outside Topology
        </h1>
        <p className="mt-3 text-sm text-[#A1A1AA]">
          The requested portfolio route does not exist. Return to the main interface to inspect projects and documentation.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-5 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
        >
          <ArrowLeft size={14} />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  )
}
