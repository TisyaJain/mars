"use client"

import { useState, useEffect, useCallback } from "react"
import { MarsBase } from "@/components/mars-base"
import { GameHUD } from "@/components/game-hud"
import { WelcomeScreen } from "@/components/welcome-screen"
import { MissionComplete } from "@/components/mission-complete"

export default function Home() {
  const [gameStarted, setGameStarted] = useState(false)
  const [astronautPosition, setAstronautPosition] = useState({ x: 50, y: 30 })
  const [tasksCompleted, setTasksCompleted] = useState({
    bacteria: 0,
    reactor: 0,
    reuse: 0,
    water: 0,
  })
  const [currentStation, setCurrentStation] = useState<string | null>(null)
  const [missionComplete, setMissionComplete] = useState(false)

  const handleKeyPress = useCallback(
    (e: KeyboardEvent) => {
      if (!gameStarted) return

      const moveSpeed = 2
      setAstronautPosition((prev) => {
        let newX = prev.x
        let newY = prev.y

        switch (e.key) {
          case "ArrowUp":
          case "w":
          case "W":
            newY = Math.max(10, prev.y - moveSpeed)
            break
          case "ArrowDown":
          case "s":
          case "S":
            newY = Math.min(90, prev.y + moveSpeed)
            break
          case "ArrowLeft":
          case "a":
          case "A":
            newX = Math.max(5, prev.x - moveSpeed)
            break
          case "ArrowRight":
          case "d":
          case "D":
            newX = Math.min(95, prev.x + moveSpeed)
            break
        }

        return { x: newX, y: newY }
      })
    },
    [gameStarted],
  )

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [handleKeyPress])

  useEffect(() => {
    const totalTasks = Object.values(tasksCompleted).reduce((a, b) => a + b, 0)
    if (totalTasks >= 20 && !missionComplete) {
      setMissionComplete(true)
    }
  }, [tasksCompleted, missionComplete])

  const totalTasks = Object.values(tasksCompleted).reduce((a, b) => a + b, 0)
  const requiredTasks = 20

  const handleRestart = () => {
    setGameStarted(false)
    setMissionComplete(false)
    setAstronautPosition({ x: 50, y: 30 })
    setTasksCompleted({
      bacteria: 0,
      reactor: 0,
      reuse: 0,
      water: 0,
    })
    setCurrentStation(null)
  }

  if (!gameStarted) {
    return <WelcomeScreen onStart={() => setGameStarted(true)} />
  }

  return (
    <main className="relative h-screen w-screen overflow-auto mars-surface">
      <GameHUD
        tasksCompleted={tasksCompleted}
        totalTasks={totalTasks}
        requiredTasks={requiredTasks}
        currentStation={currentStation}
      />
      <MarsBase
        astronautPosition={astronautPosition}
        tasksCompleted={tasksCompleted}
        setTasksCompleted={setTasksCompleted}
        setCurrentStation={setCurrentStation}
      />
      <MissionComplete isOpen={missionComplete} onRestart={handleRestart} />
    </main>
  )
}
