"use client"

import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface ControlsProps {
  selectedStatus: string
  selectedTeam: string
  selectedPeriod: string
  assignmentFilter: string
  onStatusChange: (status: string) => void
  onTeamChange: (team: string) => void
  onPeriodChange: (period: string) => void
  onAssignmentFilterChange: (filter: string) => void
  onPreviousDay: () => void
  onNextDay: () => void
  onToday: () => void
}

export function Controls({
  selectedStatus,
  selectedTeam,
  selectedPeriod,
  assignmentFilter,
  onStatusChange,
  onTeamChange,
  onPeriodChange,
  onAssignmentFilterChange,
  onPreviousDay,
  onNextDay,
  onToday,
}: ControlsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="flex items-center justify-between px-6 py-3 border-b border-gray-200"
    >
      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              {selectedStatus}
              <ChevronDown className="w-3 h-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => onStatusChange("All Status")}>All Status</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onStatusChange("Online")}>Online</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onStatusChange("Busy")}>Busy</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onStatusChange("Away")}>Away</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onStatusChange("Offline")}>Offline</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              {selectedTeam}
              <ChevronDown className="w-3 h-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => onTeamChange("All Teams")}>All Teams</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onTeamChange("Team A")}>Team A</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onTeamChange("Team B")}>Team B</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                {selectedPeriod}
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => onPeriodChange("30 min")}>30 min</DropdownMenuItem>
              <DropdownMenuItem onClick={() => onPeriodChange("1 hour")}>1 hour</DropdownMenuItem>
              <DropdownMenuItem onClick={() => onPeriodChange("2 hours")}>2 hours</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="outline" size="sm">
            Day
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={onPreviousDay}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={onToday}>
            Today
          </Button>
          <Button variant="ghost" size="sm" onClick={onNextDay}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex gap-1">
          {["Assigned", "Unassigned"].map((filter) => (
            <motion.button
              key={filter}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onAssignmentFilterChange(filter)}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                assignmentFilter === filter
                  ? "bg-blue-50 text-blue-600 font-medium"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
