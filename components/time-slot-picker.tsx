"use client"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

interface TimeSlotPickerProps {
  value: string
  onChange: (time: string) => void
  disabled?: boolean
}

export function TimeSlotPicker({ value, onChange, disabled }: TimeSlotPickerProps) {
  const slots = []
  for (let hour = 6; hour <= 23; hour++) {
    slots.push(`${hour.toString().padStart(2, "0")}:00`)
  }

  return (
    <div className="space-y-3">
      <Label>Select Time</Label>
      <div className="grid grid-cols-4 gap-2">
        {slots.map((slot) => (
          <Button
            key={slot}
            type="button"
            variant={value === slot ? "default" : "outline"}
            onClick={() => onChange(slot)}
            disabled={disabled}
            className="text-sm"
          >
            {slot}
          </Button>
        ))}
      </div>
    </div>
  )
}
