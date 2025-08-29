"use client"

import { motion, AnimatePresence } from "framer-motion"
import type { TeamMember, Appointment } from "@/types/scheduler"

interface CalendarGridProps {
  teamMembers: TeamMember[]
  appointments: Appointment[]
  timeSlots: string[]
  onAppointmentClick: (appointment: Appointment) => void
  onTimeSlotClick: (memberId: number, timeSlot: number) => void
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

export function CalendarGrid({
  teamMembers,
  appointments,
  timeSlots,
  onAppointmentClick,
  onTimeSlotClick,
}: CalendarGridProps) {
  return (
    <div className="flex-1 overflow-x-auto">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="min-w-[800px]"
      >
        {/* Time Header */}
        <div className="grid grid-cols-10 border-b border-gray-200">
          <div className="p-3"></div>
          {timeSlots.map((time, index) => (
            <motion.div
              key={time}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.05 }}
              className="p-3 text-center text-sm font-medium text-gray-600 border-l border-gray-200"
            >
              {time}
            </motion.div>
          ))}
        </div>

        {/* Calendar Rows */}
        <div className="divide-y divide-gray-200">
          {teamMembers.map((member, memberIndex) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + memberIndex * 0.05 }}
              className="grid grid-cols-10 min-h-[60px] hover:bg-gray-50/50 transition-colors"
            >
              <div className="p-3 flex items-center">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(member.status)}`} />
                  <span className="text-sm text-gray-700">{member.name}</span>
                </div>
              </div>

              {timeSlots.map((_, timeIndex) => {
                const appointment = appointments.find((app) => app.memberId === member.id && app.timeSlot === timeIndex)

                return (
                  <div
                    key={timeIndex}
                    className="border-l border-gray-200 p-2 relative cursor-pointer hover:bg-blue-50/30 transition-colors"
                    onClick={() => onTimeSlotClick(member.id, timeIndex)}
                  >
                    <AnimatePresence>
                      {appointment && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          whileHover={{ scale: 1.02, y: -2 }}
                          onClick={(e) => {
                            e.stopPropagation()
                            onAppointmentClick(appointment)
                          }}
                          className="bg-blue-50 border border-blue-200 rounded-md p-2 cursor-pointer shadow-sm hover:shadow-md transition-shadow"
                        >
                          <div className="text-xs font-medium text-blue-900">{appointment.clientName}</div>
                          <div className="text-xs text-blue-600 mt-1">
                            {appointment.startTime} - {appointment.endTime}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
