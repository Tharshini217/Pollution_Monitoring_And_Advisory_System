import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Wind, TrendingDown, MapPin, Clock } from "lucide-react"

export function AirQualityOverview() {
  const aqi = 42
  const aqiStatus = "Good"
  const aqiColor = "text-chart-2"
  const aqiBgColor = "bg-chart-2/10"

  return (
    <Card className="p-8">
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {/* Main AQI Display */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${aqiBgColor}`}>
              <Wind className={`h-6 w-6 ${aqiColor}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Air Quality Index</p>
              <Badge variant="secondary" className={`${aqiColor} border-current`}>
                {aqiStatus}
              </Badge>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold">{aqi}</span>
              <span className="text-lg text-muted-foreground">AQI</span>
            </div>
            <Progress value={(aqi / 500) * 100} className="h-2" />
            <p className="text-xs text-muted-foreground">0-50: Good | 51-100: Moderate | 101+: Unhealthy</p>
          </div>
        </div>

        {/* Location & Time */}
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium">Location</p>
                <p className="text-sm text-muted-foreground">Downtown District, City Center</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium">Last Updated</p>
                <p className="text-sm text-muted-foreground">2 minutes ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <TrendingDown className="h-5 w-5 text-chart-2 mt-0.5" />
              <div>
                <p className="text-sm font-medium">24h Trend</p>
                <p className="text-sm text-chart-2">Improving (-5% from yesterday)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="space-y-3">
          <p className="text-sm font-semibold">Primary Pollutants</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">PM2.5</span>
              <span className="text-sm font-medium">12 µg/m³</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">PM10</span>
              <span className="text-sm font-medium">28 µg/m³</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">O₃</span>
              <span className="text-sm font-medium">45 ppb</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">NO₂</span>
              <span className="text-sm font-medium">18 ppb</span>
            </div>
          </div>
        </div>

        {/* Health Impact */}
        <div className="space-y-3">
          <p className="text-sm font-semibold">Health Impact</p>
          <div className="space-y-2">
            <div className="rounded-lg bg-chart-2/10 p-3">
              <p className="text-sm font-medium text-chart-2">Air quality is satisfactory</p>
              <p className="text-xs text-muted-foreground mt-1">
                Air pollution poses little or no risk. Enjoy outdoor activities.
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium">Sensitive Groups</p>
              <p className="text-xs text-muted-foreground">No special precautions needed</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
