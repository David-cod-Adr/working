import { createClient } from "@/lib/supabase/server"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ReservationForm } from "@/components/reservation-form"
import { redirect } from "next/navigation"

export default async function FieldDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    redirect("/auth/login")
  }

  const { data: field, error } = await supabase.from("fields").select("*").eq("id", id).single()

  if (error || !field) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-12">
          <p className="text-center text-muted-foreground">Field not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Field Details */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg h-96 flex items-center justify-center text-white">
              <div className="text-center">
                <div className="text-7xl mb-4">⚽</div>
                <p className="text-2xl font-bold">{field.name}</p>
                <p className="text-lg opacity-90 mt-2">
                  {field.surface_type === "artificial_turf" ? "Artificial Turf" : "Natural Grass"}
                </p>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Field Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Location</p>
                    <p className="text-lg font-semibold">{field.location}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Capacity</p>
                    <p className="text-lg font-semibold">{field.capacity} players</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Price per Hour</p>
                    <p className="text-lg font-semibold text-accent">${field.price_per_hour.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Surface Type</p>
                    <p className="text-lg font-semibold">{field.surface_type.replace("_", " ")}</p>
                  </div>
                </div>

                {field.description && (
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-2">Description</p>
                    <p className="text-foreground">{field.description}</p>
                  </div>
                )}

                {field.amenities && field.amenities.length > 0 && (
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-3">Amenities</p>
                    <div className="flex flex-wrap gap-2">
                      {field.amenities.map((amenity: string) => (
                        <Badge key={amenity} variant="secondary">
                          {amenity.replace("_", " ")}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Reservation Form */}
          <div>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Book This Field</CardTitle>
                <CardDescription>Select your preferred date and time</CardDescription>
              </CardHeader>
              <CardContent>
                <ReservationForm fieldId={field.id} fieldName={field.name} pricePerHour={field.price_per_hour} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
