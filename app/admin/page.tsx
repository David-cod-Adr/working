"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { AdminNavbar } from "@/components/admin-navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function AdminPage() {
  const router = useRouter()
  const supabase = createClient()
  const [data, setData] = useState<any>(null)
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Check if user is admin
        const {
          data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
          router.push("/auth/login")
          return
        }

        const { data: profile } = await supabase.from("profiles").select("user_type").eq("id", user.id).single()

        if (profile?.user_type !== "admin") {
          router.push("/dashboard")
          return
        }

        setIsAdmin(true)

        // Get all reservations
        const { data: allReservations } = await supabase
          .from("reservations")
          .select("*, fields(name), profiles:user_id(email, full_name)")
          .order("created_at", { ascending: false })

        // Get all fields
        const { data: fields } = await supabase.from("fields").select("*")

        // Calculate statistics
        const totalReservations = allReservations?.length || 0
        const confirmedReservations = allReservations?.filter((r) => r.status === "confirmed").length || 0
        const totalRevenue = allReservations?.reduce((sum, r) => sum + (r.total_price || 0), 0) || 0
        const pendingReservations = allReservations?.filter((r) => r.status === "pending").length || 0

        // Recent reservations
        const recentReservations = (allReservations || []).slice(0, 5)

        // Prepare chart data (reservations by field)
        const reservationsByField =
          fields?.map((field) => ({
            name: field.name,
            reservations: allReservations?.filter((r) => r.field_id === field.id).length || 0,
            revenue:
              allReservations
                ?.filter((r) => r.field_id === field.id)
                .reduce((sum, r) => sum + (r.total_price || 0), 0) || 0,
          })) || []

        setData({
          totalReservations,
          confirmedReservations,
          totalRevenue,
          pendingReservations,
          recentReservations,
          reservationsByField,
        })
      } catch (error) {
        console.error("Error fetching admin data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [supabase, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (isAdmin === false) {
    return (
      <div className="min-h-screen bg-background">
        <AdminNavbar />
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <p className="text-muted-foreground">Access denied. Admin access required.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage your soccer field booking platform</p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-2">Total Reservations</p>
              <p className="text-3xl font-bold">{data?.totalReservations || 0}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-2">Confirmed</p>
              <p className="text-3xl font-bold text-green-600">{data?.confirmedReservations || 0}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-2">Pending</p>
              <p className="text-3xl font-bold text-yellow-600">{data?.pendingReservations || 0}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-2">Total Revenue</p>
              <p className="text-3xl font-bold text-accent">${(data?.totalRevenue || 0).toFixed(2)}</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Reservations by Field</CardTitle>
            </CardHeader>
            <CardContent>
              {data?.reservationsByField && data.reservationsByField.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data.reservationsByField}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="reservations" fill="#ef4444" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-center text-muted-foreground">No data available</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Revenue by Field</CardTitle>
            </CardHeader>
            <CardContent>
              {data?.reservationsByField && data.reservationsByField.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={data.reservationsByField}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="revenue" stroke="#f97316" />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-center text-muted-foreground">No data available</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Reservations */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Reservations</CardTitle>
              <CardDescription>Latest booking activities</CardDescription>
            </div>
            <Link href="/admin/reservations">
              <Button variant="outline">View All</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data?.recentReservations && data.recentReservations.length > 0 ? (
                data.recentReservations.map((reservation: any) => (
                  <div
                    key={reservation.id}
                    className="border border-border rounded-lg p-4 hover:bg-card/50 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="space-y-1">
                        <h3 className="font-semibold text-foreground">{reservation.fields?.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          User: {reservation.profiles?.full_name || reservation.profiles?.email}
                        </p>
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
                          <Badge variant={reservation.status === "confirmed" ? "default" : "secondary"}>
                            {reservation.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-8">No reservations yet</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
