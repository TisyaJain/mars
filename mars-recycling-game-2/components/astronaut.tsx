interface AstronautProps {
  position: { x: number; y: number }
}

export function Astronaut({ position }: AstronautProps) {
  return (
    <div
      className="absolute w-12 h-12 transition-all duration-100 ease-linear z-40"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div className="relative w-full h-full">
        {/* Astronaut suit */}
        <div className="absolute inset-0 bg-[#f4e4d4] rounded-full border-4 border-[#d4a574] shadow-lg">
          {/* Helmet visor */}
          <div className="absolute inset-2 bg-gradient-to-b from-cyan-400/40 to-blue-600/40 rounded-full" />
          {/* Reflection */}
          <div className="absolute top-2 left-2 w-3 h-3 bg-white/60 rounded-full blur-sm" />
        </div>
        {/* Glow effect */}
        <div className="absolute inset-0 bg-[#d4a574] rounded-full blur-md opacity-50 animate-pulse" />
      </div>
    </div>
  )
}
