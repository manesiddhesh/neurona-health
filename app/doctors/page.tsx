"use client"

import type React from "react"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Brain, Star, LogOut, Search, Filter, MapPin, Clock, DollarSign, Loader2 } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Doctor {
  id: number
  name: string
  specialty: string
  experience: number
  fee: number
  rating: number
  reviews: number
  available: boolean
  location: string
  bio: string
  languages: string[]
  nextAvailable: string
}

const MOCK_DOCTORS: Doctor[] = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialty: "Clinical Psychologist",
    experience: 8,
    fee: 80,
    rating: 4.8,
    reviews: 124,
    available: true,
    location: "New York, NY",
    bio: "Specializes in anxiety and depression treatment with evidence-based therapies.",
    languages: ["English", "Spanish"],
    nextAvailable: "Today",
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    specialty: "Psychiatrist",
    experience: 12,
    fee: 120,
    rating: 4.9,
    reviews: 156,
    available: true,
    location: "San Francisco, CA",
    bio: "Expert in medication management and complex mental health conditions.",
    languages: ["English", "Mandarin"],
    nextAvailable: "Tomorrow",
  },
  {
    id: 3,
    name: "Dr. Emily Rodriguez",
    specialty: "Therapist",
    experience: 6,
    fee: 70,
    rating: 4.7,
    reviews: 98,
    available: true,
    location: "Los Angeles, CA",
    bio: "Focuses on cognitive behavioral therapy and trauma-informed care.",
    languages: ["English", "Spanish"],
    nextAvailable: "Today",
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    specialty: "Counselor",
    experience: 10,
    fee: 75,
    rating: 4.6,
    reviews: 112,
    available: false,
    location: "Chicago, IL",
    bio: "Specializes in life coaching and stress management.",
    languages: ["English"],
    nextAvailable: "Next Week",
  },
  {
    id: 5,
    name: "Dr. Lisa Anderson",
    specialty: "Clinical Psychologist",
    experience: 9,
    fee: 85,
    rating: 4.8,
    reviews: 145,
    available: true,
    location: "Boston, MA",
    bio: "Expert in family therapy and relationship counseling.",
    languages: ["English", "French"],
    nextAvailable: "Today",
  },
  {
    id: 6,
    name: "Dr. David Kumar",
    specialty: "Psychiatrist",
    experience: 15,
    fee: 130,
    rating: 4.9,
    reviews: 189,
    available: true,
    location: "Seattle, WA",
    bio: "Specializes in bipolar disorder and mood disorders.",
    languages: ["English", "Hindi"],
    nextAvailable: "In 2 days",
  },
]

const SPECIALTIES = ["All Specialties", "Clinical Psychologist", "Psychiatrist", "Therapist", "Counselor"]

export default function DoctorsPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties")
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null)
  const [bookingDate, setBookingDate] = useState("")
  const [bookingTime, setBookingTime] = useState("")
  const [isBooking, setIsBooking] = useState(false)

  const filteredDoctors = useMemo(() => {
    return MOCK_DOCTORS.filter((doctor) => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doctor.location.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesSpecialty = selectedSpecialty === "All Specialties" || doctor.specialty === selectedSpecialty

      return matchesSearch && matchesSpecialty
    })
  }, [searchQuery, selectedSpecialty])

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!bookingDate || !bookingTime || !selectedDoctor) return

    setIsBooking(true)
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorId: selectedDoctor.id,
          doctorName: selectedDoctor.name,
          date: bookingDate,
          time: bookingTime,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        // Store booking confirmation
        sessionStorage.setItem("lastBooking", JSON.stringify(data.booking))
        alert("Booking confirmed! You will receive a confirmation email shortly.")
        setSelectedDoctor(null)
        setBookingDate("")
        setBookingTime("")
      } else {
        alert("Booking failed. Please try again.")
      }
    } catch (error) {
      console.error("Booking error:", error)
      alert("Booking failed. Please try again.")
    } finally {
      setIsBooking(false)
    }
  }

  const handleLogout = () => {
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Brain className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">Neurona Health</h1>
            </Link>
            <Button variant="outline" size="sm" onClick={handleLogout} className="border-border bg-transparent">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Page Title */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Find Your Mental Health Professional</h2>
          <p className="text-muted-foreground">
            Connect with qualified therapists, psychologists, and psychiatrists available for online consultations
          </p>
        </div>

        {/* Filters */}
        <Card className="border-border bg-card p-6 mb-8">
          <div className="grid gap-4 md:grid-cols-3">
            {/* Search */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-foreground mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search by name, specialty, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-background border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>

            {/* Specialty Filter */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Specialty</label>
              <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                <SelectTrigger className="bg-background border-border text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SPECIALTIES.map((specialty) => (
                    <SelectItem key={specialty} value={specialty}>
                      {specialty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            Showing {filteredDoctors.length} of {MOCK_DOCTORS.length} professionals
          </p>
        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredDoctors.map((doctor) => (
              <Card
                key={doctor.id}
                className={`border-border bg-card p-6 hover:shadow-lg transition-shadow ${
                  !doctor.available ? "opacity-60" : ""
                }`}
              >
                {/* Header */}
                <div className="mb-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{doctor.name}</h3>
                      <p className="text-sm text-primary font-medium">{doctor.specialty}</p>
                    </div>
                    {!doctor.available && (
                      <span className="inline-block px-2 py-1 bg-muted text-muted-foreground text-xs font-medium rounded">
                        Unavailable
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{doctor.bio}</p>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{doctor.experience} years experience</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{doctor.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <DollarSign className="h-4 w-4" />
                    <span>${doctor.fee}/session</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-primary text-primary" />
                    <span className="font-medium text-foreground">{doctor.rating}</span>
                    <span className="text-muted-foreground">({doctor.reviews} reviews)</span>
                  </div>
                </div>

                {/* Languages */}
                <div className="mb-4">
                  <p className="text-xs text-muted-foreground mb-2">Languages</p>
                  <div className="flex flex-wrap gap-1">
                    {doctor.languages.map((lang) => (
                      <span key={lang} className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div className="mb-4 p-3 bg-primary/5 rounded-lg">
                  <p className="text-xs text-muted-foreground">Next Available</p>
                  <p className="text-sm font-medium text-foreground">{doctor.nextAvailable}</p>
                </div>

                {/* Book Button */}
                <Button
                  onClick={() => setSelectedDoctor(doctor)}
                  disabled={!doctor.available}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  {doctor.available ? "Book Appointment" : "Not Available"}
                </Button>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-border bg-card p-12 text-center">
            <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No professionals found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your search or filters</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                setSelectedSpecialty("All Specialties")
              }}
              className="border-border bg-transparent"
            >
              Clear Filters
            </Button>
          </Card>
        )}
      </main>

      {/* Booking Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md border-border bg-card p-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">Book with {selectedDoctor.name}</h3>
            <p className="text-sm text-muted-foreground mb-6">{selectedDoctor.specialty}</p>

            <form onSubmit={handleBooking} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Select Date</label>
                <Input
                  type="date"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="bg-background border-border text-foreground"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Select Time</label>
                <Select value={bookingTime} onValueChange={setBookingTime}>
                  <SelectTrigger className="bg-background border-border text-foreground">
                    <SelectValue placeholder="Choose a time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="09:00">9:00 AM</SelectItem>
                    <SelectItem value="10:00">10:00 AM</SelectItem>
                    <SelectItem value="11:00">11:00 AM</SelectItem>
                    <SelectItem value="14:00">2:00 PM</SelectItem>
                    <SelectItem value="15:00">3:00 PM</SelectItem>
                    <SelectItem value="16:00">4:00 PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-primary/5 rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-1">Session Fee</p>
                <p className="text-2xl font-bold text-primary">${selectedDoctor.fee}</p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSelectedDoctor(null)}
                  className="flex-1 border-border bg-transparent"
                  disabled={isBooking}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={isBooking || !bookingDate || !bookingTime}
                >
                  {isBooking ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Booking...
                    </>
                  ) : (
                    "Confirm Booking"
                  )}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  )
}
