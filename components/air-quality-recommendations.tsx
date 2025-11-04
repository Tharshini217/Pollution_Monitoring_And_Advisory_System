import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { CheckCircle, AlertTriangle, Info, Heart } from "lucide-react"

const recommendations = [
  {
    icon: CheckCircle,
    title: "Outdoor Activities",
    description: "Safe for all outdoor activities",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
  },
  {
    icon: Heart,
    title: "Sensitive Groups",
    description: "No special precautions needed",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
  },
  {
    icon: Info,
    title: "Windows",
    description: "Safe to open windows for ventilation",
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
  },
  {
    icon: AlertTriangle,
    title: "Monitor Trends",
    description: "Check updates if conditions change",
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
]

export function AirQualityRecommendations() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recommendations</CardTitle>
        <CardDescription>Health and safety guidance</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recommendations.map((rec) => {
            const Icon = rec.icon
            return (
              <div key={rec.title} className="flex gap-3">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${rec.bgColor}`}>
                  <Icon className={`h-5 w-5 ${rec.color}`} />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-tight">{rec.title}</p>
                  <p className="text-sm text-muted-foreground">{rec.description}</p>
                </div>
              </div>
            )
          })}

          <div className="mt-6 p-4 rounded-lg bg-muted">
            <p className="text-sm font-medium mb-2">Air Quality Tips</p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Check AQI before planning outdoor activities</li>
              <li>• Stay informed about local air quality alerts</li>
              <li>• Consider indoor air purifiers for better health</li>
              <li>• Reduce personal emissions when possible</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
