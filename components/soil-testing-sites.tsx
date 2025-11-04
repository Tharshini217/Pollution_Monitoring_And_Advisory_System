import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin } from "lucide-react"

const sites = [
  {
    id: 1,
    name: "Agricultural Zone A",
    type: "Cropland",
    score: 82,
    status: "Good",
    area: "50 hectares",
    lastTest: "1 week ago",
  },
  {
    id: 2,
    name: "Agricultural Zone B",
    type: "Cropland",
    score: 76,
    status: "Suitable",
    area: "35 hectares",
    lastTest: "3 days ago",
  },
  {
    id: 3,
    name: "Orchard District",
    type: "Fruit Trees",
    score: 88,
    status: "Excellent",
    area: "25 hectares",
    lastTest: "2 weeks ago",
  },
  {
    id: 4,
    name: "Pasture Land C",
    type: "Grazing",
    score: 72,
    status: "Fair",
    area: "60 hectares",
    lastTest: "5 days ago",
  },
]

export function SoilTestingSites() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Testing Sites</CardTitle>
        <CardDescription>Soil analysis locations across different agricultural zones</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2">
          {sites.map((site) => {
            const statusColor =
              site.status === "Excellent"
                ? "text-chart-2 border-chart-2"
                : site.status === "Good" || site.status === "Suitable"
                  ? "text-chart-5 border-chart-5"
                  : "text-chart-3 border-chart-3"

            return (
              <div key={site.id} className="p-4 rounded-lg border bg-card space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-5/10">
                      <MapPin className="h-5 w-5 text-chart-5" />
                    </div>
                    <div>
                      <p className="font-medium">{site.name}</p>
                      <p className="text-xs text-muted-foreground">{site.type}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className={statusColor}>
                    {site.status}
                  </Badge>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-xs text-muted-foreground">Score</p>
                    <p className="text-lg font-bold">{site.score}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Area</p>
                    <p className="text-sm font-bold">{site.area}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Last Test</p>
                    <p className="text-xs font-medium">{site.lastTest}</p>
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
