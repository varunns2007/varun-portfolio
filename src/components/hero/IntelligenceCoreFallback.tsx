export function IntelligenceCoreFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-white/[0.08] bg-[#09090D]/80 p-6 shadow-obsidian">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(139,92,246,0.18),transparent_55%),radial-gradient(circle_at_68%_60%,rgba(34,211,238,0.14),transparent_50%)]"
      />
      <svg
        viewBox="0 0 420 420"
        className="relative z-10 h-full max-h-[380px] w-full max-w-[380px]"
        role="img"
        aria-label="VN Autonomous Intelligence Core Visualization"
      >
        <defs>
          <linearGradient id="ringA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="coreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>

        {/* Orbital rings */}
        <circle cx="210" cy="210" r="168" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 6" fill="none" />
        <ellipse cx="210" cy="210" rx="150" ry="62" transform="rotate(-24 210 210)" stroke="url(#ringA)" strokeWidth="1.2" fill="none" />
        <ellipse cx="210" cy="210" rx="150" ry="62" transform="rotate(32 210 210)" stroke="rgba(34,211,238,0.45)" strokeWidth="1.2" fill="none" />

        {/* Neural connections */}
        {[
          [210, 210, 96, 126],
          [210, 210, 326, 118],
          [210, 210, 342, 268],
          [210, 210, 108, 304],
          [210, 210, 210, 62],
          [210, 210, 210, 354],
          [96, 126, 210, 62],
          [326, 118, 210, 62],
          [342, 268, 210, 354],
          [108, 304, 210, 354],
        ].map(([x1, y1, x2, y2], idx) => (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={idx % 2 === 0 ? 'rgba(139,92,246,0.45)' : 'rgba(34,211,238,0.4)'}
            strokeWidth="1.2"
          />
        ))}

        {/* Neural nodes */}
        {[
          { x: 96, y: 126, c: '#8B5CF6' },
          { x: 326, y: 118, c: '#22D3EE' },
          { x: 342, y: 268, c: '#3B82F6' },
          { x: 108, y: 304, c: '#34D399' },
          { x: 210, y: 62, c: '#22D3EE' },
          { x: 210, y: 354, c: '#8B5CF6' },
        ].map((node, i) => (
          <g key={i}>
            <circle cx={node.x} cy={node.y} r="9" fill={node.c} opacity="0.2" />
            <circle cx={node.x} cy={node.y} r="4" fill={node.c} />
          </g>
        ))}

        {/* Central Octahedral VN Core */}
        <polygon
          points="210,148 264,179 264,241 210,272 156,241 156,179"
          fill="url(#coreGrad)"
          stroke="url(#ringA)"
          strokeWidth="1.8"
        />
        <text
          x="210"
          y="219"
          textAnchor="middle"
          fill="#F5F5F7"
          fontSize="26"
          fontWeight="700"
          fontFamily="Space Grotesk, sans-serif"
          letterSpacing="1"
        >
          VN
        </text>
      </svg>

      {/* Telemetry HUD Corner Labels */}
      <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#71717A]">
        <span>CORE // VN-INTELLIGENCE</span>
        <span className="text-[#22D3EE]">SYS: NOMINAL</span>
      </div>
    </div>
  )
}
