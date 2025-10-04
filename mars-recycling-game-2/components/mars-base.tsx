"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Astronaut } from "@/components/astronaut"
import { RecyclingStation } from "@/components/recycling-station"
import { StationModal } from "@/components/station-modal"

interface MarsBaseProps {
  astronautPosition: { x: number; y: number }
  tasksCompleted: {
    bacteria: number
    reactor: number
    reuse: number
    water: number
  }
  setTasksCompleted: React.Dispatch<
    React.SetStateAction<{
      bacteria: number
      reactor: number
      reuse: number
      water: number
    }>
  >
  setCurrentStation: (station: string | null) => void
}

const stations = [
  { id: "bacteria", name: "Bacteria Station", x: 20, y: 35, color: "green", type: "bacteria" as const },
  { id: "reactor", name: "Plasma Reactor", x: 75, y: 35, color: "orange", type: "reactor" as const },
  { id: "reuse", name: "Reuse Workshop", x: 20, y: 70, color: "amber", type: "reuse" as const },
  { id: "water", name: "Water Purification", x: 75, y: 70, color: "blue", type: "water" as const },
]

export function MarsBase({ astronautPosition, tasksCompleted, setTasksCompleted, setCurrentStation }: MarsBaseProps) {
  const [nearStation, setNearStation] = useState<string | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [activeStationType, setActiveStationType] = useState<"bacteria" | "reactor" | "reuse" | "water">("bacteria")

  useEffect(() => {
    let foundStation: string | null = null

    for (const station of stations) {
      const distance = Math.sqrt(
        Math.pow(astronautPosition.x - station.x, 2) + Math.pow(astronautPosition.y - station.y, 2),
      )

      if (distance < 10) {
        foundStation = station.id
        setCurrentStation(station.name)
        break
      }
    }

    if (!foundStation) {
      setCurrentStation(null)
    }

    setNearStation(foundStation)
  }, [astronautPosition, setCurrentStation])

  useEffect(() => {
    const handleSpace = (e: KeyboardEvent) => {
      if (e.code === "Space" && nearStation) {
        e.preventDefault()
        const station = stations.find((s) => s.id === nearStation)
        if (station && tasksCompleted[station.type] < 5) {
          setActiveStationType(station.type)
          setModalOpen(true)
        }
      }
    }

    window.addEventListener("keydown", handleSpace)
    return () => window.removeEventListener("keydown", handleSpace)
  }, [nearStation, tasksCompleted])

  const handleCompleteTask = () => {
    setTasksCompleted((prev) => ({
      ...prev,
      [activeStationType]: prev[activeStationType] + 1,
    }))
  }

  return (
    <div className="relative w-full min-h-[150vh] h-[150vh] pt-64">
      {/* Mars surface texture */}
      <div className="absolute inset-0 bg-[url('/mars-surface-rocky-terrain.jpg')] bg-cover bg-center opacity-10" />

      {/* Stations */}
      {stations.map((station) => (
        <RecyclingStation
          key={station.id}
          {...station}
          isNear={nearStation === station.id}
          tasksCompleted={tasksCompleted[station.type]}
        />
      ))}

      {/* Astronaut */}
      <Astronaut position={astronautPosition} />

      {/* Instructions when near station */}
      {nearStation && (
        <div className="fixed bottom-32 left-1/2 -translate-x-1/2 bg-black/90 border border-[#d4a574] rounded-lg px-6 py-3 animate-bounce z-50">
          <p className="text-[#f4e4d4] font-semibold">Press SPACE to complete task</p>
        </div>
      )}

      {/* Station Modal */}
      <StationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        stationType={activeStationType}
        tasksCompleted={tasksCompleted[activeStationType]}
        onCompleteTask={handleCompleteTask}
      />
    </div>
  )
}
