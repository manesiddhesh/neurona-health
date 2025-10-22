"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, Brain, Users, ArrowRight, CheckCircle2 } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Brain className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">Neurona Health</h1>
            </div>
            <div className="flex gap-3">
              <Link href="/login">
                <Button variant="outline" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link href="/signup?role=patient">
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/30 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-primary"></span>
              <span className="text-sm font-medium text-muted-foreground">AI-Powered Healthcare</span>
            </div>
            <h2 className="text-balance text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
              Your AI-powered mental wellness companion
            </h2>
            <p className="mt-6 text-xl text-muted-foreground">
              Get personalized mental health insights powered by advanced AI and connect with qualified professionals in
              minutes
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/signup?role=patient">
                <Button size="lg" className="w-full bg-primary hover:bg-primary/90 sm:w-auto">
                  Start Assessment
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/signup?role=doctor">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  Join as Doctor
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="border-b border-border bg-card py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-muted-foreground">Trusted by healthcare professionals</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-8 opacity-60">
            <div className="text-sm font-semibold text-foreground">Mayo Clinic</div>
            <div className="text-sm font-semibold text-foreground">Johns Hopkins</div>
            <div className="text-sm font-semibold text-foreground">Stanford Health</div>
            <div className="text-sm font-semibold text-foreground">Cleveland Clinic</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="text-3xl font-bold text-foreground sm:text-4xl">How It Works</h3>
            <p className="mt-4 text-lg text-muted-foreground">Three simple steps to better mental health</p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <Card className="border-border bg-card p-8 hover:shadow-lg transition-shadow">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Brain className="h-6 w-6 text-primary" />
              </div>
              <h4 className="text-xl font-semibold text-foreground">AI Assessment</h4>
              <p className="mt-3 text-muted-foreground">
                Answer a quick questionnaire to get personalized mental health insights powered by advanced AI
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary">
                <CheckCircle2 className="h-4 w-4" />
                Takes 5 minutes
              </div>
            </Card>
            <Card className="border-border bg-card p-8 hover:shadow-lg transition-shadow">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <h4 className="text-xl font-semibold text-foreground">Get Recommendations</h4>
              <p className="mt-3 text-muted-foreground">
                Receive tailored recommendations and actionable insights based on your assessment results
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary">
                <CheckCircle2 className="h-4 w-4" />
                Personalized plan
              </div>
            </Card>
            <Card className="border-border bg-card p-8 hover:shadow-lg transition-shadow">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h4 className="text-xl font-semibold text-foreground">Connect with Doctors</h4>
              <p className="mt-3 text-muted-foreground">
                Book appointments with qualified mental health professionals and get professional support
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary">
                <CheckCircle2 className="h-4 w-4" />
                Expert care
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-muted/30 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <h3 className="text-3xl font-bold text-foreground">Why Choose Neurona Health?</h3>
              <div className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-primary" />
                  <div>
                    <h4 className="font-semibold text-foreground">Evidence-Based AI</h4>
                    <p className="mt-1 text-muted-foreground">Built on peer-reviewed research and clinical data</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-primary" />
                  <div>
                    <h4 className="font-semibold text-foreground">Privacy First</h4>
                    <p className="mt-1 text-muted-foreground">Your data is encrypted and HIPAA compliant</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-primary" />
                  <div>
                    <h4 className="font-semibold text-foreground">24/7 Support</h4>
                    <p className="mt-1 text-muted-foreground">Access care whenever you need it, day or night</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-primary" />
                  <div>
                    <h4 className="font-semibold text-foreground">Affordable Care</h4>
                    <p className="mt-1 text-muted-foreground">Transparent pricing with no hidden fees</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-full rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 p-8">
                <div className="space-y-4">
                  <div className="h-3 w-3/4 rounded bg-primary/20"></div>
                  <div className="h-3 w-full rounded bg-primary/20"></div>
                  <div className="h-3 w-5/6 rounded bg-primary/20"></div>
                  <div className="mt-8 h-32 rounded bg-primary/10"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-primary-foreground sm:text-4xl">
            Ready to start your wellness journey?
          </h3>
          <p className="mt-4 text-lg text-primary-foreground/90">
            Join thousands of people taking control of their mental health with AI-powered insights
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/signup?role=patient">
              <Button
                size="lg"
                className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 sm:w-auto"
              >
                Get Started Free
              </Button>
            </Link>
            <Link href="#" className="inline-block">
              <Button
                size="lg"
                variant="outline"
                className="w-full border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto bg-transparent"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <Brain className="h-6 w-6 text-primary" />
                <span className="font-semibold text-foreground">Neurona Health</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">AI-powered mental wellness for everyone</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Product</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Security
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Company</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Legal</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Neurona Health. MANE SIDDHESH All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
