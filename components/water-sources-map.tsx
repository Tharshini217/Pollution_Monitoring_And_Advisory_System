import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Droplets } from "lucide-react"

const sources = [
  {
    id: 1,
    name: "Main Reservoir",
    type: "Surface Water",
    score: 87,
    status: "Potable",
    capacity: "85%",
    flow: "1200 L/min",
  },
  {
    id: 2,
    name: "North Well Station",
    type: "Groundwater",
    score: 92,
    status: "Excellent",
    capacity: "78%",
    flow: "800 L/min",
  },
  {
    id: 3,
    name: "Treatment Plant A",
    type: "Treated Water",
    score: 95,
    status: "Excellent",
    capacity: "92%",
    flow: "2500 L/min",
  },
  {
    id: 4,
    name: "East River Intake",
    type: "Surface Water",
    score: 82,
    status: "Good",
    capacity: "68%",
    flow: "950 L/min",
  },
]

export function WaterSourcesMap() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Water Sources</CardTitle>
        <CardDescription>Monitoring stations across different water sources</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2">
          {sources.map((source) => {
            const statusColor =
              source.status === "Excellent"
                ? "text-chart-2 border-chart-2"
                : source.status === "Potable" || source.status === "Good"
                  ? "text-chart-1 border-chart-1"
                  : "text-chart-3 border-chart-3"

            return (
              <div key={source.id} className="p-4 rounded-lg border bg-card space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-1/10">
                      <Droplets className="h-5 w-5 text-chart-1" />
                    </div>
                    <div>
                      <p className="font-medium">{source.name}</p>
                      <p className="text-xs text-muted-foreground">{source.type}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className={statusColor}>
                    {source.status}
                  </Badge>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-xs text-muted-foreground">Score</p>
                    <p className="text-lg font-bold">{source.score}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Capacity</p>
                    <p className="text-lg font-bold">{source.capacity}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Flow Rate</p>
                    <p className="text-lg font-bold text-xs">{source.flow}</p>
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
