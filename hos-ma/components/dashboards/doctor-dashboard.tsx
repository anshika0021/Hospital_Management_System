"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Calendar, FileText, Pill } from "lucide-react"

export function DoctorDashboard() {
  const patients = [
    { id: 1, name: "John Doe", condition: "Hypertension", lastVisit: "2024-01-10", status: "Stable" },
    { id: 2, name: "Jane Smith", condition: "Diabetes", lastVisit: "2024-01-08", status: "Monitoring" },
    { id: 3, name: "Robert Johnson", condition: "Cardiac", lastVisit: "2024-01-05", status: "Critical" },
  ]

  const appointments = [
    { id: 1, patient: "John Doe", time: "10:00 AM", duration: "30 min", type: "Follow-up" },
    { id: 2, patient: "Jane Smith", time: "2:00 PM", duration: "45 min", type: "Consultation" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Doctor's Portal</h1>
        <p className="text-muted-foreground">Manage patients and appointments</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">My Patients</p>
                <p className="text-2xl font-bold">42</p>
              </div>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Today's Appointments</p>
                <p className="text-2xl font-bold">5</p>
              </div>
              <Calendar className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Records</p>
                <p className="text-2xl font-bold">8</p>
              </div>
              <FileText className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Prescriptions</p>
                <p className="text-2xl font-bold">15</p>
              </div>
              <Pill className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Appointments */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Today's Appointments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {appointments.map((apt) => (
              <div key={apt.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div>
                  <p className="font-medium text-foreground">{apt.patient}</p>
                  <p className="text-sm text-muted-foreground">
                    {apt.type} • {apt.duration}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary">{apt.time}</p>
                  <Button size="sm" className="mt-1">
                    View
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Patient List */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>My Patients</CardTitle>
          <CardDescription>Active patient list</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 font-semibold text-foreground">Patient Name</th>
                  <th className="text-left py-3 font-semibold text-foreground">Condition</th>
                  <th className="text-left py-3 font-semibold text-foreground">Last Visit</th>
                  <th className="text-left py-3 font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((patient) => (
                  <tr key={patient.id} className="border-b border-border hover:bg-muted/50 transition">
                    <td className="py-4 text-foreground">{patient.name}</td>
                    <td className="py-4 text-muted-foreground">{patient.condition}</td>
                    <td className="py-4 text-muted-foreground">{patient.lastVisit}</td>
                    <td className="py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          patient.status === "Stable"
                            ? "bg-green-100 text-green-700"
                            : patient.status === "Monitoring"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                        }`}
                      >
                        {patient.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
