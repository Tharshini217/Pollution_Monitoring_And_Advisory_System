import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Droplets, TrendingUp, MapPin, Clock } from "lucide-react"

export function WaterQualityOverview() {
  const score = 87
  const status = "Potable"
  const statusColor = "text-chart-1"
  const statusBgColor = "bg-chart-1/10"

  return (
    <Card className="p-8">
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {/* Main Score Display */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${statusBgColor}`}>
              <Droplets className={`h-6 w-6 ${statusColor}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Water Quality Score</p>
              <Badge variant="secondary" className={`${statusColor} border-current`}>
                {status}
              </Badge>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold">{score}</span>
              <span className="text-lg text-muted-foreground">/100</span>
            </div>
            <Progress value={score} className="h-2" />
            <p className="text-xs text-muted-foreground">0-50: Poor | 51-75: Fair | 76-100: Good</p>
          </div>
        </div>

        {/* Location & Time */}
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium">Source Location</p>
                <p className="text-sm text-muted-foreground">Main Reservoir Station</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium">Last Tested</p>
                <p className="text-sm text-muted-foreground">1 hour ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <TrendingUp className="h-5 w-5 text-chart-1 mt-0.5" />
              <div>
                <p className="text-sm font-medium">7-Day Trend</p>
                <p className="text-sm text-chart-1">Stable (+3% improvement)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Parameters */}
        <div className="space-y-3">
          <p className="text-sm font-semibold">Key Parameters</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">pH Level</span>
              <span className="text-sm font-medium">7.2</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Turbidity</span>
              <span className="text-sm font-medium">0.8 NTU</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">TDS</span>
              <span className="text-sm font-medium">145 ppm</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Chlorine</span>
              <span className="text-sm font-medium">0.5 mg/L</span>
            </div>
          </div>
        </div>

        {/* Safety Status */}
        <div className="space-y-3">
          <p className="text-sm font-semibold">Safety Status</p>
          <div className="space-y-2">
            <div className="rounded-lg bg-chart-1/10 p-3">
              <p className="text-sm font-medium text-chart-1">Safe for consumption</p>
              <p className="text-xs text-muted-foreground mt-1">All parameters within WHO drinking water standards</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium">Contaminants Detected</p>
              <p className="text-xs text-muted-foreground">None above threshold levels</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
