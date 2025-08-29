export const TIME_SLOTS = ["6am", "7am", "8am", "9am", "10am", "11am", "12pm", "1pm", "2pm"] as const

export const TEAM_STATUS = {
  ONLINE: "online",
  BUSY: "busy",
  AWAY: "away",
  OFFLINE: "offline",
} as const

export const PRIORITY_LEVELS = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
} as const

export const SKILLS = [
  "plumbing",
  "electrical",
  "hvac",
  "general",
  "painting",
  "carpentry",
  "roofing",
  "landscaping",
] as const

export const STORAGE_KEYS = {
  TEAM_MEMBERS: "scheduler_team_members",
  APPOINTMENTS: "scheduler_appointments",
  ASSIGNMENTS: "scheduler_assignments",
  STATE: "scheduler_state",
} as const

export const VIEW_TYPES = {
  EVENTS: "Events",
  TEAM_VIEW: "Team View",
  TEAM_TRACKING: "Team Tracking",
} as const

export const TIME_PERIODS = {
  THIRTY_MIN: "30 min",
  ONE_HOUR: "1 hour",
  TWO_HOURS: "2 hours",
} as const

export const ASSIGNMENT_FILTERS = {
  ASSIGNED: "Assigned",
  UNASSIGNED: "Unassigned",
} as const

export const DEFAULT_STATE = {
  selectedView: VIEW_TYPES.TEAM_VIEW,
  selectedPeriod: TIME_PERIODS.ONE_HOUR,
  selectedStatus: "Status",
  selectedTeam: "Team",
  assignmentFilter: ASSIGNMENT_FILTERS.ASSIGNED,
  currentDate: new Date(),
} as const
