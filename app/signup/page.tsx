"use client"

import type React from "react"

import { useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Brain } from "lucide-react"

function SignupContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const role = searchParams.get("role") || "patient"
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      // Mock signup - in production, this would call Firebase
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name, role }),
      })

      if (!response.ok) {
        throw new Error("Signup failed")
      }

      // Redirect based on role
      if (role === "patient") {
        router.push("/chat")
      } else {
        router.push("/doctor/dashboard")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 flex items-center justify-center px-4">
      <Card className="w-full max-w-md border-blue-100 p-8">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Brain className="h-8 w-8 text-blue-600" />
          <h1 className="text-2xl font-bold text-blue-900">Neurona Health</h1>
        </div>

        <h2 className="text-center text-2xl font-bold text-blue-900 mb-2">
          Sign up as {role === "patient" ? "Patient" : "Doctor"}
        </h2>
        <p className="text-center text-gray-600 mb-6">Create your account to get started</p>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <Input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          {error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</div>}

          <Button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700">
            {loading ? "Creating account..." : "Sign Up"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            Sign in
          </Link>
        </p>

        <div className="mt-6 pt-6 border-t border-blue-100">
          <p className="text-center text-xs text-gray-500">
            Want to sign up as {role === "patient" ? "Doctor" : "Patient"}?{" "}
            <Link
              href={`/signup?role=${role === "patient" ? "doctor" : "patient"}`}
              className="text-blue-600 hover:underline"
            >
              Switch role
            </Link>
          </p>
        </div>
      </Card>
    </div>
  )
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SignupContent />
    </Suspense>
  )
}
