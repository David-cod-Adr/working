import { createClient } from "@/lib/supabase/server"
import { AdminGuard } from "@/components/admin-guard"
import { AdminNavbar } from "@/components/admin-navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"

async function ChargesPage() {
  const supabase = await createClient()

  const { data: charges } = await supabase
    .from("charges")
    .select("*, fields(name)")
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-background">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Pricing & Charges</h1>
            <p className="text-muted-foreground">Manage field pricing and discounts</p>
          </div>
          <Link href="/admin/charges/new">
            <Button>Add Charge</Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Charges</CardTitle>
            <CardDescription>Total: {charges?.length || 0} pricing rules</CardDescription>
          </CardHeader>
          <CardContent>
            {!charges || charges.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No charges configured.</p>
            ) : (
              <div className="space-y-4">
                {charges.map((charge: any) => (
                  <div
                    key={charge.id}
                    className="border border-border rounded-lg p-4 hover:bg-card/50 transition-colors flex justify-between items-center"
                  >
                    <div>
                      <h3 className="font-semibold text-foreground">{charge.fields?.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{charge.description}</p>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline">{charge.charge_type.replace("_", " ")}</Badge>
                        {charge.active ? <Badge>Active</Badge> : <Badge variant="destructive">Inactive</Badge>}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-accent">${charge.amount.toFixed(2)}</p>
                      <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                        Edit
                      </Button>
                    </div>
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

export default function Page() {
  return (
    <AdminGuard>
      <ChargesPage />
    </AdminGuard>
  )
}
