"use client"

import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { FieldCard } from "@/components/field-card"
import Link from "next/link"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"

export default function Home() {
  const [fields, setFields] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchFields = async () => {
      const { data, error } = await supabase.from("fields").select("*")
      if (!error && data) {
        setFields(data)
      }
      setLoading(false)
    }

    fetchFields()
  }, [supabase])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-32 px-4 sm:py-40">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full">
                <span className="text-sm font-semibold text-primary">⚽ Premium Field Booking</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-foreground text-balance leading-tight">
                Book Soccer Fields{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Instantly</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
                Reserve premium pitches in seconds. Real-time availability, transparent pricing, and world-class
                facilities.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/sign-up">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8">
                  Reserve Now
                </Button>
              </Link>
              <Link href="#fields">
                <Button
                  size="lg"
                  variant="outline"
                  className="font-semibold px-8 border-border hover:bg-muted bg-transparent"
                >
                  Explore Fields
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-card/50 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">Why Choose FieldBook?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The platform trusted by soccer enthusiasts for seamless, transparent, and premium field bookings.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "⏰",
                title: "Instant Booking",
                description: "Reserve in seconds with real-time availability",
              },
              {
                icon: "💰",
                title: "Best Prices",
                description: "Competitive rates with seasonal discounts",
              },
              {
                icon: "🏟️",
                title: "Premium Fields",
                description: "Professional-grade pitches with top amenities",
              },
              {
                icon: "📱",
                title: "Easy Management",
                description: "Control all bookings from your dashboard",
              },
              {
                icon: "✅",
                title: "Verified Quality",
                description: "Professionally maintained fields",
              },
              {
                icon: "🤝",
                title: "24/7 Support",
                description: "Dedicated customer support team",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group p-8 rounded-xl border border-border bg-background hover:border-primary/30 hover:bg-card transition-all duration-300"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available Fields Section */}
      <section id="fields" className="py-24 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">Premium Venues</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Browse our collection of world-class soccer fields and find your perfect match.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block px-6 py-3 bg-muted rounded-lg">
                <p className="text-muted-foreground font-medium">Loading premium fields...</p>
              </div>
            </div>
          ) : fields.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {fields.map((field) => (
                <FieldCard key={field.id} {...field} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No fields available at the moment.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-r from-primary/10 to-accent/10 border-y border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6">Ready to Play?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of soccer players who trust FieldBook for the perfect venue.
          </p>
          <Link href="/auth/sign-up">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-foreground mb-4">FieldBook</h4>
              <p className="text-sm text-muted-foreground">Premium soccer field booking platform.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4 text-sm">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4 text-sm">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4 text-sm">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 FieldBook. All rights reserved. Crafted with ⚽ for soccer lovers.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
