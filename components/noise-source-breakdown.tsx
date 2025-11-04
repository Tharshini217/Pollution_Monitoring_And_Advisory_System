import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Car, Construction, Music, Plane } from "lucide-react"

const sources = [
  {
    name: "Traffic",
    icon: Car,
    contribution: 45,
    level: 62,
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    name: "Construction",
    icon: Construction,
    contribution: 30,
    level: 75,
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
  {
    name: "Commercial",
    icon: Music,
    contribution: 15,
    level: 55,
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
  },
  {
    name: "Aircraft",
    icon: Plane,
    contribution: 10,
    level: 68,
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
  },
]

export function NoiseSourceBreakdown() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Noise Sources</CardTitle>
        <CardDescription>Contributing factors analysis</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sources.map((source) => {
            const Icon = source.icon
            return (
              <div key={source.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${source.bgColor}`}>
                      <Icon className={`h-4 w-4 ${source.color}`} />
                    </div>
                    <span className="text-sm font-medium">{source.name}</span>
                  </div>
                  <span className="text-sm font-bold">{source.contribution}%</span>
                </div>
                <Progress value={source.contribution} className="h-2" />
                <p className="text-xs text-muted-foreground">Peak: {source.level} dB</p>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
