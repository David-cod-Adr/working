"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { createClient } from "@/lib/supabase/client"

interface FieldFormProps {
  fieldId?: string
  onSuccess?: () => void
}

const amenitiesList = [
  { id: "lights", label: "Lights" },
  { id: "changing_rooms", label: "Changing Rooms" },
  { id: "parking", label: "Parking" },
  { id: "refreshments", label: "Refreshments" },
  { id: "restrooms", label: "Restrooms" },
  { id: "equipment_rental", label: "Equipment Rental" },
]

export function FieldForm({ fieldId, onSuccess }: FieldFormProps) {
  const supabase = createClient()
  const [name, setName] = useState("")
  const [location, setLocation] = useState("")
  const [description, setDescription] = useState("")
  const [capacity, setCapacity] = useState("22")
  const [surfaceType, setSurfaceType] = useState("artificial_turf")
  const [pricePerHour, setPricePerHour] = useState("50.00")
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const toggleAmenity = (amenityId: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenityId) ? prev.filter((a) => a !== amenityId) : [...prev, amenityId],
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const fieldData = {
        name,
        location,
        description,
        capacity: Number.parseInt(capacity),
        surface_type: surfaceType,
        price_per_hour: Number.parseFloat(pricePerHour),
        amenities: selectedAmenities,
      }

      if (fieldId) {
        const { error: updateError } = await supabase.from("fields").update(fieldData).eq("id", fieldId)

        if (updateError) throw updateError
      } else {
        const { error: insertError } = await supabase.from("fields").insert([fieldData])

        if (insertError) throw insertError
      }

      if (onSuccess) onSuccess()
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Field Name *</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          disabled={isLoading}
          placeholder="Premium Soccer Field A"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Location *</Label>
        <Input
          id="location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
          disabled={isLoading}
          placeholder="123 Sports Lane, Downtown"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={isLoading}
          placeholder="Professional-grade artificial turf field..."
          rows={4}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="capacity">Player Capacity *</Label>
          <Input
            id="capacity"
            type="number"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="pricePerHour">Price per Hour (USD) *</Label>
          <Input
            id="pricePerHour"
            type="number"
            step="0.01"
            value={pricePerHour}
            onChange={(e) => setPricePerHour(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="surfaceType">Surface Type *</Label>
        <select
          id="surfaceType"
          value={surfaceType}
          onChange={(e) => setSurfaceType(e.target.value)}
          disabled={isLoading}
          className="w-full px-3 py-2 border border-input rounded-md bg-background"
        >
          <option value="artificial_turf">Artificial Turf</option>
          <option value="natural_grass">Natural Grass</option>
        </select>
      </div>

      <div className="space-y-3">
        <Label>Amenities</Label>
        <div className="grid grid-cols-2 gap-3">
          {amenitiesList.map((amenity) => (
            <label key={amenity.id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedAmenities.includes(amenity.id)}
                onChange={() => toggleAmenity(amenity.id)}
                disabled={isLoading}
                className="w-4 h-4 rounded border-input"
              />
              <span className="text-sm">{amenity.label}</span>
            </label>
          ))}
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Button type="submit" className="w-full" disabled={isLoading} size="lg">
        {isLoading ? "Saving..." : fieldId ? "Update Field" : "Create Field"}
      </Button>
    </form>
  )
}
