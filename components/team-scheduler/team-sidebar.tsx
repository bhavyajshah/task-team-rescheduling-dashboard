"use client"

import { motion } from "framer-motion"
import type { TeamMember } from "@/types/scheduler"

interface TeamSidebarProps {
  teamMembers: TeamMember[]
  onMemberSelect: (memberId: number) => void
  selectedMemberId?: number
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "online":
      return "bg-green-500"
    case "busy":
      return "bg-blue-500"
    case "away":
      return "bg-purple-500"
    case "offline":
      return "bg-red-500"
    default:
      return "bg-gray-400"
  }
}

export function TeamSidebar({ teamMembers, onMemberSelect, selectedMemberId }: TeamSidebarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 }}
      className="w-48 border-r border-gray-200 bg-gray-50"
    >
      <div className="p-4">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Team</h3>
        <div className="space-y-2">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              whileHover={{ scale: 1.02, backgroundColor: "rgba(59, 130, 246, 0.05)" }}
              onClick={() => onMemberSelect(member.id)}
              className={`flex items-center gap-2 p-2 rounded-md cursor-pointer transition-colors ${
                selectedMemberId === member.id ? "bg-blue-50 border border-blue-200" : ""
              }`}
            >
              <div className={`w-2 h-2 rounded-full ${getStatusColor(member.status)}`} />
              <span className="text-sm text-gray-700">{member.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
