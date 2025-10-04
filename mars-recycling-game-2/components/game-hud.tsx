import { Progress } from "@/components/ui/progress"
import { Recycle, Zap, Rocket, Droplets } from "lucide-react"

interface GameHUDProps {
  tasksCompleted: {
    bacteria: number
    reactor: number
    reuse: number
    water: number
  }
  totalTasks: number
  requiredTasks: number
  currentStation: string | null
}

export function GameHUD({ tasksCompleted, totalTasks, requiredTasks, currentStation }: GameHUDProps) {
  const progress = (totalTasks / requiredTasks) * 100

  return (
    <div className="absolute top-0 left-0 right-0 z-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-black/80 backdrop-blur-sm border border-[#d4a574]/30 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-[#f4e4d4] tracking-tight">MARS RECYCLING MISSION</h2>
              <p className="text-sm text-[#d4a574]">
                Day 1095 • Mission Progress: {totalTasks}/{requiredTasks} Tasks
              </p>
            </div>
            {currentStation && (
              <div className="text-right">
                <p className="text-sm text-[#d4a574]">Current Station</p>
                <p className="text-lg font-semibold text-[#f4e4d4]">{currentStation}</p>
              </div>
            )}
          </div>

          <Progress value={progress} className="h-3 mb-4" />

          <div className="grid grid-cols-4 gap-4">
            <div
              className={`flex items-center gap-3 p-3 bg-green-900/20 border rounded transition-all ${
                tasksCompleted.bacteria === 5
                  ? "border-green-400 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                  : "border-green-600/30"
              }`}
            >
              <Recycle className="w-6 h-6 text-green-400" />
              <div>
                <p className="text-xs text-[#d4a574]">Bacteria</p>
                <p className="text-lg font-bold text-[#f4e4d4]">{tasksCompleted.bacteria}/5</p>
              </div>
            </div>

            <div
              className={`flex items-center gap-3 p-3 bg-orange-900/20 border rounded transition-all ${
                tasksCompleted.reactor === 5
                  ? "border-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.3)]"
                  : "border-orange-600/30"
              }`}
            >
              <Zap className="w-6 h-6 text-orange-400" />
              <div>
                <p className="text-xs text-[#d4a574]">Reactor</p>
                <p className="text-lg font-bold text-[#f4e4d4]">{tasksCompleted.reactor}/5</p>
              </div>
            </div>

            <div
              className={`flex items-center gap-3 p-3 bg-amber-900/20 border rounded transition-all ${
                tasksCompleted.reuse === 5
                  ? "border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                  : "border-amber-600/30"
              }`}
            >
              <Rocket className="w-6 h-6 text-amber-400" />
              <div>
                <p className="text-xs text-[#d4a574]">Reuse</p>
                <p className="text-lg font-bold text-[#f4e4d4]">{tasksCompleted.reuse}/5</p>
              </div>
            </div>

            <div
              className={`flex items-center gap-3 p-3 bg-blue-900/20 border rounded transition-all ${
                tasksCompleted.water === 5
                  ? "border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                  : "border-blue-600/30"
              }`}
            >
              <Droplets className="w-6 h-6 text-blue-400" />
              <div>
                <p className="text-xs text-[#d4a574]">Water</p>
                <p className="text-lg font-bold text-[#f4e4d4]">{tasksCompleted.water}/5</p>
              </div>
            </div>
          </div>

          <div className="mt-4 text-center text-sm text-[#d4a574]">
            Use WASD or Arrow Keys to move • Press SPACE at stations to complete tasks
          </div>
        </div>
      </div>
    </div>
  )
}
