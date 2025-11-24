"use client"

import { AdminGuard } from "@/components/admin-guard"
import { AdminNavbar } from "@/components/admin-navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FieldForm } from "@/components/field-form"
import { useRouter } from "next/navigation"

function NewFieldPage() {
  const router = useRouter()

  const handleSuccess = () => {
    router.push("/admin/fields")
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNavbar />

      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Create New Field</h1>
          <p className="text-muted-foreground">Add a new soccer field to your platform</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Field Details</CardTitle>
            <CardDescription>Fill in the information about your new field</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldForm onSuccess={handleSuccess} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function Page() {
  return (
    <AdminGuard>
      <NewFieldPage />
    </AdminGuard>
  )
}
