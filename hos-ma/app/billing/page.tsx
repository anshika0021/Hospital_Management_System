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
import { DollarSign, TrendingUp, Clock, CheckCircle, Trash2 } from "lucide-react"

interface Invoice {
  id: string
  patientName: string
  date: string
  amount: number
  status: "Paid" | "Pending" | "Overdue"
  services: string[]
}

const invoicesData: Invoice[] = [
  {
    id: "INV-001",
    patientName: "John Doe",
    date: "2024-01-10",
    amount: 250.0,
    status: "Paid",
    services: ["Consultation", "Blood Test"],
  },
  {
    id: "INV-002",
    patientName: "Jane Smith",
    date: "2024-01-09",
    amount: 450.5,
    status: "Pending",
    services: ["Surgery Consultation", "Imaging"],
  },
  {
    id: "INV-003",
    patientName: "Robert Johnson",
    date: "2024-01-01",
    amount: 1200.0,
    status: "Overdue",
    services: ["Hospital Stay (3 nights)", "Lab Tests", "Medications"],
  },
  {
    id: "INV-004",
    patientName: "Sarah Williams",
    date: "2024-01-08",
    amount: 350.0,
    status: "Paid",
    services: ["Dental Checkup", "Cleaning"],
  },
]

export default function BillingPage() {
  const [invoices, setInvoices] = useState(invoicesData)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [newInvoice, setNewInvoice] = useState({
    patientName: "",
    amount: "",
    services: "",
    status: "Pending" as "Paid" | "Pending" | "Overdue",
  })
  const userRole = localStorage.getItem("userRole") || "admin"

  const handleAddInvoice = () => {
    const invoice: Invoice = {
      id: `INV-${String(invoices.length + 1).padStart(3, "0")}`,
      patientName: newInvoice.patientName,
      date: new Date().toISOString().split("T")[0],
      amount: Number.parseFloat(newInvoice.amount),
      status: newInvoice.status,
      services: newInvoice.services.split(",").map((s) => s.trim()),
    }
    setInvoices([invoice, ...invoices])
    setIsAddModalOpen(false)
    setNewInvoice({
      patientName: "",
      amount: "",
      services: "",
      status: "Pending",
    })
  }

  const handleDeleteInvoice = (id: string) => {
    setInvoices(invoices.filter((inv) => inv.id !== id))
    setExpandedId(null)
  }

  const handleMarkAsPaid = (id: string) => {
    setInvoices(invoices.map((inv) => (inv.id === id ? { ...inv, status: "Paid" as const } : inv)))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-700"
      case "Pending":
        return "bg-blue-100 text-blue-700"
      case "Overdue":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const stats = [
    {
      label: "Total Revenue",
      value: "$2,250.50",
      icon: DollarSign,
      color: "bg-green-100 text-green-700",
    },
    {
      label: "Pending Payments",
      value: "$450.50",
      icon: Clock,
      color: "bg-blue-100 text-blue-700",
    },
    {
      label: "Overdue Amount",
      value: "$1,200.00",
      icon: TrendingUp,
      color: "bg-red-100 text-red-700",
    },
    {
      label: "Paid Invoices",
      value: "2",
      icon: CheckCircle,
      color: "bg-green-100 text-green-700",
    },
  ]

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
                <h1 className="text-3xl font-bold text-foreground">Billing & Payments</h1>
                <p className="text-muted-foreground">Manage invoices and patient payments</p>
              </div>
              <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-primary text-primary-foreground">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Create Invoice
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create New Invoice</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="patientName">Patient Name</Label>
                      <Input
                        id="patientName"
                        value={newInvoice.patientName}
                        onChange={(e) => setNewInvoice({ ...newInvoice, patientName: e.target.value })}
                        placeholder="Enter patient name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="amount">Amount ($)</Label>
                      <Input
                        id="amount"
                        type="number"
                        step="0.01"
                        value={newInvoice.amount}
                        onChange={(e) => setNewInvoice({ ...newInvoice, amount: e.target.value })}
                        placeholder="0.00"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="services">Services (comma separated)</Label>
                      <Input
                        id="services"
                        value={newInvoice.services}
                        onChange={(e) => setNewInvoice({ ...newInvoice, services: e.target.value })}
                        placeholder="e.g. Consultation, Lab Test, X-Ray"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="status">Status</Label>
                      <Select
                        value={newInvoice.status}
                        onValueChange={(value) =>
                          setNewInvoice({ ...newInvoice, status: value as "Paid" | "Pending" | "Overdue" })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Paid">Paid</SelectItem>
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="Overdue">Overdue</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleAddInvoice}>Create Invoice</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <Card key={stat.label} className="border-border">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="text-2xl font-bold mt-2 text-foreground">{stat.value}</p>
                      </div>
                      <div className={`p-3 rounded-full ${stat.color}`}>
                        <stat.icon className="w-6 h-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Invoices */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Invoices</CardTitle>
                <CardDescription>Patient billing records</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {invoices.map((invoice) => (
                  <div key={invoice.id} className="border border-border rounded-lg overflow-hidden">
                    <div
                      className="p-4 bg-muted hover:bg-muted/80 transition cursor-pointer"
                      onClick={() => setExpandedId(expandedId === invoice.id ? null : invoice.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-4">
                            <div>
                              <p className="font-semibold text-foreground">{invoice.id}</p>
                              <p className="text-sm text-muted-foreground">{invoice.patientName}</p>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-foreground">${invoice.amount.toFixed(2)}</p>
                          <p className="text-xs text-muted-foreground">{invoice.date}</p>
                        </div>
                        <span
                          className={`ml-4 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}
                        >
                          {invoice.status}
                        </span>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {expandedId === invoice.id && (
                      <div className="p-4 border-t border-border bg-card space-y-4">
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Services Rendered</h4>
                          <ul className="space-y-1">
                            {invoice.services.map((service, i) => (
                              <li key={i} className="text-sm text-muted-foreground">
                                • {service}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Invoice ID</p>
                            <p className="font-medium text-foreground">{invoice.id}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Date</p>
                            <p className="font-medium text-foreground">{invoice.date}</p>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <Button
                            size="sm"
                            className="bg-primary text-primary-foreground"
                            onClick={() => handleMarkAsPaid(invoice.id)}
                            disabled={invoice.status === "Paid"}
                          >
                            {invoice.status === "Paid" ? "Already Paid" : "Mark as Paid"}
                          </Button>
                          <Button size="sm" variant="outline">
                            Send Reminder
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent"
                            onClick={() => handleDeleteInvoice(invoice.id)}
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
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
