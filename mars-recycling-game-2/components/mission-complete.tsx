"use client"

import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Rocket, CheckCircle2 } from "lucide-react"

interface MissionCompleteProps {
  isOpen: boolean
  onRestart: () => void
}

export function MissionComplete({ isOpen, onRestart }: MissionCompleteProps) {
  return (
    <Dialog open={isOpen}>
      <DialogContent className="max-w-3xl bg-black/95 border-[#d4a574] text-[#f4e4d4]">
        <div className="text-center space-y-6 py-8">
          <div className="relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 bg-green-500/20 rounded-full animate-ping" />
            </div>
            <Rocket className="w-32 h-32 text-[#d4a574] mx-auto relative z-10" />
          </div>

          <div>
            <h2 className="text-5xl font-bold text-[#f4e4d4] mb-4">MISSION COMPLETE</h2>
            <p className="text-xl text-[#d4a574]">All Recycling Protocols Successfully Executed</p>
          </div>

          <div className="bg-[#d4a574]/10 border border-[#d4a574] rounded-lg p-6 space-y-4">
            <p className="text-lg text-[#f4e4d4] leading-relaxed">
              Congratulations! You and your crew have successfully completed all recycling tasks. Mars has been left
              pristine, with zero environmental impact from your 3-year mission.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              <div className="flex flex-col items-center gap-2 p-4 bg-green-900/20 border border-green-500/30 rounded">
                <CheckCircle2 className="w-8 h-8 text-green-400" />
                <span className="text-sm text-[#f4e4d4] font-semibold">PET Plastics</span>
                <span className="text-xs text-[#d4a574]">Bacteria Breakdown</span>
              </div>

              <div className="flex flex-col items-center gap-2 p-4 bg-orange-900/20 border border-orange-500/30 rounded">
                <CheckCircle2 className="w-8 h-8 text-orange-400" />
                <span className="text-sm text-[#f4e4d4] font-semibold">Fuel Created</span>
                <span className="text-xs text-[#d4a574]">Plasma Reactor</span>
              </div>

              <div className="flex flex-col items-center gap-2 p-4 bg-amber-900/20 border border-amber-500/30 rounded">
                <CheckCircle2 className="w-8 h-8 text-amber-400" />
                <span className="text-sm text-[#f4e4d4] font-semibold">Items Reused</span>
                <span className="text-xs text-[#d4a574]">Workshop</span>
              </div>

              <div className="flex flex-col items-center gap-2 p-4 bg-blue-900/20 border border-blue-500/30 rounded">
                <CheckCircle2 className="w-8 h-8 text-blue-400" />
                <span className="text-sm text-[#f4e4d4] font-semibold">Water Purified</span>
                <span className="text-xs text-[#d4a574]">Purification</span>
              </div>
            </div>
          </div>

          <div className="bg-green-900/20 border border-green-500 rounded-lg p-6">
            <h3 className="text-2xl font-bold text-green-400 mb-3">Environmental Impact: ZERO</h3>
            <p className="text-[#d4a574] leading-relaxed">
              Through sustainable practices, bacterial decomposition, plasma conversion, creative reuse, and water
              extraction, your mission has achieved complete environmental neutrality. The Red Planet remains untouched.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 pt-4">
            <p className="text-lg text-[#f4e4d4]">The crew is ready to return to Earth.</p>
            <Button
              onClick={onRestart}
              size="lg"
              className="bg-[#d4a574] hover:bg-[#c49564] text-black font-semibold text-xl px-12 py-6 h-auto"
            >
              <Rocket className="w-6 h-6 mr-2" />
              Launch New Mission
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
