"use client"

import { motion } from "framer-motion"
import { Clock, Target, TrendingUp, TrendingDown, User, Award, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

interface TeamMemberStats {
  id: string
  name: string
  status: "online" | "offline" | "busy" | "away"
  hoursWorked: number
  hoursTarget: number
  tasksCompleted: number
  tasksAssigned: number
  efficiency: number
  lastActive: string
  currentTask?: string
  skills: string[]
  performance: "excellent" | "good" | "average" | "needs-improvement"
}

const mockTeamStats: TeamMemberStats[] = [
  {
    id: "1",
    name: "Member 1",
    status: "online",
    hoursWorked: 7.5,
    hoursTarget: 8,
    tasksCompleted: 12,
    tasksAssigned: 15,
    efficiency: 85,
    lastActive: "Active now",
    currentTask: "Client Meeting - Acme Corp",
    skills: ["Project Management", "Client Relations"],
    performance: "excellent",
  },
  {
    id: "2",
    name: "Member 2",
    status: "busy",
    hoursWorked: 6.2,
    hoursTarget: 8,
    tasksCompleted: 8,
    tasksAssigned: 12,
    efficiency: 72,
    lastActive: "2 minutes ago",
    currentTask: "Site Inspection - BuildCo",
    skills: ["Technical Analysis", "Quality Control"],
    performance: "good",
  },
  {
    id: "3",
    name: "Member 3",
    status: "online",
    hoursWorked: 8.1,
    hoursTarget: 8,
    tasksCompleted: 15,
    tasksAssigned: 16,
    efficiency: 94,
    lastActive: "Active now",
    skills: ["Leadership", "Strategy"],
    performance: "excellent",
  },
  {
    id: "4",
    name: "Member 4",
    status: "away",
    hoursWorked: 4.5,
    hoursTarget: 8,
    tasksCompleted: 5,
    tasksAssigned: 10,
    efficiency: 58,
    lastActive: "1 hour ago",
    skills: ["Development", "Testing"],
    performance: "needs-improvement",
  },
  {
    id: "5",
    name: "Member 5",
    status: "offline",
    hoursWorked: 8.0,
    hoursTarget: 8,
    tasksCompleted: 11,
    tasksAssigned: 13,
    efficiency: 88,
    lastActive: "3 hours ago",
    skills: ["Design", "UX Research"],
    performance: "good",
  },
]

const statusColors = {
  online: "bg-green-100 text-green-800 border-green-200",
  offline: "bg-gray-100 text-gray-800 border-gray-200",
  busy: "bg-red-100 text-red-800 border-red-200",
  away: "bg-yellow-100 text-yellow-800 border-yellow-200",
}

const performanceColors = {
  excellent: "text-green-600",
  good: "text-blue-600",
  average: "text-yellow-600",
  "needs-improvement": "text-red-600",
}

export function TeamTrackingView() {
  const totalHoursWorked = mockTeamStats.reduce((sum, member) => sum + member.hoursWorked, 0)
  const totalHoursTarget = mockTeamStats.reduce((sum, member) => sum + member.hoursTarget, 0)
  const totalTasksCompleted = mockTeamStats.reduce((sum, member) => sum + member.tasksCompleted, 0)
  const totalTasksAssigned = mockTeamStats.reduce((sum, member) => sum + member.tasksAssigned, 0)
  const averageEfficiency = Math.round(
    mockTeamStats.reduce((sum, member) => sum + member.efficiency, 0) / mockTeamStats.length,
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="h-full flex flex-col"
    >
      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="bg-white rounded-lg border border-gray-200 p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Hours Worked</p>
              <p className="text-2xl font-bold text-gray-900">{totalHoursWorked.toFixed(1)}</p>
              <p className="text-xs text-gray-500">of {totalHoursTarget} target</p>
            </div>
            <Clock className="h-8 w-8 text-blue-500" />
          </div>
          <Progress value={(totalHoursWorked / totalHoursTarget) * 100} className="mt-2" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="bg-white rounded-lg border border-gray-200 p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Tasks Completed</p>
              <p className="text-2xl font-bold text-gray-900">{totalTasksCompleted}</p>
              <p className="text-xs text-gray-500">of {totalTasksAssigned} assigned</p>
            </div>
            <Target className="h-8 w-8 text-green-500" />
          </div>
          <Progress value={(totalTasksCompleted / totalTasksAssigned) * 100} className="mt-2" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="bg-white rounded-lg border border-gray-200 p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Team Efficiency</p>
              <p className="text-2xl font-bold text-gray-900">{averageEfficiency}%</p>
              <p className="text-xs text-green-600 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +5% from last week
              </p>
            </div>
            <Award className="h-8 w-8 text-purple-500" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="bg-white rounded-lg border border-gray-200 p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Members</p>
              <p className="text-2xl font-bold text-gray-900">
                {mockTeamStats.filter((m) => m.status === "online" || m.status === "busy").length}
              </p>
              <p className="text-xs text-gray-500">of {mockTeamStats.length} total</p>
            </div>
            <User className="h-8 w-8 text-orange-500" />
          </div>
        </motion.div>
      </div>

      {/* Team Members List */}
      <div className="flex-1 overflow-auto">
        <div className="space-y-4">
          {mockTeamStats.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                {/* Member Info */}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{member.name}</h3>
                        <p className="text-sm text-gray-600">{member.lastActive}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge className={statusColors[member.status]}>{member.status}</Badge>
                      <Badge className={`${performanceColors[member.performance]} bg-transparent border`}>
                        {member.performance}
                      </Badge>
                    </div>
                  </div>

                  {/* Current Task */}
                  {member.currentTask && (
                    <div className="mb-3 p-2 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-800">
                        <span className="font-medium">Current: </span>
                        {member.currentTask}
                      </p>
                    </div>
                  )}

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Hours Today</p>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{member.hoursWorked}</span>
                        <span className="text-gray-500">/ {member.hoursTarget}</span>
                        {member.hoursWorked >= member.hoursTarget ? (
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500" />
                        )}
                      </div>
                      <Progress value={(member.hoursWorked / member.hoursTarget) * 100} className="mt-1 h-2" />
                    </div>

                    <div>
                      <p className="text-gray-600">Tasks</p>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{member.tasksCompleted}</span>
                        <span className="text-gray-500">/ {member.tasksAssigned}</span>
                      </div>
                      <Progress value={(member.tasksCompleted / member.tasksAssigned) * 100} className="mt-1 h-2" />
                    </div>

                    <div>
                      <p className="text-gray-600">Efficiency</p>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{member.efficiency}%</span>
                        {member.efficiency >= 80 ? (
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        ) : member.efficiency >= 60 ? (
                          <TrendingUp className="h-4 w-4 text-yellow-500" />
                        ) : (
                          <AlertCircle className="h-4 w-4 text-red-500" />
                        )}
                      </div>
                      <Progress value={member.efficiency} className="mt-1 h-2" />
                    </div>

                    <div>
                      <p className="text-gray-600">Skills</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {member.skills.slice(0, 2).map((skill, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {member.skills.length > 2 && (
                          <Badge variant="secondary" className="text-xs">
                            +{member.skills.length - 2}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  <Button variant="outline" size="sm">
                    Message
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
