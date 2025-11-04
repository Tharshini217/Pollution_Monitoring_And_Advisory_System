import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Volume2, TrendingUp, MapPin, Clock } from "lucide-react"

export function NoiseOverview() {
  const noiseLevel = 58
  const status = "Moderate"
  const statusColor = "text-chart-3"
  const statusBgColor = "bg-chart-3/10"

  return (
    <Card className="p-8">
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {/* Main Noise Level Display */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${statusBgColor}`}>
              <Volume2 className={`h-6 w-6 ${statusColor}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Current Noise Level</p>
              <Badge variant="secondary" className={`${statusColor} border-current`}>
                {status}
              </Badge>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold">{noiseLevel}</span>
              <span className="text-lg text-muted-foreground">dB</span>
            </div>
            <Progress value={(noiseLevel / 120) * 100} className="h-2" />
            <p className="text-xs text-muted-foreground">0-50: Quiet | 51-70: Moderate | 71+: Loud</p>
          </div>
        </div>

        {/* Location & Time */}
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium">Monitoring Location</p>
                <p className="text-sm text-muted-foreground">Downtown District, Zone A</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm font-medium">Last Updated</p>
                <p className="text-sm text-muted-foreground">Real-time (30 sec ago)</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <TrendingUp className="h-5 w-5 text-chart-3 mt-0.5" />
              <div>
                <p className="text-sm font-medium">24h Trend</p>
                <p className="text-sm text-chart-3">Increasing (+8% from average)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Noise Metrics */}
        <div className="space-y-3">
          <p className="text-sm font-semibold">Noise Metrics</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Peak Level</span>
              <span className="text-sm font-medium">72 dB</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Average (1h)</span>
              <span className="text-sm font-medium">55 dB</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Minimum</span>
              <span className="text-sm font-medium">42 dB</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Threshold</span>
              <span className="text-sm font-medium">65 dB</span>
            </div>
          </div>
        </div>

        {/* Health Impact */}
        <div className="space-y-3">
          <p className="text-sm font-semibold">Health Impact</p>
          <div className="space-y-2">
            <div className="rounded-lg bg-chart-3/10 p-3">
              <p className="text-sm font-medium text-chart-3">Moderate noise levels</p>
              <p className="text-xs text-muted-foreground mt-1">
                May cause minor disturbance. Consider noise reduction measures during peak hours.
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium">Exposure Time</p>
              <p className="text-xs text-muted-foreground">Safe for extended periods</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
