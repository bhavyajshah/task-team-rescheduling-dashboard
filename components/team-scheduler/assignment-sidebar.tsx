"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import type { Assignment } from "@/types/scheduler"

interface AssignmentSidebarProps {
  assignments: Assignment[]
  onAssign: (assignmentId: string, memberId: number) => void
  onCreateAssignment: () => void
}

export function AssignmentSidebar({ assignments, onAssign, onCreateAssignment }: AssignmentSidebarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      className="w-80 border-l border-gray-200 bg-gray-50"
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-gray-900">Assign All</h3>
          <Button size="sm" variant="ghost" className="text-blue-600 hover:text-blue-700" onClick={onCreateAssignment}>
            ✨
          </Button>
        </div>

        <div className="space-y-4">
          {assignments.map((assignment, index) => (
            <motion.div
              key={assignment.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="font-medium text-gray-900">{assignment.clientName}</div>
                  <div className="text-xs text-gray-500 mt-1">{assignment.jobId}</div>
                </div>
                <Button
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => onAssign(assignment.id, 1)} // Default to first member for now
                >
                  Assign
                </Button>
              </div>
              <div className="text-xs text-gray-600">
                {assignment.address.street}
                <br />
                {assignment.address.city}, {assignment.address.state} {assignment.address.zip}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
