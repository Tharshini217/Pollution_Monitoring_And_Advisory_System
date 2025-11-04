import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin } from "lucide-react"

const stations = [
  {
    id: 1,
    name: "Downtown District",
    zone: "Zone A",
    level: 58,
    status: "Moderate",
    type: "Urban",
    alerts: 2,
  },
  {
    id: 2,
    name: "Highway Corridor",
    zone: "Zone B",
    level: 72,
    status: "Loud",
    type: "Traffic",
    alerts: 5,
  },
  {
    id: 3,
    name: "Residential Area",
    zone: "Zone C",
    level: 45,
    status: "Quiet",
    type: "Residential",
    alerts: 0,
  },
  {
    id: 4,
    name: "Industrial Park",
    zone: "Zone D",
    level: 68,
    status: "Moderate",
    type: "Industrial",
    alerts: 3,
  },
  {
    id: 5,
    name: "Airport Vicinity",
    zone: "Zone E",
    level: 75,
    status: "Loud",
    type: "Aviation",
    alerts: 8,
  },
  {
    id: 6,
    name: "Park District",
    zone: "Zone F",
    level: 38,
    status: "Quiet",
    type: "Recreation",
    alerts: 0,
  },
]

export function NoiseMonitoringStations() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Monitoring Stations</CardTitle>
        <CardDescription>Real-time noise levels across different locations</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 md:grid-cols-2">
          {stations.map((station) => {
            const statusColor =
              station.status === "Quiet"
                ? "text-chart-2 border-chart-2"
                : station.status === "Moderate"
                  ? "text-chart-3 border-chart-3"
                  : "text-chart-4 border-chart-4"

            return (
              <div key={station.id} className="p-4 rounded-lg border bg-card space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{station.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {station.zone} • {station.type}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className={statusColor}>
                    {station.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Current Level</p>
                    <p className="text-2xl font-bold">{station.level} dB</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">24h Alerts</p>
                    <p className="text-2xl font-bold">{station.alerts}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
