import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-background">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader className="space-y-2 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-3xl">
                ✓
              </div>
            </div>
            <CardTitle className="text-3xl font-bold">Account Created!</CardTitle>
            <CardDescription>Your account has been successfully created</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Alert>
              <AlertDescription>
                Please check your email to confirm your account. You may need to verify your email before booking
                fields.
              </AlertDescription>
            </Alert>

            <div className="space-y-3">
              <p className="text-sm text-muted-foreground text-center">
                Once you've confirmed your email, you'll be able to book soccer fields immediately.
              </p>
              <Link href="/" className="block">
                <Button className="w-full">Return to Home</Button>
              </Link>
              <Link href="/auth/login" className="block">
                <Button variant="outline" className="w-full bg-transparent">
                  Go to Login
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
