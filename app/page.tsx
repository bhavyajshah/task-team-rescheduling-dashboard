"use client"

import { Suspense, useState } from "react"
import { ErrorBoundary } from "@/components/ui/error-boundary"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Header } from "@/components/team-scheduler/header"
import { EnhancedControls } from "@/components/team-scheduler/enhanced-controls"
import { TeamSidebar } from "@/components/team-scheduler/team-sidebar"
import { CalendarGrid } from "@/components/team-scheduler/calendar-grid"
import { AssignmentSidebar } from "@/components/team-scheduler/assignment-sidebar"
import { EventsView } from "@/components/team-scheduler/events-view"
import { TeamTrackingView } from "@/components/team-scheduler/team-tracking-view"
import { useScheduler } from "@/hooks/use-scheduler"
import { TIME_SLOTS } from "@/lib/constants"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

function TeamSchedulerContent() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const [isMobileAssignmentOpen, setIsMobileAssignmentOpen] = useState(false)

  const {
    state,
    teamMembers,
    appointments,
    assignments,
    searchQuery,
    analytics,
    isLoading,
    error,
    updateState,
    setSearchQuery,
    clearError,
    addAppointment,
    assignJob,
    bulkAssign,
    resetToDefaults,
  } = useScheduler()

  const currentMonth = state.currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  })

  const handleBulkAssign = () => {
    const assignedCount = bulkAssign()
  }

  const renderCurrentView = () => {
    switch (state.selectedView) {
      case "Events":
        return <EventsView />
      case "Team Tracking":
        return <TeamTrackingView />
      case "Team View":
      default:
        return (
          <div className="flex flex-col lg:flex-row min-h-0">
            {isMobileSidebarOpen && (
              <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setIsMobileSidebarOpen(false)} />
            )}

            <div
              className={`
              lg:relative lg:translate-x-0 lg:w-64 lg:flex-shrink-0
              ${
                isMobileSidebarOpen
                  ? "fixed inset-y-0 left-0 z-50 w-80 transform translate-x-0"
                  : "fixed inset-y-0 left-0 z-50 w-80 transform -translate-x-full lg:translate-x-0"
              }
              transition-transform duration-300 ease-in-out
            `}
            >
              <div className="h-full bg-white border-r lg:border-r-0">
                <div className="lg:hidden flex justify-between items-center p-4 border-b">
                  <h3 className="font-semibold">Team Members</h3>
                  <Button variant="ghost" size="sm" onClick={() => setIsMobileSidebarOpen(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <TeamSidebar
                  teamMembers={teamMembers}
                  selectedMemberId={state.selectedMemberId}
                  onMemberSelect={(memberId) => {
                    updateState({ selectedMemberId: memberId })
                    setIsMobileSidebarOpen(false)
                  }}
                />
              </div>
            </div>

            <div className="flex-1 min-w-0 overflow-hidden">
              <div className="h-full overflow-x-auto">
                <CalendarGrid
                  teamMembers={teamMembers}
                  appointments={appointments}
                  timeSlots={TIME_SLOTS}
                  onAppointmentClick={(appointment) => {}}
                  onTimeSlotClick={(memberId, timeSlot) => {
                    const success = addAppointment({
                      clientName: "New Client",
                      startTime: TIME_SLOTS[timeSlot],
                      endTime: TIME_SLOTS[timeSlot + 1] || "3pm",
                      memberId,
                      timeSlot,
                      description: "New appointment",
                      priority: "medium",
                    })
                  }}
                />
              </div>
            </div>

            {isMobileAssignmentOpen && (
              <div
                className="lg:hidden fixed inset-0 bg-black/50 z-40"
                onClick={() => setIsMobileAssignmentOpen(false)}
              />
            )}

            <div
              className={`
              lg:relative lg:translate-x-0 lg:w-80 lg:flex-shrink-0
              ${
                isMobileAssignmentOpen
                  ? "fixed inset-y-0 right-0 z-50 w-80 transform translate-x-0"
                  : "fixed inset-y-0 right-0 z-50 w-80 transform translate-x-full lg:translate-x-0"
              }
              transition-transform duration-300 ease-in-out
            `}
            >
              <div className="h-full bg-white border-l lg:border-l-0">
                <div className="lg:hidden flex justify-between items-center p-4 border-b">
                  <h3 className="font-semibold">Assignments</h3>
                  <Button variant="ghost" size="sm" onClick={() => setIsMobileAssignmentOpen(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <AssignmentSidebar
                  assignments={assignments}
                  onAssign={(assignmentId, memberId) => {
                    const success = assignJob(assignmentId, memberId)
                    setIsMobileAssignmentOpen(false)
                  }}
                  onCreateAssignment={() => {}}
                />
              </div>
            </div>
          </div>
        )
    }
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center">
          <h2 className="text-lg md:text-xl font-semibold text-red-600 mb-2">Error</h2>
          <p className="text-sm md:text-base text-gray-600 mb-4">{error}</p>
          <button
            onClick={clearError}
            className="w-full md:w-auto px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm md:text-base"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-50 flex items-center justify-center">
          <LoadingSpinner size="lg" text="Processing..." />
        </div>
      )}

      <Header
        currentMonth={currentMonth}
        selectedView={state.selectedView}
        onViewChange={(view) => updateState({ selectedView: view })}
        onPreviousMonth={() => {
          const newDate = new Date(state.currentDate)
          newDate.setMonth(newDate.getMonth() - 1)
          updateState({ currentDate: newDate })
        }}
        onNextMonth={() => {
          const newDate = new Date(state.currentDate)
          newDate.setMonth(newDate.getMonth() + 1)
          updateState({ currentDate: newDate })
        }}
      />

      {state.selectedView === "Team View" && (
        <>
          <EnhancedControls
            selectedStatus={state.selectedStatus}
            selectedTeam={state.selectedTeam}
            selectedPeriod={state.selectedPeriod}
            assignmentFilter={state.assignmentFilter}
            searchQuery={searchQuery}
            analytics={analytics}
            onStatusChange={(status) => updateState({ selectedStatus: status })}
            onTeamChange={(team) => updateState({ selectedTeam: team })}
            onPeriodChange={(period) => updateState({ selectedPeriod: period })}
            onAssignmentFilterChange={(filter) => updateState({ assignmentFilter: filter })}
            onSearchChange={setSearchQuery}
            onPreviousDay={() => {
              const newDate = new Date(state.currentDate)
              newDate.setDate(newDate.getDate() - 1)
              updateState({ currentDate: newDate })
            }}
            onNextDay={() => {
              const newDate = new Date(state.currentDate)
              newDate.setDate(newDate.getDate() + 1)
              updateState({ currentDate: newDate })
            }}
            onToday={() => updateState({ currentDate: new Date() })}
            onBulkAssign={handleBulkAssign}
            onReset={resetToDefaults}
          />

          <div className="lg:hidden flex justify-between items-center px-4 py-2 bg-gray-50 border-b">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsMobileSidebarOpen(true)}
              className="flex items-center gap-2"
            >
              <Menu className="h-4 w-4" />
              Team ({teamMembers.length})
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsMobileAssignmentOpen(true)}
              className="flex items-center gap-2"
            >
              Assignments ({assignments.length})
            </Button>
          </div>
        </>
      )}

      <div className="flex-1 min-h-0 p-4">{renderCurrentView()}</div>
    </div>
  )
}

export default function TeamScheduler() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingSpinner size="lg" text="Loading scheduler..." />}>
        <TeamSchedulerContent />
      </Suspense>
    </ErrorBoundary>
  )
}
