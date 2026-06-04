"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { AdminDashboard } from "@/components/dashboards/admin-dashboard"
import { DoctorDashboard } from "@/components/dashboards/doctor-dashboard"
import { NurseDashboard } from "@/components/dashboards/nurse-dashboard"
import { ReceptionistDashboard } from "@/components/dashboards/receptionist-dashboard"
import { PatientDashboard } from "@/components/dashboards/patient-dashboard"

export default function DashboardPage() {
  const router = useRouter()
  const [userRole, setUserRole] = useState<string>("")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const role = localStorage.getItem("userRole")
    if (!role) {
      router.push("/")
    } else {
      setUserRole(role)
    }
  }, [router])

  if (!mounted || !userRole) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  const dashboardComponents = {
    admin: <AdminDashboard />,
    doctor: <DoctorDashboard />,
    nurse: <NurseDashboard />,
    receptionist: <ReceptionistDashboard />,
    patient: <PatientDashboard />,
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role={userRole} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar role={userRole} />
        <main className="flex-1 overflow-auto">
          <div className="p-6">{dashboardComponents[userRole as keyof typeof dashboardComponents]}</div>
        </main>
      </div>
    </div>
  )
}
