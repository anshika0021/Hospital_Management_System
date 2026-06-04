"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Users, FileText } from "lucide-react"

export function ReceptionistDashboard() {
  const upcomingAppointments = [
    { id: 1, patient: "John Doe", doctor: "Dr. Smith", time: "10:00 AM", status: "Confirmed" },
    { id: 2, patient: "Jane Smith", doctor: "Dr. Johnson", time: "11:30 AM", status: "Confirmed" },
    { id: 3, patient: "Robert Johnson", doctor: "Dr. Williams", time: "2:00 PM", status: "Pending" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Reception Dashboard</h1>
        <p className="text-muted-foreground">Manage appointments and patient check-ins</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Today's Appointments</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <Calendar className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Checked In</p>
                <p className="text-2xl font-bold">8</p>
              </div>
              <Users className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Waiting</p>
                <p className="text-2xl font-bold">3</p>
              </div>
              <Clock className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Docs</p>
                <p className="text-2xl font-bold">5</p>
              </div>
              <FileText className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Appointments */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Today's Appointments</CardTitle>
          <CardDescription>Manage patient check-ins</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingAppointments.map((apt) => (
              <div key={apt.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div>
                  <p className="font-medium text-foreground">{apt.patient}</p>
                  <p className="text-sm text-muted-foreground">
                    {apt.doctor} • {apt.time}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      apt.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {apt.status}
                  </span>
                  <Button size="sm">Check In</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* New Appointment Booking */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Schedule New Appointment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Patient Name"
              className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground"
            />
            <input
              type="text"
              placeholder="Doctor"
              className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground"
            />
            <input
              type="datetime-local"
              className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground"
            />
            <Button className="w-full bg-primary text-primary-foreground">Book Appointment</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
