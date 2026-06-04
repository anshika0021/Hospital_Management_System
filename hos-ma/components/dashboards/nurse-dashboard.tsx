"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, Activity, Heart } from "lucide-react"

export function NurseDashboard() {
  const vitalSigns = [
    { patient: "John Doe", room: "101", bp: "120/80", hr: "72", temp: "98.6F", o2: "98%", status: "Normal" },
    { patient: "Jane Smith", room: "102", bp: "140/90", hr: "85", temp: "99.2F", o2: "96%", status: "Monitor" },
    { patient: "Robert Johnson", room: "103", bp: "165/105", hr: "105", temp: "100.5F", o2: "94%", status: "Alert" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Nurse Dashboard</h1>
        <p className="text-muted-foreground">Monitor patient vital signs and tasks</p>
      </div>

      {/* Alert Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Heart className="w-8 h-8 text-green-500" />
              <div>
                <p className="text-sm text-green-700">Stable Patients</p>
                <p className="text-2xl font-bold text-green-900">18</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Activity className="w-8 h-8 text-yellow-500" />
              <div>
                <p className="text-sm text-yellow-700">Monitoring</p>
                <p className="text-2xl font-bold text-yellow-900">7</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-8 h-8 text-red-500" />
              <div>
                <p className="text-sm text-red-700">Alert</p>
                <p className="text-2xl font-bold text-red-900">2</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Vital Signs Table */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Patient Vital Signs</CardTitle>
          <CardDescription>Current monitoring data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 font-semibold text-foreground">Patient</th>
                  <th className="text-left py-3 font-semibold text-foreground">Room</th>
                  <th className="text-left py-3 font-semibold text-foreground">Blood Pressure</th>
                  <th className="text-left py-3 font-semibold text-foreground">Heart Rate</th>
                  <th className="text-left py-3 font-semibold text-foreground">Temperature</th>
                  <th className="text-left py-3 font-semibold text-foreground">O2 Sat</th>
                  <th className="text-left py-3 font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {vitalSigns.map((patient, i) => (
                  <tr key={i} className="border-b border-border hover:bg-muted/50 transition">
                    <td className="py-4 font-medium text-foreground">{patient.patient}</td>
                    <td className="py-4 text-muted-foreground">{patient.room}</td>
                    <td className="py-4 text-muted-foreground">{patient.bp}</td>
                    <td className="py-4 text-muted-foreground">{patient.hr}</td>
                    <td className="py-4 text-muted-foreground">{patient.temp}</td>
                    <td className="py-4 text-muted-foreground">{patient.o2}</td>
                    <td className="py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          patient.status === "Normal"
                            ? "bg-green-100 text-green-700"
                            : patient.status === "Monitor"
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

      {/* Tasks */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Assigned Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { task: "Medication - Room 101", time: "11:30 AM", patient: "John Doe" },
              { task: "Vital Signs - Room 102", time: "12:00 PM", patient: "Jane Smith" },
              { task: "Wound Dressing - Room 103", time: "1:00 PM", patient: "Robert Johnson" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <p className="font-medium text-foreground">{item.task}</p>
                  <p className="text-xs text-muted-foreground">{item.patient}</p>
                </div>
                <Button size="sm">Done</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
