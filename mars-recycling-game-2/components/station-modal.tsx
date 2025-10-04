"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Recycle, Zap, Rocket, Droplets, CheckCircle2 } from "lucide-react"

interface StationModalProps {
  isOpen: boolean
  onClose: () => void
  stationType: "bacteria" | "reactor" | "reuse" | "water"
  tasksCompleted: number
  onCompleteTask: () => void
}

const stationData = {
  bacteria: {
    icon: Recycle,
    title: "Bacteria Breakdown Station",
    color: "text-green-400",
    bgColor: "bg-green-900/20",
    borderColor: "border-green-500",
    description:
      "Using Ideonella sakaiensis bacteria to break down PET plastics into harmless compounds. This revolutionary organism can digest plastic at the molecular level.",
    tasks: [
      "Sort PET plastics by polymer type",
      "Prepare bacterial culture medium",
      "Monitor bacterial colony growth",
      "Extract breakdown byproducts",
      "Verify complete decomposition",
    ],
    science:
      "Ideonella sakaiensis produces two enzymes (PETase and MHETase) that work together to break down PET plastic into terephthalic acid and ethylene glycol, which can be safely processed or reused.",
  },
  reactor: {
    icon: Zap,
    title: "Plasma Reactor",
    color: "text-orange-400",
    bgColor: "bg-orange-900/20",
    borderColor: "border-orange-500",
    description:
      "Converting non-recyclable materials into limited fuel through plasma gasification. This ensures nothing harmful remains on Mars.",
    tasks: [
      "Load non-recyclable materials",
      "Initialize plasma chamber",
      "Monitor temperature levels",
      "Extract synthetic fuel",
      "Store fuel safely for return trip",
    ],
    science:
      "Plasma gasification uses extremely high temperatures (over 3000°C) to break down waste into its molecular components, producing clean syngas that can be used as fuel while leaving minimal residue.",
  },
  reuse: {
    icon: Rocket,
    title: "Reuse Workshop",
    color: "text-amber-400",
    bgColor: "bg-amber-900/20",
    borderColor: "border-amber-500",
    description:
      "Transforming used materials into new useful items. Old clothes become ropes, containers become tools, and nothing goes to waste.",
    tasks: [
      "Disassemble worn clothing",
      "Weave fibers into rope",
      "Repurpose containers as storage",
      "Create tools from scrap metal",
      "Document reuse inventory",
    ],
    science:
      "Material reuse is the most energy-efficient form of recycling. By creatively repurposing items, we reduce the need for new materials and minimize waste in the closed-loop Mars habitat system.",
  },
  water: {
    icon: Droplets,
    title: "Water Purification System",
    color: "text-blue-400",
    bgColor: "bg-blue-900/20",
    borderColor: "border-blue-500",
    description:
      "Extracting and purifying water from Martian ice and soil. Clean water reduces the need for plastic containers and supports sustainable living.",
    tasks: [
      "Extract ice from Martian soil",
      "Melt and filter ice samples",
      "Remove perchlorates and salts",
      "UV sterilization process",
      "Test water purity levels",
    ],
    science:
      "Mars has significant water ice deposits. By extracting and purifying this water, we can dramatically reduce the amount of water (and plastic containers) needed from Earth, making Mars missions more sustainable.",
  },
}

export function StationModal({ isOpen, onClose, stationType, tasksCompleted, onCompleteTask }: StationModalProps) {
  const station = stationData[stationType]
  const Icon = station.icon
  const currentTask = station.tasks[tasksCompleted]
  const isComplete = tasksCompleted >= 5

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[85vh] bg-black/95 border-[#d4a574] text-[#f4e4d4] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 ${station.bgColor} border-2 ${station.borderColor} rounded-lg`}>
              <Icon className={`w-6 h-6 ${station.color}`} />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-xl text-[#f4e4d4]">{station.title}</DialogTitle>
              <DialogDescription className="text-[#d4a574] text-sm">
                Tasks Completed: {tasksCompleted}/5
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 overflow-y-auto flex-1 pr-2">
          <div>
            <p className="text-[#f4e4d4] leading-relaxed text-sm">{station.description}</p>
          </div>

          <div className={`p-3 ${station.bgColor} border ${station.borderColor} rounded-lg`}>
            <h3 className="font-semibold text-[#f4e4d4] mb-1 text-sm">Scientific Background</h3>
            <p className="text-xs text-[#d4a574] leading-relaxed">{station.science}</p>
          </div>

          <div>
            <h3 className="font-semibold text-[#f4e4d4] mb-2 text-sm">Task Progress</h3>
            <Progress value={(tasksCompleted / 5) * 100} className="h-2 mb-3" />

            <div className="space-y-2">
              {station.tasks.map((task, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-2 p-2 rounded ${
                    index < tasksCompleted
                      ? "bg-green-900/20 border border-green-500/30"
                      : index === tasksCompleted
                        ? `${station.bgColor} border ${station.borderColor}`
                        : "bg-gray-900/20 border border-gray-700/30"
                  }`}
                >
                  {index < tasksCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-gray-600 flex-shrink-0" />
                  )}
                  <span
                    className={`text-xs ${index < tasksCompleted ? "text-green-400 line-through" : index === tasksCompleted ? "text-[#f4e4d4] font-semibold" : "text-gray-500"}`}
                  >
                    {task}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {!isComplete && currentTask && (
            <div className="flex items-center justify-between p-3 bg-[#d4a574]/10 border border-[#d4a574] rounded-lg">
              <div>
                <p className="text-xs text-[#d4a574] mb-1">Current Task</p>
                <p className="font-semibold text-[#f4e4d4] text-sm">{currentTask}</p>
              </div>
              <Button
                onClick={() => {
                  onCompleteTask()
                  if (tasksCompleted + 1 >= 5) {
                    setTimeout(onClose, 1000)
                  }
                }}
                className="bg-[#d4a574] hover:bg-[#c49564] text-black font-semibold text-sm"
              >
                Complete Task
              </Button>
            </div>
          )}

          {isComplete && (
            <div className="text-center p-4 bg-green-900/20 border border-green-500 rounded-lg">
              <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-2" />
              <h3 className="text-lg font-bold text-green-400 mb-1">Station Complete!</h3>
              <p className="text-[#d4a574] text-sm">All tasks at this station have been completed successfully.</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
