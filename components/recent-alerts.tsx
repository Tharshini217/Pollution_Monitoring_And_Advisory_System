import { Card } from "@/components/ui/card"
import { AlertTriangle, CheckCircle, Info } from "lucide-react"

const alerts = [
  {
    id: 1,
    type: "warning",
    title: "Elevated Noise Levels Detected",
    description: "Noise pollution exceeded 65dB threshold in Zone A",
    time: "15 minutes ago",
    location: "Downtown District",
  },
  {
    id: 2,
    type: "success",
    title: "Air Quality Improved",
    description: "AQI dropped to healthy levels after rain",
    time: "2 hours ago",
    location: "City Center",
  },
  {
    id: 3,
    type: "info",
    title: "Water Quality Test Completed",
    description: "All parameters within acceptable range",
    time: "5 hours ago",
    location: "Reservoir Station",
  },
  {
    id: 4,
    type: "success",
    title: "Soil Analysis Complete",
    description: "Suitable for agricultural use",
    time: "1 day ago",
    location: "Agricultural Zone B",
  },
]

export function RecentAlerts() {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Recent Alerts</h2>
          <button className="text-sm text-primary hover:underline">View all</button>
        </div>

        <div className="space-y-4">
          {alerts.map((alert) => {
            const Icon = alert.type === "warning" ? AlertTriangle : alert.type === "success" ? CheckCircle : Info
            const iconColor =
              alert.type === "warning" ? "text-chart-4" : alert.type === "success" ? "text-chart-2" : "text-chart-1"
            const bgColor =
              alert.type === "warning" ? "bg-chart-4/10" : alert.type === "success" ? "bg-chart-2/10" : "bg-chart-1/10"

            return (
              <div
                key={alert.id}
                className="flex gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${bgColor}`}>
                  <Icon className={`h-5 w-5 ${iconColor}`} />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium leading-tight">{alert.title}</p>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{alert.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{alert.description}</p>
                  <p className="text-xs text-muted-foreground">{alert.location}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Card>
  )
}
