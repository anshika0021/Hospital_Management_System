"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, FileText, Pill, Heart } from "lucide-react"

export function PatientDashboard() {
  const appointments = [
    { id: 1, doctor: "Dr. Smith", date: "2024-01-15", time: "10:00 AM", status: "Scheduled" },
    { id: 2, doctor: "Dr. Johnson", date: "2024-01-22", time: "2:00 PM", status: "Scheduled" },
  ]

  const medicalRecords = [
    { date: "2024-01-10", type: "Lab Report", result: "Normal" },
    { date: "2024-01-08", type: "Blood Test", result: "Normal" },
    { date: "2024-01-05", type: "X-Ray", result: "Normal" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Health Portal</h1>
        <p className="text-muted-foreground">Your personal health information and appointments</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Upcoming Appointments</p>
                <p className="text-2xl font-bold">2</p>
              </div>
              <Calendar className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Medical Records</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <FileText className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Prescriptions</p>
                <p className="text-2xl font-bold">3</p>
              </div>
              <Pill className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Health Score</p>
                <p className="text-2xl font-bold">85%</p>
              </div>
              <Heart className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Appointments */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>My Appointments</CardTitle>
          <CardDescription>Scheduled medical visits</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {appointments.map((apt) => (
            <div key={apt.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <p className="font-medium text-foreground">{apt.doctor}</p>
                <p className="text-sm text-muted-foreground">
                  {apt.date} at {apt.time}
                </p>
              </div>
              <Button size="sm">Reschedule</Button>
            </div>
          ))}
          <Button className="w-full mt-3 bg-primary text-primary-foreground">Book New Appointment</Button>
        </CardContent>
      </Card>

      {/* Medical Records */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Medical Records</CardTitle>
          <CardDescription>Your health documents and results</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {medicalRecords.map((record, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <p className="font-medium text-foreground">{record.type}</p>
                  <p className="text-xs text-muted-foreground">{record.date}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-700">{record.result}</span>
                  <Button size="sm" variant="outline">
                    View
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
