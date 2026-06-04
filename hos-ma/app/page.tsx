"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle, Heart } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

const userRoles = [
  { value: "admin", label: "Administrator" },
  { value: "doctor", label: "Doctor" },
  { value: "nurse", label: "Nurse" },
  { value: "receptionist", label: "Receptionist" },
  { value: "patient", label: "Patient" },
]

const demoCredentials = {
  admin: { email: "admin@medicare.com", password: "admin123" },
  doctor: { email: "dr.smith@medicare.com", password: "doctor123" },
  nurse: { email: "nurse@medicare.com", password: "nurse123" },
  receptionist: { email: "reception@medicare.com", password: "reception123" },
  patient: { email: "patient@medicare.com", password: "patient123" },
}

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<string>("admin")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleRoleSelect = (role: string) => {
    setSelectedRole(role)
    const creds = demoCredentials[role as keyof typeof demoCredentials]
    setEmail(creds.email)
    setPassword(creds.password)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Store user role and redirect to dashboard
    localStorage.setItem("userRole", selectedRole)
    localStorage.setItem("userEmail", email)
    window.location.href = "/dashboard"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="bg-primary rounded-full p-2">
            <Heart className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">MediCare</h1>
        </div>

        {/* Login Card */}
        <Card className="border-border shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Hospital Management</CardTitle>
            <CardDescription>Sign in to access the system</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Role Selection */}
            <div className="space-y-3">
              <Label className="text-sm font-semibold">Select Role</Label>
              <div className="grid grid-cols-2 gap-2">
                {userRoles.map((role) => (
                  <button
                    key={role.value}
                    onClick={() => handleRoleSelect(role.value)}
                    className={`p-3 rounded-lg text-sm font-medium transition-all ${
                      selectedRole === role.value
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {role.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Demo Info */}
            <Alert className="bg-secondary/10 border-secondary/30">
              <AlertCircle className="h-4 w-4 text-secondary" />
              <AlertDescription className="text-sm text-secondary ml-2">
                Demo credentials pre-filled for {selectedRole} role
              </AlertDescription>
            </Alert>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-input"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-input"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign in"}
              </Button>
            </form>

            <p className="text-center text-xs text-muted-foreground">This is a demo. Use the pre-filled credentials.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
