"use client"

import { Button } from "@/components/ui/button"
import { Rocket, Recycle, Droplets, Zap } from "lucide-react"

interface WelcomeScreenProps {
  onStart: () => void
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="relative h-screen w-screen overflow-hidden mars-surface flex items-center justify-center">
      <div className="absolute inset-0 bg-[url('/mars-surface-red-planet-landscape.jpg')] bg-cover bg-center opacity-20" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="mb-8">
          <h1 className="text-7xl font-bold text-[#f4e4d4] mb-4 tracking-tight">MARS RECYCLING</h1>
          <h2 className="text-3xl text-[#d4a574] font-light tracking-wide">MISSION: SUSTAINABLE RETURN</h2>
        </div>

        <div className="bg-black/60 backdrop-blur-sm border border-[#d4a574]/30 rounded-lg p-8 mb-8">
          <p className="text-lg text-[#f4e4d4] leading-relaxed mb-6">
            You are one of 8 astronauts who have spent 3 years on Mars. Before returning to Earth, you must complete the
            recycling protocols to ensure zero environmental impact on the Martian surface.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="flex flex-col items-center gap-2 p-4 bg-green-900/20 border border-green-600/30 rounded">
              <Recycle className="w-8 h-8 text-green-400" />
              <span className="text-sm text-[#f4e4d4]">Bacteria Station</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 bg-orange-900/20 border border-orange-600/30 rounded">
              <Zap className="w-8 h-8 text-orange-400" />
              <span className="text-sm text-[#f4e4d4]">Reactor</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 bg-amber-900/20 border border-amber-600/30 rounded">
              <Rocket className="w-8 h-8 text-amber-400" />
              <span className="text-sm text-[#f4e4d4]">Reuse Workshop</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 bg-blue-900/20 border border-blue-600/30 rounded">
              <Droplets className="w-8 h-8 text-blue-400" />
              <span className="text-sm text-[#f4e4d4]">Water Purification</span>
            </div>
          </div>

          <div className="text-sm text-[#d4a574] space-y-2">
            <p>• Use WASD or Arrow Keys to move your astronaut</p>
            <p>• Approach stations and press SPACE to complete tasks</p>
            <p>• Complete 20 tasks across all stations to return home</p>
          </div>
        </div>

        <Button
          onClick={onStart}
          size="lg"
          className="bg-[#d4a574] hover:bg-[#c49564] text-black font-semibold text-xl px-12 py-6 h-auto"
        >
          BEGIN MISSION
        </Button>
      </div>
    </div>
  )
}
