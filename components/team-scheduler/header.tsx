"use client"

import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  currentMonth: string
  selectedView: string
  onViewChange: (view: string) => void
  onPreviousMonth: () => void
  onNextMonth: () => void
}

const tabs = ["Events", "Team View", "Team Tracking"]

export function Header({ currentMonth, selectedView, onViewChange, onPreviousMonth, onNextMonth }: HeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-200 gap-4"
    >
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={onPreviousMonth}>
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <h1 className="text-lg font-medium text-gray-900">{currentMonth}</h1>
        <Button variant="ghost" size="sm" onClick={onNextMonth}>
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex gap-1 bg-gray-50 rounded-lg p-1">
          {tabs.map((tab) => (
            <motion.button
              key={tab}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onViewChange(tab)}
              className={`px-3 py-2 text-sm rounded-md transition-all duration-200 whitespace-nowrap ${
                selectedView === tab
                  ? "bg-white text-gray-900 font-medium shadow-sm"
                  : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
              }`}
            >
              {tab}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
