import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Mock validation
    if (!email || !password) {
      return NextResponse.json({ error: "Missing email or password" }, { status: 400 })
    }

    // Mock user lookup - in production, this would query Firebase
    const user = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      role: email.includes("doctor") ? "doctor" : "patient",
    }

    const response = NextResponse.json({ user, success: true })
    response.cookies.set("auth_token", JSON.stringify(user), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
    })

    return response
  } catch (error) {
    return NextResponse.json({ error: "Login failed" }, { status: 500 })
  }
}
