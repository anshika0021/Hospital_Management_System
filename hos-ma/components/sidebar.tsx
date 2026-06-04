"use client"

import { useState } from "react"
import {
  Heart,
  Menu,
  X,
  Users,
  Calendar,
  Pill,
  BarChart3,
  Settings,
  FileText,
  Stethoscope,
  DollarSign,
} from "lucide-react"

const menuItems = {
  admin: [
    { label: "Dashboard", icon: BarChart3, href: "/dashboard" },
    { label: "Patients", icon: Users, href: "/patients" },
    { label: "Staff Management", icon: Stethoscope, href: "/staff" },
    { label: "Appointments", icon: Calendar, href: "/appointments" },
    { label: "Inventory", icon: Pill, href: "/inventory" },
    { label: "Medical Records", icon: FileText, href: "/medical-records" },
    { label: "Billing", icon: DollarSign, href: "/billing" },
    { label: "Prescriptions", icon: Pill, href: "/prescriptions" },
    { label: "Settings", icon: Settings, href: "#" },
  ],
  doctor: [
    { label: "Dashboard", icon: BarChart3, href: "/dashboard" },
    { label: "My Patients", icon: Users, href: "/patients" },
    { label: "Appointments", icon: Calendar, href: "/appointments" },
    { label: "Medical Records", icon: FileText, href: "/medical-records" },
    { label: "Prescriptions", icon: Pill, href: "/prescriptions" },
  ],
  nurse: [
    { label: "Dashboard", icon: BarChart3, href: "/dashboard" },
    { label: "Patients", icon: Users, href: "/patients" },
    { label: "Medical Records", icon: FileText, href: "/medical-records" },
    { label: "Inventory", icon: Pill, href: "/inventory" },
    { label: "Prescriptions", icon: Pill, href: "/prescriptions" },
  ],
  receptionist: [
    { label: "Dashboard", icon: BarChart3, href: "/dashboard" },
    { label: "Appointments", icon: Calendar, href: "/appointments" },
    { label: "Patients", icon: Users, href: "/patients" },
    { label: "Billing", icon: DollarSign, href: "/billing" },
  ],
  patient: [
    { label: "Dashboard", icon: BarChart3, href: "/dashboard" },
    { label: "My Appointments", icon: Calendar, href: "/appointments" },
    { label: "Medical Records", icon: FileText, href: "/medical-records" },
    { label: "Prescriptions", icon: Pill, href: "/prescriptions" },
  ],
}

export function Sidebar({ role }: { role: string }) {
  const [isOpen, setIsOpen] = useState(true)
  const items = menuItems[role as keyof typeof menuItems] || menuItems.patient

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-primary text-primary-foreground p-2 rounded-lg"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed lg:static top-0 left-0 h-screen bg-card border-r border-border transition-all duration-300 ${
          isOpen ? "w-64" : "w-0 -translate-x-full lg:w-20"
        } overflow-hidden`}
      >
        <div className="p-6 flex items-center gap-3 border-b border-border">
          <div className="bg-primary rounded-full p-2">
            <Heart className="w-5 h-5 text-primary-foreground" />
          </div>
          {isOpen && <span className="font-bold text-lg text-foreground">MediCare</span>}
        </div>

        <nav className="p-4 space-y-2">
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span className="text-sm font-medium">{item.label}</span>}
            </a>
          ))}
        </nav>
      </div>

      {/* Mobile Overlay */}
      {isOpen && <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setIsOpen(false)} />}
    </>
  )
}
