"use client"

import type React from "react"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { TimeSlotPicker } from "./time-slot-picker"
import { useRouter } from "next/navigation"

interface ReservationFormProps {
  fieldId: string
  fieldName: string
  pricePerHour: number
  onSuccess?: () => void
}

export function ReservationForm({ fieldId, fieldName, pricePerHour, onSuccess }: ReservationFormProps) {
  const router = useRouter()
  const supabase = createClient()
  const [date, setDate] = useState("")
  const [startTime, setStartTime] = useState("09:00")
  const [endTime, setEndTime] = useState("10:00")
  const [notes, setNotes] = useState("")
  const [customerFullName, setCustomerFullName] = useState("")
  const [customerEmail, setCustomerEmail] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const calculatePrice = () => {
    if (!startTime || !endTime) return 0
    const start = Number.parseInt(startTime.split(":")[0])
    const end = Number.parseInt(endTime.split(":")[0])
    const hours = Math.max(0, end - start)
    return hours * pricePerHour
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      if (!date) {
        throw new Error("Please select a date")
      }
      if (!customerFullName.trim()) {
        throw new Error("Please enter your full name")
      }
      if (!customerEmail.trim()) {
        throw new Error("Please enter your email")
      }
      if (!customerPhone.trim()) {
        throw new Error("Please enter your phone number")
      }

      const start = Number.parseInt(startTime.split(":")[0])
      const end = Number.parseInt(endTime.split(":")[0])

      if (end <= start) {
        throw new Error("End time must be after start time")
      }

      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) {
        throw new Error("You must be logged in to make a reservation")
      }

      const { error: insertError } = await supabase.from("reservations").insert({
        field_id: fieldId,
        user_id: user.id,
        reservation_date: date,
        start_time: startTime,
        end_time: endTime,
        total_price: calculatePrice(),
        notes: notes || null,
        status: "pending",
        customer_full_name: customerFullName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
      })

      if (insertError) throw insertError

      setDate("")
      setStartTime("09:00")
      setEndTime("10:00")
      setNotes("")
      setCustomerFullName("")
      setCustomerEmail("")
      setCustomerPhone("")

      if (onSuccess) {
        onSuccess()
      } else {
        alert("Reservation created successfully!")
        router.refresh()
      }
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "Failed to create reservation")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
          <strong>Field:</strong> {fieldName}
        </p>
        <p className="text-sm text-blue-800 dark:text-blue-200">
          <strong>Price:</strong> ${pricePerHour.toFixed(2)}/hour
        </p>
      </div>

      <div className="border-t pt-6">
        <h3 className="font-semibold text-foreground mb-4">Your Information</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name *</Label>
            <Input
              id="fullName"
              type="text"
              placeholder="John Doe"
              value={customerFullName}
              onChange={(e) => setCustomerFullName(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+1 (555) 123-4567"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="date">Reservation Date</Label>
        <Input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          disabled={isLoading}
          min={new Date().toISOString().split("T")[0]}
        />
      </div>

      <TimeSlotPicker value={startTime} onChange={setStartTime} disabled={isLoading} />
      <TimeSlotPicker value={endTime} onChange={setEndTime} disabled={isLoading} />

      <div className="bg-accent/10 border border-accent rounded-lg p-4">
        <p className="text-sm font-medium">Total Price</p>
        <p className="text-3xl font-bold text-accent">${calculatePrice().toFixed(2)}</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Additional Notes (Optional)</Label>
        <Textarea
          id="notes"
          placeholder="Add any special requests or notes..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          disabled={isLoading}
          rows={4}
        />
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Button type="submit" className="w-full" disabled={isLoading} size="lg">
        {isLoading ? "Booking..." : "Confirm Reservation"}
      </Button>
    </form>
  )
}
