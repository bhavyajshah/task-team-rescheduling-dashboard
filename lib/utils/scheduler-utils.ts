import type { TeamMember, Appointment, Assignment } from "@/types/scheduler"
import { TEAM_STATUS, PRIORITY_LEVELS } from "@/lib/constants"

export const getStatusColor = (status: string): string => {
  switch (status) {
    case TEAM_STATUS.ONLINE:
      return "bg-green-500"
    case TEAM_STATUS.BUSY:
      return "bg-blue-500"
    case TEAM_STATUS.AWAY:
      return "bg-purple-500"
    case TEAM_STATUS.OFFLINE:
      return "bg-red-500"
    default:
      return "bg-gray-400"
  }
}

export const getPriorityColor = (priority: string): string => {
  switch (priority) {
    case PRIORITY_LEVELS.HIGH:
      return "bg-red-100 text-red-800 border-red-200"
    case PRIORITY_LEVELS.MEDIUM:
      return "bg-yellow-100 text-yellow-800 border-yellow-200"
    case PRIORITY_LEVELS.LOW:
      return "bg-green-100 text-green-800 border-green-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

export const formatTime = (date: Date): string => {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
}

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export const generateId = (prefix = "id"): string => {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

export const checkAppointmentConflict = (
  appointments: Appointment[],
  memberId: number,
  timeSlot: number,
  excludeId?: string,
): boolean => {
  return appointments.some(
    (existing) => existing.id !== excludeId && existing.memberId === memberId && existing.timeSlot === timeSlot,
  )
}

export const findBestMemberForAssignment = (
  assignment: Assignment,
  teamMembers: TeamMember[],
  appointments: Appointment[],
): TeamMember | null => {
  // Filter available members with required skills
  const availableMembers = teamMembers.filter(
    (member) =>
      member.status === TEAM_STATUS.ONLINE &&
      (!assignment.requiredSkills || assignment.requiredSkills.every((skill) => member.skills?.includes(skill))),
  )

  if (availableMembers.length === 0) return null

  // Calculate workload for each member
  const memberWorkload = availableMembers.map((member) => ({
    member,
    workload: appointments.filter((app) => app.memberId === member.id).length,
  }))

  // Return member with least workload
  return memberWorkload.reduce((best, current) => (current.workload < best.workload ? current : best)).member
}

export const calculateUtilizationRate = (
  appointments: Appointment[],
  teamMembers: TeamMember[],
  timeSlots = 9,
): number => {
  if (teamMembers.length === 0) return 0
  return appointments.length / (teamMembers.length * timeSlots)
}

export const validateAppointment = (appointment: Partial<Appointment>): string[] => {
  const errors: string[] = []

  if (!appointment.clientName?.trim()) {
    errors.push("Client name is required")
  }

  if (!appointment.startTime?.trim()) {
    errors.push("Start time is required")
  }

  if (!appointment.endTime?.trim()) {
    errors.push("End time is required")
  }

  if (typeof appointment.memberId !== "number" || appointment.memberId <= 0) {
    errors.push("Valid member ID is required")
  }

  if (typeof appointment.timeSlot !== "number" || appointment.timeSlot < 0) {
    errors.push("Valid time slot is required")
  }

  return errors
}

export const validateAssignment = (assignment: Partial<Assignment>): string[] => {
  const errors: string[] = []

  if (!assignment.clientName?.trim()) {
    errors.push("Client name is required")
  }

  if (!assignment.jobId?.trim()) {
    errors.push("Job ID is required")
  }

  if (!assignment.address?.street?.trim()) {
    errors.push("Street address is required")
  }

  if (!assignment.address?.city?.trim()) {
    errors.push("City is required")
  }

  if (!assignment.address?.state?.trim()) {
    errors.push("State is required")
  }

  if (!assignment.address?.zip?.trim()) {
    errors.push("ZIP code is required")
  }

  if (typeof assignment.estimatedDuration !== "number" || assignment.estimatedDuration <= 0) {
    errors.push("Valid estimated duration is required")
  }

  return errors
}
