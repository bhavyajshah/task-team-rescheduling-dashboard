"use client"

import { motion } from "framer-motion"
import { Calendar, Clock, MapPin, User, Plus, Filter, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface Event {
  id: string
  title: string
  client: string
  date: string
  time: string
  duration: string
  location: string
  assignedTo: string[]
  status: "scheduled" | "in-progress" | "completed" | "cancelled"
  priority: "low" | "medium" | "high"
}

const mockEvents: Event[] = [
  {
    id: "1",
    title: "Client Meeting",
    client: "Acme Corp",
    date: "2024-11-29",
    time: "9:00 AM",
    duration: "2 hours",
    location: "123 Business St, Downtown",
    assignedTo: ["Member 1", "Member 3"],
    status: "scheduled",
    priority: "high",
  },
  {
    id: "2",
    title: "Project Review",
    client: "Tech Solutions",
    date: "2024-11-29",
    time: "11:30 AM",
    duration: "1.5 hours",
    location: "Conference Room A",
    assignedTo: ["Member 2", "Member 4"],
    status: "in-progress",
    priority: "medium",
  },
  {
    id: "3",
    title: "Site Inspection",
    client: "BuildCo",
    date: "2024-11-29",
    time: "2:00 PM",
    duration: "3 hours",
    location: "456 Construction Ave",
    assignedTo: ["Member 5", "Member 6"],
    status: "scheduled",
    priority: "high",
  },
  {
    id: "4",
    title: "Training Session",
    client: "Internal",
    date: "2024-11-30",
    time: "10:00 AM",
    duration: "4 hours",
    location: "Training Room B",
    assignedTo: ["Member 7", "Member 8", "Member 9"],
    status: "scheduled",
    priority: "low",
  },
]

const statusColors = {
  scheduled: "bg-blue-100 text-blue-800 border-blue-200",
  "in-progress": "bg-green-100 text-green-800 border-green-200",
  completed: "bg-gray-100 text-gray-800 border-gray-200",
  cancelled: "bg-red-100 text-red-800 border-red-200",
}

const priorityColors = {
  low: "bg-gray-100 text-gray-600",
  medium: "bg-yellow-100 text-yellow-700",
  high: "bg-red-100 text-red-700",
}

export function EventsView() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="h-full flex flex-col"
    >
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input placeholder="Search events..." className="pl-10" />
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            New Event
          </Button>
        </div>
      </div>

      {/* Events List */}
      <div className="flex-1 overflow-auto">
        <div className="space-y-4">
          {mockEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                {/* Event Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{event.title}</h3>
                      <p className="text-sm text-gray-600">{event.client}</p>
                    </div>
                    <div className="flex gap-2">
                      <Badge className={priorityColors[event.priority]}>{event.priority}</Badge>
                      <Badge className={statusColors[event.status]}>{event.status}</Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(event.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>
                        {event.time} ({event.duration})
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span className="truncate">{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{event.assignedTo.length} assigned</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                  <Button variant="outline" size="sm">
                    View
                  </Button>
                </div>
              </div>

              {/* Assigned Team Members */}
              <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">Assigned to:</span>
                  <div className="flex gap-1">
                    {event.assignedTo.map((member, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {member}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-blue-600">
            {mockEvents.filter((e) => e.status === "scheduled").length}
          </div>
          <div className="text-sm text-blue-600">Scheduled</div>
        </div>
        <div className="bg-green-50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-green-600">
            {mockEvents.filter((e) => e.status === "in-progress").length}
          </div>
          <div className="text-sm text-green-600">In Progress</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-gray-600">
            {mockEvents.filter((e) => e.status === "completed").length}
          </div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
        <div className="bg-red-50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-red-600">
            {mockEvents.filter((e) => e.priority === "high").length}
          </div>
          <div className="text-sm text-red-600">High Priority</div>
        </div>
      </div>
    </motion.div>
  )
}
