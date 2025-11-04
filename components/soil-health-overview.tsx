import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Sprout, TrendingUp, MapPin, Clock } from "lucide-react"

export function SoilHealthOverview() {
  const score = 76
  const status = "Suitable"
  const statusColor = "text-chart-5"
  const statusBgColor = "bg-chart-5/10"

  return (
    <Card className="p-8">
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {/* Main Score Display */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${statusBgColor}`}>
              <Sprout className={`h-6 w-6 ${statusColor}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Soil Health Score</p>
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
            <p className="text-xs text-muted-foreground">0-40: Poor | 41-70: Fair | 71-100: Good</p>
          </div>
        </div>

        {/* Location & Time */}
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium">Test Location</p>
                <p className="text-sm text-muted-foreground">Agricultural Zone B</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium">Last Analyzed</p>
                <p className="text-sm text-muted-foreground">3 days ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <TrendingUp className="h-5 w-5 text-chart-5 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Seasonal Trend</p>
                <p className="text-sm text-chart-5">Improving (+8% this month)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Properties */}
        <div className="space-y-3">
          <p className="text-sm font-semibold">Key Properties</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">pH Level</span>
              <span className="text-sm font-medium">6.8</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Moisture</span>
              <span className="text-sm font-medium">32%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Organic Matter</span>
              <span className="text-sm font-medium">4.2%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Texture</span>
              <span className="text-sm font-medium">Loam</span>
            </div>
          </div>
        </div>

        {/* Agricultural Status */}
        <div className="space-y-3">
          <p className="text-sm font-semibold">Agricultural Status</p>
          <div className="space-y-2">
            <div className="rounded-lg bg-chart-5/10 p-3">
              <p className="text-sm font-medium text-chart-5">Suitable for cultivation</p>
              <p className="text-xs text-muted-foreground mt-1">
                Soil conditions are favorable for most crops with proper management
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium">Recommended Crops</p>
              <p className="text-xs text-muted-foreground">Wheat, Corn, Soybeans</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
