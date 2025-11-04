import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin } from "lucide-react"

const locations = [
  { id: 1, name: "Downtown District", aqi: 42, status: "Good", lat: "40.7128", lng: "-74.0060" },
  { id: 2, name: "Industrial Zone", aqi: 68, status: "Moderate", lat: "40.7580", lng: "-73.9855" },
  { id: 3, name: "Residential Area", aqi: 35, status: "Good", lat: "40.7489", lng: "-73.9680" },
  { id: 4, name: "Park District", aqi: 28, status: "Good", lat: "40.7829", lng: "-73.9654" },
  { id: 5, name: "Highway Corridor", aqi: 72, status: "Moderate", lat: "40.7614", lng: "-73.9776" },
]

export function AirQualityMap() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Monitoring Stations</CardTitle>
        <CardDescription>Air quality readings across different locations</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Map Placeholder */}
          <div className="relative h-[300px] w-full rounded-lg bg-muted overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center space-y-2">
                <MapPin className="h-12 w-12 text-muted-foreground mx-auto" />
                <p className="text-sm text-muted-foreground">Interactive map visualization</p>
                <p className="text-xs text-muted-foreground">Showing {locations.length} monitoring stations</p>
              </div>
            </div>
          </div>

          {/* Location List */}
          <div className="space-y-2">
            <p className="text-sm font-semibold">Active Monitoring Stations</p>
            <div className="space-y-2">
              {locations.map((location) => {
                const statusColor =
                  location.status === "Good"
                    ? "text-chart-2 border-chart-2"
                    : location.status === "Moderate"
                      ? "text-chart-3 border-chart-3"
                      : "text-chart-4 border-chart-4"

                return (
                  <div
                    key={location.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">{location.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {location.lat}, {location.lng}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-sm font-bold">{location.aqi}</p>
                        <p className="text-xs text-muted-foreground">AQI</p>
                      </div>
                      <Badge variant="outline" className={statusColor}>
                        {location.status}
                      </Badge>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
