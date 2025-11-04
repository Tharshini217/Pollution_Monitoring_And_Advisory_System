import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { AlertTriangle, Info } from "lucide-react"

const impacts = [
  {
    icon: Info,
    title: "Sleep Disturbance",
    risk: "Low",
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
  },
  {
    icon: AlertTriangle,
    title: "Hearing Damage",
    risk: "Very Low",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
  },
  {
    icon: Info,
    title: "Stress Levels",
    risk: "Moderate",
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
]

export function NoiseHealthImpact() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Health Impact</CardTitle>
        <CardDescription>Potential health effects</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {impacts.map((impact) => {
            const Icon = impact.icon
            return (
              <div key={impact.title} className={`p-3 rounded-lg ${impact.bgColor}`}>
                <div className="flex items-center gap-2 mb-1">
                  <Icon className={`h-4 w-4 ${impact.color}`} />
                  <p className="text-sm font-medium">{impact.title}</p>
                </div>
                <p className={`text-xs ${impact.color}`}>Risk: {impact.risk}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-4 p-3 rounded-lg bg-muted">
          <p className="text-sm font-medium mb-2">Recommendations</p>
          <ul className="space-y-1 text-xs text-muted-foreground">
            <li>• Use ear protection in high-noise areas</li>
            <li>• Limit exposure during peak hours</li>
            <li>• Consider soundproofing measures</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
