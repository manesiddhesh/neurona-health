import { type NextRequest, NextResponse } from "next/server"

interface BookingRequest {
  doctorId: number
  doctorName: string
  date: string
  time: string
}

export async function POST(request: NextRequest) {
  try {
    const { doctorId, doctorName, date, time } = (await request.json()) as BookingRequest

    // Validate input
    if (!doctorId || !date || !time) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const booking = {
      id: Math.random().toString(36).substr(2, 9),
      doctorId,
      doctorName,
      date,
      time,
      status: "confirmed",
      meetingLink: `https://meet.neurona-health.com/${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      reminderSent: false,
    }

    // In a real app, you would:
    // 1. Save to database
    // 2. Send confirmation email
    // 3. Create calendar event
    // 4. Generate meeting link

    return NextResponse.json({ booking, success: true })
  } catch (error) {
    console.error("Booking error:", error)
    return NextResponse.json({ error: "Booking failed" }, { status: 500 })
  }
}
