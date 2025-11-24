"use client"

import { AdminGuard } from "@/components/admin-guard"
import { AdminNavbar } from "@/components/admin-navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChargeForm } from "@/components/charge-form"
import { useRouter } from "next/navigation"

function NewChargePage() {
  const router = useRouter()

  const handleSuccess = () => {
    router.push("/admin/charges")
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminNavbar />

      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Create Pricing Rule</h1>
          <p className="text-muted-foreground">Add a new charge or discount for fields</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Charge Details</CardTitle>
            <CardDescription>Configure the pricing rule</CardDescription>
          </CardHeader>
          <CardContent>
            <ChargeForm onSuccess={handleSuccess} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function Page() {
  return (
    <AdminGuard>
      <NewChargePage />
    </AdminGuard>
  )
}
