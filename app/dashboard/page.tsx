import { createClient } from "@/lib/supabase/server"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { redirect } from "next/navigation"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  // Get user reservations
  const { data: reservations } = await supabase
    .from("reservations")
    .select("*, fields(name, location, price_per_hour)")
    .eq("user_id", user.id)
    .order("reservation_date", { ascending: false })

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: "secondary",
      confirmed: "default",
      completed: "secondary",
      cancelled: "destructive",
    }
    return colors[status] || "default"
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Welcome, {profile?.full_name || user.email}!</h1>
          <p className="text-muted-foreground">Manage your soccer field bookings</p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-2">Total Reservations</p>
              <p className="text-3xl font-bold">{reservations?.length || 0}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-2">Confirmed</p>
              <p className="text-3xl font-bold text-green-600">
                {reservations?.filter((r) => r.status === "confirmed").length || 0}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-2">Pending</p>
              <p className="text-3xl font-bold text-yellow-600">
                {reservations?.filter((r) => r.status === "pending").length || 0}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-2">Total Spent</p>
              <p className="text-3xl font-bold text-accent">
                ${(reservations?.reduce((sum, r) => sum + (r.total_price || 0), 0) || 0).toFixed(2)}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Reservations Section */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Your Reservations</CardTitle>
              <CardDescription>View and manage all your bookings</CardDescription>
            </div>
            <Link href="/">
              <Button>Book Another Field</Button>
            </Link>
          </CardHeader>
          <CardContent>
            {!reservations || reservations.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No reservations yet</p>
                <Link href="/">
                  <Button>Browse Fields</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {reservations.map((reservation: any) => (
                  <div
                    key={reservation.id}
                    className="border border-border rounded-lg p-4 hover:bg-card/50 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="space-y-3 flex-1">
                        <div className="bg-primary/5 border border-primary/20 rounded p-3 mb-3">
                          <h4 className="font-semibold text-foreground text-sm">Customer Information</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs mt-2">
                            <div>
                              <p className="text-muted-foreground">Name</p>
                              <p className="font-medium">{reservation.customer_full_name || "Not provided"}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Email</p>
                              <p className="font-medium">{reservation.customer_email || "Not provided"}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Phone</p>
                              <p className="font-medium">{reservation.customer_phone || "Not provided"}</p>
                            </div>
                          </div>
                        </div>

                        <h3 className="font-semibold text-foreground text-lg">{reservation.fields?.name}</h3>
                        <p className="text-sm text-muted-foreground">{reservation.fields?.location}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm">
                          <span>📅 {reservation.reservation_date}</span>
                          <span>
                            🕐 {reservation.start_time} - {reservation.end_time}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <div className="text-right">
                          <p className="text-lg font-bold text-accent">${reservation.total_price?.toFixed(2)}</p>
                          <Badge variant={getStatusColor(reservation.status)}>{reservation.status}</Badge>
                        </div>
                      </div>
                    </div>
                    {reservation.notes && (
                      <p className="text-sm text-muted-foreground mt-3 pt-3 border-t border-border">
                        <strong>Notes:</strong> {reservation.notes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
