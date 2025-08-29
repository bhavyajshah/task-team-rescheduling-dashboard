export interface TeamMember {
  id: number
  name: string
  status: "online" | "busy" | "away" | "offline"
  skills?: string[]
  availability?: TimeSlot[]
}

export interface Appointment {
  id: string
  clientName: string
  startTime: string
  endTime: string
  memberId: number
  timeSlot: number
  description?: string
  priority?: "low" | "medium" | "high"
}

export interface Assignment {
  id: string
  clientName: string
  jobId: string
  address: {
    street: string
    city: string
    state: string
    zip: string
  }
  priority: "low" | "medium" | "high"
  estimatedDuration: number
  requiredSkills?: string[]
  assignedTo?: number
}

export interface TimeSlot {
  start: string
  end: string
  available: boolean
}

export interface SchedulerState {
  selectedView: string
  selectedPeriod: string
  selectedStatus: string
  selectedTeam: string
  assignmentFilter: string
  currentDate: Date
  selectedMemberId?: number
}
