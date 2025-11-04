import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Droplets, Thermometer, Activity, Zap, Beaker, FlaskConical } from "lucide-react"

const parameters = [
  {
    name: "pH Level",
    value: 7.2,
    unit: "",
    range: "6.5-8.5",
    status: "Optimal",
    icon: Activity,
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
    percentage: 70,
  },
  {
    name: "Turbidity",
    value: 0.8,
    unit: "NTU",
    range: "< 5",
    status: "Excellent",
    icon: Droplets,
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
    percentage: 16,
  },
  {
    name: "TDS",
    value: 145,
    unit: "ppm",
    range: "< 500",
    status: "Good",
    icon: Beaker,
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
    percentage: 29,
  },
  {
    name: "Temperature",
    value: 18,
    unit: "°C",
    range: "15-25",
    status: "Normal",
    icon: Thermometer,
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
    percentage: 60,
  },
  {
    name: "Dissolved Oxygen",
    value: 8.2,
    unit: "mg/L",
    range: "> 6",
    status: "Excellent",
    icon: Zap,
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
    percentage: 82,
  },
  {
    name: "Chlorine",
    value: 0.5,
    unit: "mg/L",
    range: "0.2-1.0",
    status: "Optimal",
    icon: FlaskConical,
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
    percentage: 50,
  },
]

export function WaterParametersGrid() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Water Quality Parameters</CardTitle>
        <CardDescription>Comprehensive analysis of physical and chemical properties</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {parameters.map((param) => {
            const Icon = param.icon
            return (
              <div key={param.name} className="space-y-3 p-4 rounded-lg bg-secondary/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${param.bgColor}`}>
                      <Icon className={`h-5 w-5 ${param.color}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{param.name}</p>
                      <p className="text-xs text-muted-foreground">Range: {param.range}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className={`${param.color} border-current`}>
                    {param.status}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold">{param.value}</span>
                    <span className="text-sm text-muted-foreground">{param.unit}</span>
                  </div>
                  <Progress value={param.percentage} className="h-2" />
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
