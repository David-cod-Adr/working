import { createClient } from "@/lib/supabase/server"
import { AdminGuard } from "@/components/admin-guard"
import { AdminNavbar } from "@/components/admin-navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"

async function FieldsPage() {
  const supabase = await createClient()

  const { data: fields } = await supabase.from("fields").select("*")

  return (
    <div className="min-h-screen bg-background">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Fields Management</h1>
            <p className="text-muted-foreground">Manage soccer field properties</p>
          </div>
          <Link href="/admin/fields/new">
            <Button>Add New Field</Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Fields</CardTitle>
            <CardDescription>Total: {fields?.length || 0} fields</CardDescription>
          </CardHeader>
          <CardContent>
            {!fields || fields.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No fields found. Create one to get started.</p>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {fields.map((field: any) => (
                  <div key={field.id} className="border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-foreground mb-2">{field.name}</h3>
                      <p className="text-sm text-muted-foreground">{field.location}</p>
                    </div>
                    <div className="space-y-2 mb-4 text-sm">
                      <p>
                        <strong>Capacity:</strong> {field.capacity} players
                      </p>
                      <p>
                        <strong>Price:</strong> ${field.price_per_hour.toFixed(2)}/hour
                      </p>
                      <p>
                        <strong>Surface:</strong>{" "}
                        {field.surface_type === "artificial_turf" ? "Artificial Turf" : "Natural Grass"}
                      </p>
                    </div>
                    {field.amenities && field.amenities.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs font-semibold mb-2">Amenities:</p>
                        <div className="flex flex-wrap gap-1">
                          {field.amenities.map((amenity: string) => (
                            <Badge key={amenity} variant="secondary" className="text-xs">
                              {amenity.replace("_", " ")}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Link href={`/admin/fields/${field.id}`} className="flex-1">
                        <Button variant="outline" size="sm" className="w-full bg-transparent">
                          Edit
                        </Button>
                      </Link>
                      <Button variant="destructive" size="sm" className="flex-1">
                        Delete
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
      <FieldsPage />
    </AdminGuard>
  )
}
