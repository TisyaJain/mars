import { Recycle, Zap, Rocket, Droplets } from "lucide-react"

interface RecyclingStationProps {
  id: string
  name: string
  x: number
  y: number
  color: string
  type: "bacteria" | "reactor" | "reuse" | "water"
  isNear: boolean
  tasksCompleted: number
}

const icons = {
  bacteria: Recycle,
  reactor: Zap,
  reuse: Rocket,
  water: Droplets,
}

const colorClasses = {
  green: "bg-green-900/40 border-green-500 text-green-400",
  orange: "bg-orange-900/40 border-orange-500 text-orange-400",
  amber: "bg-amber-900/40 border-amber-500 text-amber-400",
  blue: "bg-blue-900/40 border-blue-500 text-blue-400",
}

const glowClasses = {
  green: "shadow-[0_0_30px_rgba(34,197,94,0.5)]",
  orange: "shadow-[0_0_30px_rgba(249,115,22,0.5)]",
  amber: "shadow-[0_0_30px_rgba(245,158,11,0.5)]",
  blue: "shadow-[0_0_30px_rgba(59,130,246,0.5)]",
}

export function RecyclingStation({ name, x, y, color, type, isNear, tasksCompleted }: RecyclingStationProps) {
  const Icon = icons[type]
  const colorClass = colorClasses[color as keyof typeof colorClasses]
  const glowClass = glowClasses[color as keyof typeof glowClasses]

  return (
    <div
      className="absolute z-30"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div className={`relative ${isNear ? "scale-110" : "scale-100"} transition-transform duration-200`}>
        {/* Station structure */}
        <div
          className={`w-32 h-32 ${colorClass} border-4 rounded-lg backdrop-blur-sm ${isNear ? glowClass : ""} flex flex-col items-center justify-center gap-2`}
        >
          <Icon className="w-12 h-12" />
          <p className="text-xs font-bold text-center text-[#f4e4d4] px-2">{name}</p>
          <div className="text-xs font-semibold text-[#f4e4d4]">{tasksCompleted}/5</div>
        </div>

        {/* Completion indicator */}
        {tasksCompleted === 5 && (
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center border-2 border-[#f4e4d4] animate-pulse">
            <span className="text-white font-bold text-sm">✓</span>
          </div>
        )}

        {/* Range indicator when near */}
        {isNear && (
          <div
            className="absolute inset-0 border-4 border-dashed border-[#f4e4d4] rounded-lg animate-pulse"
            style={{ width: "140%", height: "140%", left: "-20%", top: "-20%" }}
          />
        )}
      </div>
    </div>
  )
}
