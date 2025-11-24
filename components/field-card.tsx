import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface FieldCardProps {
  id: string
  name: string
  location: string
  price_per_hour: number
  capacity: number
  surface_type: string
  amenities?: string[]
}

export function FieldCard({
  id,
  name,
  location,
  price_per_hour,
  capacity,
  surface_type,
  amenities = [],
}: FieldCardProps) {
  return (
    <Link href={`/field/${id}`}>
      <Card className="hover:shadow-2xl transition-all duration-300 hover:border-primary/30 overflow-hidden group cursor-pointer">
        <div className="w-full h-56 bg-gradient-to-br from-primary/20 via-accent/10 to-primary/30 flex items-center justify-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          <div className="text-center relative z-10">
            <div className="text-6xl mb-2 group-hover:scale-110 transition-transform duration-300">⚽</div>
            <p className="text-sm font-semibold text-foreground/70">
              {surface_type === "artificial_turf" ? "Artificial Turf" : "Natural Grass"}
            </p>
          </div>
        </div>
        <CardHeader>
          <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">{name}</CardTitle>
          <CardDescription className="flex items-center gap-1 text-muted-foreground">📍 {location}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground uppercase">Capacity</p>
              <p className="text-lg font-bold text-foreground">{capacity} players</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground uppercase">Price/Hour</p>
              <p className="text-lg font-bold text-primary">${price_per_hour.toFixed(2)}</p>
            </div>
          </div>
          {amenities.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-border">
              <p className="text-xs font-medium text-muted-foreground uppercase">Amenities</p>
              <div className="flex flex-wrap gap-1.5">
                {amenities.slice(0, 3).map((amenity) => (
                  <Badge key={amenity} variant="secondary" className="text-xs">
                    {amenity.replace("_", " ")}
                  </Badge>
                ))}
                {amenities.length > 3 && (
                  <Badge variant="secondary" className="text-xs">
                    +{amenities.length - 3}
                  </Badge>
                )}
              </div>
            </div>
          )}
          <Button className="w-full mt-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
            View & Book
          </Button>
        </CardContent>
      </Card>
    </Link>
  )
}
