"use client"

import { useState, useCallback, useEffect, useMemo } from "react"

const STORAGE_KEYS = {
  STATE: "scheduler-state",
  TEAM_MEMBERS: "team-members",
  APPOINTMENTS: "appointments",
  ASSIGNMENTS: "assignments",
}

const TEAM_STATUS = {
  ONLINE: "online",
  OFFLINE: "offline",
  BUSY: "busy",
  AWAY: "away",
}

const SKILLS = ["plumbing", "electrical", "hvac", "general", "carpentry"]

interface SchedulerState {
  currentDate: Date
  selectedStatus: string
  selectedTeam: string
  viewMode: string
  timeRange: string
  assignmentFilter: string
  selectedView: string
  selectedPeriod: string
  selectedMemberId?: number
}

interface TeamMember {
  id: number
  name: string
  status: string
  skills: string[]
}

interface Appointment {
  id: string
  clientName: string
  startTime: string
  endTime: string
  memberId: number
  timeSlot: number
}

interface Assignment {
  id: string
  clientName: string
  jobId: string
  address: {
    street: string
    city: string
    state: string
    zip: string
  }
  priority: string
  estimatedDuration: number
  requiredSkills: string[]
  assignedTo?: number
}

const DEFAULT_STATE: SchedulerState = {
  currentDate: new Date(),
  selectedStatus: "Status",
  selectedTeam: "Team",
  viewMode: "Day",
  timeRange: "1 hour",
  assignmentFilter: "Assigned",
  selectedView: "Team View",
  selectedPeriod: "1 hour",
}

const loadFromStorage = (key: string, defaultValue: any): any => {
  if (typeof window === "undefined") return defaultValue

  try {
    const stored = localStorage.getItem(key)
    if (!stored) return defaultValue

    const parsed = JSON.parse(stored)

    // Handle date objects
    if (key.includes("state") && parsed.currentDate) {
      parsed.currentDate = new Date(parsed.currentDate)
    }

    return parsed
  } catch (error) {
    console.error(`Failed to load from localStorage (${key}):`, error)
    return defaultValue
  }
}

const saveToStorage = (key: string, value: any): boolean => {
  if (typeof window === "undefined") return false

  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (error) {
    console.error(`Failed to save to localStorage (${key}):`, error)
    return false
  }
}

const initialTeamMembers: TeamMember[] = [
  { id: 1, name: "Member 1", status: TEAM_STATUS.ONLINE, skills: [SKILLS[0], SKILLS[1]] },
  { id: 2, name: "Member 2", status: TEAM_STATUS.ONLINE, skills: [SKILLS[2], SKILLS[3]] },
  { id: 3, name: "Member 3", status: TEAM_STATUS.BUSY, skills: [SKILLS[1], SKILLS[2]] },
  { id: 4, name: "Member 4", status: TEAM_STATUS.OFFLINE, skills: [SKILLS[0]] },
  { id: 5, name: "Member 5", status: TEAM_STATUS.ONLINE, skills: [SKILLS[3], SKILLS[4]] },
  { id: 6, name: "Member 6", status: TEAM_STATUS.OFFLINE, skills: [SKILLS[1]] },
  { id: 7, name: "Member 7", status: TEAM_STATUS.AWAY, skills: [SKILLS[2], SKILLS[0]] },
  { id: 8, name: "Member 8", status: TEAM_STATUS.OFFLINE, skills: [SKILLS[3]] },
  { id: 9, name: "Member 9", status: TEAM_STATUS.AWAY, skills: [SKILLS[1], SKILLS[3]] },
  { id: 10, name: "Member 10", status: TEAM_STATUS.AWAY, skills: [SKILLS[0], SKILLS[2]] },
  { id: 11, name: "Member 11", status: TEAM_STATUS.OFFLINE, skills: [SKILLS[4], SKILLS[3]] },
]

const initialAppointments: Appointment[] = [
  { id: "1", clientName: "Client Name", startTime: "10:30 am", endTime: "10:45 am", memberId: 1, timeSlot: 4 },
  { id: "2", clientName: "Client Name", startTime: "8:00 am", endTime: "8:30 am", memberId: 2, timeSlot: 2 },
  { id: "3", clientName: "Client Name", startTime: "9:30 am", endTime: "10:00 am", memberId: 4, timeSlot: 3 },
  { id: "4", clientName: "Client Name", startTime: "11:30 am", endTime: "12:00 pm", memberId: 7, timeSlot: 5 },
  { id: "5", clientName: "Client Name", startTime: "1:15 pm", endTime: "2:00 pm", memberId: 7, timeSlot: 7 },
  { id: "6", clientName: "Client Name", startTime: "12:30 pm", endTime: "1:00 pm", memberId: 11, timeSlot: 6 },
]

const initialAssignments: Assignment[] = [
  {
    id: "1",
    clientName: "Cameron Williamson",
    jobId: "JOB106731",
    address: {
      street: "2140 Parker Rd.",
      city: "Allentown",
      state: "New Mexico",
      zip: "31134",
    },
    priority: "medium",
    estimatedDuration: 60,
    requiredSkills: ["plumbing"],
  },
  {
    id: "2",
    clientName: "Sarah Johnson",
    jobId: "JOB106732",
    address: {
      street: "1847 Oak Street",
      city: "Denver",
      state: "Colorado",
      zip: "80202",
    },
    priority: "high",
    estimatedDuration: 90,
    requiredSkills: ["electrical", "hvac"],
  },
  {
    id: "3",
    clientName: "Michael Chen",
    jobId: "JOB106733",
    address: {
      street: "3421 Maple Ave",
      city: "Phoenix",
      state: "Arizona",
      zip: "85001",
    },
    priority: "low",
    estimatedDuration: 45,
    requiredSkills: ["general"],
  },
  {
    id: "4",
    clientName: "Emily Davis",
    jobId: "JOB106734",
    address: {
      street: "567 Pine Street",
      city: "Seattle",
      state: "Washington",
      zip: "98101",
    },
    priority: "medium",
    estimatedDuration: 75,
    requiredSkills: ["hvac", "electrical"],
  },
]

const generateId = (prefix: string) => `${prefix}-${Math.random().toString(36).substr(2, 9)}`

const checkAppointmentConflict = (
  appointments: Appointment[],
  memberId: number,
  timeSlot: number,
  excludeId?: string,
) => {
  return appointments.some((app) => app.memberId === memberId && app.timeSlot === timeSlot && app.id !== excludeId)
}

const findBestMemberForAssignment = (
  assignment: Assignment,
  teamMembers: TeamMember[],
  appointments: Appointment[],
) => {
  const eligibleMembers = teamMembers.filter(
    (member) =>
      (member.status === TEAM_STATUS.ONLINE &&
        assignment.requiredSkills?.every((skill) => member.skills?.includes(skill))) ??
      true,
  )

  if (eligibleMembers.length === 0) return null

  return eligibleMembers.reduce((bestMember, currentMember) => {
    const currentMemberAppointments = appointments.filter((app) => app.memberId === currentMember.id).length
    const bestMemberAppointments = appointments.filter((app) => app.memberId === bestMember.id).length

    return currentMemberAppointments < bestMemberAppointments ? currentMember : bestMember
  })
}

const calculateUtilizationRate = (appointments: Appointment[], teamMembers: TeamMember[]) => {
  const totalSlots = teamMembers.length * 8
  const occupiedSlots = appointments.length
  return totalSlots > 0 ? occupiedSlots / totalSlots : 0
}

const validateAppointment = (appointment: Omit<Appointment, "id">) => {
  const errors: string[] = []

  if (!appointment.clientName) errors.push("Client name is required")
  if (!appointment.startTime) errors.push("Start time is required")
  if (!appointment.endTime) errors.push("End time is required")
  if (!appointment.memberId) errors.push("Member ID is required")
  if (appointment.timeSlot === undefined) errors.push("Time slot is required")

  return errors
}

export function useScheduler() {
  const [state, setState] = useState(() => loadFromStorage(STORAGE_KEYS.STATE, DEFAULT_STATE))

  const [teamMembers, setTeamMembers] = useState(() => loadFromStorage(STORAGE_KEYS.TEAM_MEMBERS, initialTeamMembers))

  const [appointments, setAppointments] = useState(() =>
    loadFromStorage(STORAGE_KEYS.APPOINTMENTS, initialAppointments),
  )

  const [assignments, setAssignments] = useState(() => loadFromStorage(STORAGE_KEYS.ASSIGNMENTS, initialAssignments))

  const [searchQuery, setSearchQuery] = useState("")
  const [draggedAppointment, setDraggedAppointment] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleError = useCallback((error: unknown, context: string) => {
    const message = error instanceof Error ? error.message : "An unexpected error occurred"
    console.error(`Error in ${context}:`, error)
    setError(`${context}: ${message}`)
  }, [])

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.STATE, state)
  }, [state])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.TEAM_MEMBERS, teamMembers)
  }, [teamMembers])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.APPOINTMENTS, appointments)
  }, [appointments])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ASSIGNMENTS, assignments)
  }, [assignments])

  const filteredTeamMembers = useMemo(() => {
    let filtered = teamMembers

    if (state.selectedStatus !== "Status" && state.selectedStatus !== "All Status") {
      filtered = filtered.filter((member) => member.status.toLowerCase() === state.selectedStatus.toLowerCase())
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (member) =>
          member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          member.skills?.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase())),
      )
    }

    return filtered
  }, [teamMembers, state.selectedStatus, searchQuery])

  const filteredAssignments = useMemo(() => {
    let filtered = assignments

    if (state.assignmentFilter === "Assigned") {
      filtered = filtered.filter((assignment) => assignment.assignedTo)
    } else if (state.assignmentFilter === "Unassigned") {
      filtered = filtered.filter((assignment) => !assignment.assignedTo)
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (assignment) =>
          assignment.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          assignment.jobId.toLowerCase().includes(searchQuery.toLowerCase()) ||
          assignment.address.street.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    return filtered
  }, [assignments, state.assignmentFilter, searchQuery])

  const updateState = useCallback((updates: Partial<SchedulerState>) => {
    setState((prev) => {
      const newState = { ...prev, ...updates }

      // Validate date
      if (updates.currentDate && isNaN(updates.currentDate.getTime())) {
        newState.currentDate = new Date()
      }

      return newState
    })
  }, [])

  const addAppointment = useCallback(
    (appointment: Omit<Appointment, "id">) => {
      try {
        setIsLoading(true)
        clearError()

        const validationErrors = validateAppointment(appointment)
        if (validationErrors.length > 0) {
          throw new Error(`Validation failed: ${validationErrors.join(", ")}`)
        }

        if (checkAppointmentConflict(appointments, appointment.memberId, appointment.timeSlot)) {
          throw new Error("Appointment conflict detected")
        }

        const newAppointment = {
          ...appointment,
          id: generateId("apt"),
        }

        setAppointments((prev) => [...prev, newAppointment])
        return true
      } catch (error) {
        handleError(error, "Add Appointment")
        return false
      } finally {
        setIsLoading(false)
      }
    },
    [appointments, handleError, clearError],
  )

  const updateAppointment = useCallback((id: string, updates: Partial<Appointment>) => {
    setAppointments((prev) => prev.map((app) => (app.id === id ? { ...app, ...updates } : app)))
  }, [])

  const deleteAppointment = useCallback((id: string) => {
    setAppointments((prev) => prev.filter((app) => app.id !== id))
  }, [])

  const moveAppointment = useCallback(
    (appointmentId: string, newMemberId: number, newTimeSlot: number) => {
      try {
        setIsLoading(true)
        clearError()

        const appointment = appointments.find((app) => app.id === appointmentId)
        if (!appointment) {
          throw new Error("Appointment not found")
        }

        if (checkAppointmentConflict(appointments, newMemberId, newTimeSlot, appointmentId)) {
          throw new Error("Cannot move appointment: conflict detected")
        }

        setAppointments((prev) =>
          prev.map((app) =>
            app.id === appointmentId ? { ...app, memberId: newMemberId, timeSlot: newTimeSlot } : app,
          ),
        )
        return true
      } catch (error) {
        handleError(error, "Move Appointment")
        return false
      } finally {
        setIsLoading(false)
      }
    },
    [appointments, handleError, clearError],
  )

  const assignJob = useCallback(
    (assignmentId: string, memberId: number) => {
      try {
        setIsLoading(true)
        clearError()

        const assignment = assignments.find((a) => a.id === assignmentId)
        const member = teamMembers.find((m) => m.id === memberId)

        if (!assignment) throw new Error("Assignment not found")
        if (!member) throw new Error("Team member not found")

        const hasRequiredSkills = assignment.requiredSkills?.every((skill) => member.skills?.includes(skill)) ?? true

        if (!hasRequiredSkills) {
          console.warn("Member does not have all required skills for this assignment")
        }

        setAssignments((prev) => prev.map((a) => (a.id === assignmentId ? { ...a, assignedTo: memberId } : a)))
        return true
      } catch (error) {
        handleError(error, "Assign Job")
        return false
      } finally {
        setIsLoading(false)
      }
    },
    [assignments, teamMembers, handleError, clearError],
  )

  const autoAssign = useCallback(
    (assignmentId: string) => {
      try {
        const assignment = assignments.find((a) => a.id === assignmentId)
        if (!assignment || assignment.assignedTo) return false

        const bestMember = findBestMemberForAssignment(assignment, teamMembers, appointments)
        if (!bestMember) return false

        return assignJob(assignmentId, bestMember.id)
      } catch (error) {
        handleError(error, "Auto Assign")
        return false
      }
    },
    [assignments, teamMembers, appointments, assignJob, handleError],
  )

  const bulkAssign = useCallback(() => {
    const unassignedJobs = assignments.filter((a) => !a.assignedTo)
    let assignedCount = 0

    unassignedJobs.forEach((assignment) => {
      if (autoAssign(assignment.id)) {
        assignedCount++
      }
    })

    return assignedCount
  }, [assignments, autoAssign])

  const clearAllAppointments = useCallback(() => {
    setAppointments([])
  }, [])

  const resetToDefaults = useCallback(() => {
    setTeamMembers(initialTeamMembers)
    setAppointments(initialAppointments)
    setAssignments(initialAssignments)
    setState(DEFAULT_STATE)
  }, [])

  const analytics = useMemo(() => {
    const totalAppointments = appointments.length
    const assignedJobs = assignments.filter((a) => a.assignedTo).length
    const unassignedJobs = assignments.length - assignedJobs
    const onlineMembers = teamMembers.filter((m) => m.status === TEAM_STATUS.ONLINE).length
    const busyMembers = teamMembers.filter((m) => m.status === TEAM_STATUS.BUSY).length

    const memberWorkload = teamMembers.map((member) => ({
      id: member.id,
      name: member.name,
      appointments: appointments.filter((app) => app.memberId === member.id).length,
      assignments: assignments.filter((a) => a.assignedTo === member.id).length,
    }))

    return {
      totalAppointments,
      assignedJobs,
      unassignedJobs,
      onlineMembers,
      busyMembers,
      memberWorkload,
      utilizationRate: calculateUtilizationRate(appointments, teamMembers),
    }
  }, [appointments, assignments, teamMembers])

  const updateMemberStatus = useCallback((memberId: number, status: TeamMember["status"]) => {
    setTeamMembers((prev) => prev.map((member) => (member.id === memberId ? { ...member, status } : member)))
  }, [])

  return {
    // State
    state,
    teamMembers: filteredTeamMembers,
    appointments,
    assignments: filteredAssignments,
    searchQuery,
    draggedAppointment,
    analytics,
    isLoading,
    error,

    // Basic operations
    updateState,
    setSearchQuery,
    clearError,

    // Appointment management
    addAppointment,
    updateAppointment,
    deleteAppointment,
    moveAppointment,
    setDraggedAppointment,

    // Assignment management
    assignJob,
    autoAssign,
    bulkAssign,

    // Member management
    updateMemberStatus,

    // Bulk operations
    clearAllAppointments,
    resetToDefaults,
  }
}
