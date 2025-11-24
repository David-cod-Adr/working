import { createClient } from "@/lib/supabase/server"
import { AdminGuard } from "@/components/admin-guard"
import { AdminNavbar } from "@/components/admin-navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

async function ReservationsPage() {
  const supabase = await createClient()

  const { data: reservations } = await supabase
    .from("reservations")
    .select("*, fields(name, location), profiles:user_id(email, full_name)")
    .order("created_at", { ascending: false })

  const handleStatusUpdate = async (reservationId: string, newStatus: string) => {
    "use server"
    const supabase = await createClient()
    await supabase.from("reservations").update({ status: newStatus }).eq("id", reservationId)
  }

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
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Reservations</h1>
          <p className="text-muted-foreground">Manage all booking reservations</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Reservations</CardTitle>
            <CardDescription>Total: {reservations?.length || 0} reservations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {!reservations || reservations.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No reservations found</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b border-border">
                      <tr>
                        <th className="text-left py-3 px-4 font-semibold">Field</th>
                        <th className="text-left py-3 px-4 font-semibold">User</th>
                        <th className="text-left py-3 px-4 font-semibold">Date & Time</th>
                        <th className="text-left py-3 px-4 font-semibold">Amount</th>
                        <th className="text-left py-3 px-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reservations.map((reservation: any) => (
                        <tr key={reservation.id} className="border-b border-border hover:bg-card/50">
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium">{reservation.fields?.name}</p>
                              <p className="text-xs text-muted-foreground">{reservation.fields?.location}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium">{reservation.profiles?.full_name}</p>
                              <p className="text-xs text-muted-foreground">{reservation.profiles?.email}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium">{reservation.reservation_date}</p>
                              <p className="text-xs text-muted-foreground">
                                {reservation.start_time} - {reservation.end_time}
                              </p>
                            </div>
                          </td>
                          <td className="py-3 px-4 font-semibold text-accent">
                            ${reservation.total_price?.toFixed(2)}
                          </td>
                          <td className="py-3 px-4">
                            <Badge variant={getStatusColor(reservation.status)}>{reservation.status}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function Page() {
  return (
    <AdminGuard>
      <ReservationsPage />
    </AdminGuard>
  )
}
