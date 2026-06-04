"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Download, Share2, Trash2 } from "lucide-react"

interface MedicalRecord {
  id: number
  patientName: string
  recordType: string
  date: string
  doctor: string
  description: string
  status: "Filed" | "Pending"
}

const recordsData: MedicalRecord[] = [
  {
    id: 1,
    patientName: "John Doe",
    recordType: "Consultation Notes",
    date: "2024-01-10",
    doctor: "Dr. Smith",
    description: "Follow-up consultation for hypertension management. BP readings stable.",
    status: "Filed",
  },
  {
    id: 2,
    patientName: "Jane Smith",
    recordType: "Lab Results",
    date: "2024-01-09",
    doctor: "Lab Tech - Brown",
    description: "Blood work completed. All values within normal range.",
    status: "Filed",
  },
  {
    id: 3,
    patientName: "Robert Johnson",
    recordType: "Imaging Report",
    date: "2024-01-08",
    doctor: "Dr. Williams",
    description: "CT Scan - No abnormalities detected. Results show improvement.",
    status: "Pending",
  },
  {
    id: 4,
    patientName: "Sarah Williams",
    recordType: "Surgery Report",
    date: "2024-01-07",
    doctor: "Dr. Johnson",
    description: "Successful appendectomy. Patient recovery progressing well.",
    status: "Filed",
  },
]

export default function MedicalRecordsPage() {
  const [records, setRecords] = useState(recordsData)
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [newRecord, setNewRecord] = useState({
    patientName: "",
    recordType: "",
    doctor: "",
    description: "",
    status: "Pending" as "Filed" | "Pending",
  })
  const userRole = localStorage.getItem("userRole") || "admin"

  const handleAddRecord = () => {
    const record: MedicalRecord = {
      id: records.length + 1,
      ...newRecord,
      date: new Date().toISOString().split("T")[0],
    }
    setRecords([record, ...records])
    setIsAddModalOpen(false)
    setNewRecord({
      patientName: "",
      recordType: "",
      doctor: "",
      description: "",
      status: "Pending",
    })
  }

  const handleDeleteRecord = (id: number) => {
    setRecords(records.filter((r) => r.id !== id))
    setExpandedId(null)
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
                <h1 className="text-3xl font-bold text-foreground">Medical Records</h1>
                <p className="text-muted-foreground">View and manage patient medical records</p>
              </div>
              <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-primary text-primary-foreground">
                    <FileText className="w-4 h-4 mr-2" />
                    New Record
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create New Medical Record</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="patientName">Patient Name</Label>
                      <Input
                        id="patientName"
                        value={newRecord.patientName}
                        onChange={(e) => setNewRecord({ ...newRecord, patientName: e.target.value })}
                        placeholder="Enter patient name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="recordType">Record Type</Label>
                      <Select
                        value={newRecord.recordType}
                        onValueChange={(value) => setNewRecord({ ...newRecord, recordType: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Consultation Notes">Consultation Notes</SelectItem>
                          <SelectItem value="Lab Results">Lab Results</SelectItem>
                          <SelectItem value="Imaging Report">Imaging Report</SelectItem>
                          <SelectItem value="Surgery Report">Surgery Report</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="doctor">Doctor/Provider</Label>
                      <Input
                        id="doctor"
                        value={newRecord.doctor}
                        onChange={(e) => setNewRecord({ ...newRecord, doctor: e.target.value })}
                        placeholder="Enter doctor name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={newRecord.description}
                        onChange={(e) => setNewRecord({ ...newRecord, description: e.target.value })}
                        placeholder="Enter record details"
                        rows={4}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="status">Status</Label>
                      <Select
                        value={newRecord.status}
                        onValueChange={(value) => setNewRecord({ ...newRecord, status: value as "Filed" | "Pending" })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Filed">Filed</SelectItem>
                          <SelectItem value="Pending">Pending</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleAddRecord}>Create Record</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-border">
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">Total Records</p>
                  <p className="text-2xl font-bold mt-2">{records.length}</p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">Filed</p>
                  <p className="text-2xl font-bold mt-2 text-green-600">
                    {records.filter((r) => r.status === "Filed").length}
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">Pending Review</p>
                  <p className="text-2xl font-bold mt-2 text-yellow-600">
                    {records.filter((r) => r.status === "Pending").length}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Records List */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Patient Medical Records</CardTitle>
                <CardDescription>Complete medical documentation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {records.map((record) => (
                  <div key={record.id} className="border border-border rounded-lg overflow-hidden">
                    <div
                      className="p-4 bg-muted hover:bg-muted/80 transition cursor-pointer"
                      onClick={() => setExpandedId(expandedId === record.id ? null : record.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 flex-1">
                          <div className="p-2 rounded bg-primary/10">
                            <FileText className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">{record.patientName}</p>
                            <p className="text-sm text-muted-foreground">{record.recordType}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-foreground">{record.date}</p>
                          <p className="text-xs text-muted-foreground">{record.doctor}</p>
                        </div>
                        <span
                          className={`ml-4 px-3 py-1 rounded-full text-xs font-medium ${
                            record.status === "Filed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {record.status}
                        </span>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {expandedId === record.id && (
                      <div className="p-4 border-t border-border bg-card space-y-4">
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Record Details</h4>
                          <p className="text-sm text-muted-foreground">{record.description}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Patient</p>
                            <p className="font-medium text-foreground">{record.patientName}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Record Type</p>
                            <p className="font-medium text-foreground">{record.recordType}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Created By</p>
                            <p className="font-medium text-foreground">{record.doctor}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Date</p>
                            <p className="font-medium text-foreground">{record.date}</p>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <Button size="sm" className="gap-1">
                            <Download className="w-4 h-4" />
                            Download
                          </Button>
                          <Button size="sm" variant="outline" className="gap-1 bg-transparent">
                            <Share2 className="w-4 h-4" />
                            Share
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-destructive bg-transparent hover:bg-destructive hover:text-destructive-foreground"
                            onClick={() => handleDeleteRecord(record.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
