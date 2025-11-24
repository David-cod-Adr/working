"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { createClient } from "@/lib/supabase/client"

interface ChargeFormProps {
  chargeId?: string
  onSuccess?: () => void
}

export function ChargeForm({ chargeId, onSuccess }: ChargeFormProps) {
  const supabase = createClient()
  const [fieldId, setFieldId] = useState("")
  const [fields, setFields] = useState<any[]>([])
  const [chargeType, setChargeType] = useState("hourly")
  const [amount, setAmount] = useState("0.00")
  const [description, setDescription] = useState("")
  const [active, setActive] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Fetch fields on component mount
  useState(() => {
    const fetchFields = async () => {
      const { data } = await supabase.from("fields").select("id, name")
      if (data) setFields(data)
    }
    fetchFields()
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      if (!fieldId) {
        throw new Error("Please select a field")
      }

      const chargeData = {
        field_id: fieldId,
        charge_type: chargeType,
        amount: Number.parseFloat(amount),
        description,
        active,
      }

      if (chargeId) {
        const { error: updateError } = await supabase.from("charges").update(chargeData).eq("id", chargeId)

        if (updateError) throw updateError
      } else {
        const { error: insertError } = await supabase.from("charges").insert([chargeData])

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
        <Label htmlFor="field">Select Field *</Label>
        <select
          id="field"
          value={fieldId}
          onChange={(e) => setFieldId(e.target.value)}
          required
          disabled={isLoading}
          className="w-full px-3 py-2 border border-input rounded-md bg-background"
        >
          <option value="">Choose a field...</option>
          {fields.map((field) => (
            <option key={field.id} value={field.id}>
              {field.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="chargeType">Charge Type *</Label>
        <select
          id="chargeType"
          value={chargeType}
          onChange={(e) => setChargeType(e.target.value)}
          disabled={isLoading}
          className="w-full px-3 py-2 border border-input rounded-md bg-background"
        >
          <option value="hourly">Hourly Rate</option>
          <option value="peak_hours">Peak Hours Surcharge</option>
          <option value="discount">Discount</option>
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount">Amount (USD) *</Label>
        <Input
          id="amount"
          type="number"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          disabled={isLoading}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={isLoading}
          placeholder="Describe this charge..."
          rows={3}
        />
      </div>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={active}
          onChange={(e) => setActive(e.target.checked)}
          disabled={isLoading}
          className="w-4 h-4 rounded border-input"
        />
        <span className="text-sm">Active</span>
      </label>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Button type="submit" className="w-full" disabled={isLoading} size="lg">
        {isLoading ? "Saving..." : chargeId ? "Update Charge" : "Create Charge"}
      </Button>
    </form>
  )
}
