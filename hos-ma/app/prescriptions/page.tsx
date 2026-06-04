"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Trash2 } from "lucide-react"

interface Prescription {
  id: string
  patientName: string
  medication: string
  dosage: string
  frequency: string
  duration: string
  prescribedBy: string
  date: string
  status: "Active" | "Completed" | "Expired"
}

const prescriptionsData: Prescription[] = [
  {
    id: "RX-001",
    patientName: "John Doe",
    medication: "Lisinopril",
    dosage: "10mg",
    frequency: "Once daily",
    duration: "30 days",
    prescribedBy: "Dr. Smith",
    date: "2024-01-10",
    status: "Active",
  },
  {
    id: "RX-002",
    patientName: "Jane Smith",
    medication: "Metformin",
    dosage: "500mg",
    frequency: "Twice daily",
    duration: "60 days",
    prescribedBy: "Dr. Johnson",
    date: "2024-01-08",
    status: "Active",
  },
  {
    id: "RX-003",
    patientName: "Robert Johnson",
    medication: "Aspirin",
    dosage: "325mg",
    frequency: "Once daily",
    duration: "90 days",
    prescribedBy: "Dr. Williams",
    date: "2023-12-10",
    status: "Active",
  },
  {
    id: "RX-004",
    patientName: "Sarah Williams",
    medication: "Amoxicillin",
    dosage: "500mg",
    frequency: "Three times daily",
    duration: "7 days",
    prescribedBy: "Dr. Brown",
    date: "2024-01-05",
    status: "Completed",
  },
]

export default function PrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState(prescriptionsData)
  const [filterStatus, setFilterStatus] = useState("Active")
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [newPrescription, setNewPrescription] = useState({
    patientName: "",
    medication: "",
    dosage: "",
    frequency: "",
    duration: "",
    prescribedBy: "",
    status: "Active" as "Active" | "Completed" | "Expired",
  })
  const userRole = localStorage.getItem("userRole") || "admin"

  const handleAddPrescription = () => {
    const prescription: Prescription = {
      id: `RX-${String(prescriptions.length + 1).padStart(3, "0")}`,
      ...newPrescription,
      date: new Date().toISOString().split("T")[0],
    }
    setPrescriptions([prescription, ...prescriptions])
    setIsAddModalOpen(false)
    setNewPrescription({
      patientName: "",
      medication: "",
      dosage: "",
      frequency: "",
      duration: "",
      prescribedBy: "",
      status: "Active",
    })
  }

  const handleDeletePrescription = (id: string) => {
    setPrescriptions(prescriptions.filter((rx) => rx.id !== id))
  }

  const filteredPrescriptions = prescriptions.filter((rx) => rx.status === filterStatus)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700"
      case "Completed":
        return "bg-blue-100 text-blue-700"
      case "Expired":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role={userRole} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar role={userRole} />
        <main className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Prescriptions</h1>
                <p className="text-muted-foreground">Manage patient medications and prescriptions</p>
              </div>
              <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-primary text-primary-foreground gap-2">
                    <Plus className="w-4 h-4" />
                    New Prescription
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create New Prescription</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="patientName">Patient Name</Label>
                      <Input
                        id="patientName"
                        value={newPrescription.patientName}
                        onChange={(e) => setNewPrescription({ ...newPrescription, patientName: e.target.value })}
                        placeholder="Enter patient name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="medication">Medication</Label>
                      <Input
                        id="medication"
                        value={newPrescription.medication}
                        onChange={(e) => setNewPrescription({ ...newPrescription, medication: e.target.value })}
                        placeholder="Enter medication name"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="dosage">Dosage</Label>
                        <Input
                          id="dosage"
                          value={newPrescription.dosage}
                          onChange={(e) => setNewPrescription({ ...newPrescription, dosage: e.target.value })}
                          placeholder="e.g. 10mg"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="frequency">Frequency</Label>
                        <Input
                          id="frequency"
                          value={newPrescription.frequency}
                          onChange={(e) => setNewPrescription({ ...newPrescription, frequency: e.target.value })}
                          placeholder="e.g. Twice daily"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="duration">Duration</Label>
                        <Input
                          id="duration"
                          value={newPrescription.duration}
                          onChange={(e) => setNewPrescription({ ...newPrescription, duration: e.target.value })}
                          placeholder="e.g. 30 days"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="prescribedBy">Prescribed By</Label>
                        <Input
                          id="prescribedBy"
                          value={newPrescription.prescribedBy}
                          onChange={(e) => setNewPrescription({ ...newPrescription, prescribedBy: e.target.value })}
                          placeholder="Doctor name"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="status">Status</Label>
                      <Select
                        value={newPrescription.status}
                        onValueChange={(value) =>
                          setNewPrescription({
                            ...newPrescription,
                            status: value as "Active" | "Completed" | "Expired",
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Active">Active</SelectItem>
                          <SelectItem value="Completed">Completed</SelectItem>
                          <SelectItem value="Expired">Expired</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleAddPrescription}>Create Prescription</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Filters */}
            <Card className="border-border">
              <CardContent className="p-4">
                <div className="flex flex-wrap gap-2">
                  {["Active", "Completed", "Expired"].map((status) => (
                    <Button
                      key={status}
                      variant={filterStatus === status ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilterStatus(status)}
                      className={filterStatus === status ? "bg-primary text-primary-foreground" : ""}
                    >
                      {status}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Prescriptions Table */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Prescription Records</CardTitle>
                <CardDescription>Total: {filteredPrescriptions.length}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Rx ID</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Patient</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Medication</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Dosage</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Frequency</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Duration</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Prescribed By</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredPrescriptions.map((rx) => (
                        <tr key={rx.id} className="border-b border-border hover:bg-muted/50 transition">
                          <td className="py-4 px-4 font-medium text-foreground">{rx.id}</td>
                          <td className="py-4 px-4 text-muted-foreground">{rx.patientName}</td>
                          <td className="py-4 px-4 font-medium text-foreground">{rx.medication}</td>
                          <td className="py-4 px-4 text-muted-foreground">{rx.dosage}</td>
                          <td className="py-4 px-4 text-muted-foreground">{rx.frequency}</td>
                          <td className="py-4 px-4 text-muted-foreground">{rx.duration}</td>
                          <td className="py-4 px-4 text-muted-foreground">{rx.prescribedBy}</td>
                          <td className="py-4 px-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(rx.status)}`}>
                              {rx.status}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-destructive hover:bg-destructive hover:text-destructive-foreground"
                              onClick={() => handleDeletePrescription(rx.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
