"use client"

import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight, ChevronDown, Search, RotateCcw, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface EnhancedControlsProps {
  selectedStatus: string
  selectedTeam: string
  selectedPeriod: string
  assignmentFilter: string
  searchQuery: string
  onStatusChange: (status: string) => void
  onTeamChange: (team: string) => void
  onPeriodChange: (period: string) => void
  onAssignmentFilterChange: (filter: string) => void
  onSearchChange: (query: string) => void
  onPreviousDay: () => void
  onNextDay: () => void
  onToday: () => void
  onBulkAssign: () => void
  onReset: () => void
  analytics: {
    onlineMembers: number
    busyMembers: number
    assignedJobs: number
    unassignedJobs: number
    utilizationRate: number
  }
}

export function EnhancedControls({
  selectedStatus,
  selectedTeam,
  selectedPeriod,
  assignmentFilter,
  searchQuery,
  onStatusChange,
  onTeamChange,
  onPeriodChange,
  onAssignmentFilterChange,
  onSearchChange,
  onPreviousDay,
  onNextDay,
  onToday,
  onBulkAssign,
  onReset,
  analytics,
}: EnhancedControlsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="flex flex-col gap-3 px-6 py-3 border-b border-gray-200"
    >
      {/* Main Controls Row */}
      <div className="flex items-center justify-between">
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
              <DropdownMenuItem onClick={() => onStatusChange("Online")}>
                Online ({analytics.onlineMembers})
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onStatusChange("Busy")}>Busy ({analytics.busyMembers})</DropdownMenuItem>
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

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search members, skills, jobs..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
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
                {filter} {filter === "Assigned" ? `(${analytics.assignedJobs})` : `(${analytics.unassignedJobs})`}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onBulkAssign}
            className="gap-2 text-blue-600 border-blue-200 hover:bg-blue-50 bg-transparent"
          >
            <Zap className="w-4 h-4" />
            Auto Assign All
          </Button>

          <Button variant="ghost" size="sm" onClick={onReset} className="gap-2 text-gray-600 hover:text-gray-900">
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span>Utilization: {(analytics.utilizationRate * 100).toFixed(1)}%</span>
          <span>Online: {analytics.onlineMembers}</span>
          <span>Pending: {analytics.unassignedJobs}</span>
        </div>
      </div>
    </motion.div>
  )
}
