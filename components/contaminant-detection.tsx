import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertTriangle } from "lucide-react"

const contaminants = [
  {
    name: "Lead",
    detected: false,
    value: "< 0.01",
    unit: "mg/L",
    limit: "0.015",
    status: "Safe",
  },
  {
    name: "Arsenic",
    detected: false,
    value: "< 0.005",
    unit: "mg/L",
    limit: "0.010",
    status: "Safe",
  },
  {
    name: "Mercury",
    detected: false,
    value: "< 0.001",
    unit: "mg/L",
    limit: "0.002",
    status: "Safe",
  },
  {
    name: "Nitrates",
    detected: true,
    value: "2.5",
    unit: "mg/L",
    limit: "10",
    status: "Safe",
  },
  {
    name: "Fluoride",
    detected: true,
    value: "0.7",
    unit: "mg/L",
    limit: "4.0",
    status: "Safe",
  },
  {
    name: "E. coli",
    detected: false,
    value: "0",
    unit: "CFU/100mL",
    limit: "0",
    status: "Safe",
  },
]

export function ContaminantDetection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Contaminant Detection</CardTitle>
        <CardDescription>Analysis of harmful substances and bacteria</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {contaminants.map((contaminant) => (
            <div key={contaminant.name} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
              <div className="flex items-center gap-3">
                {contaminant.detected && Number.parseFloat(contaminant.value) > 0 ? (
                  <AlertTriangle className="h-5 w-5 text-chart-3" />
                ) : (
                  <CheckCircle className="h-5 w-5 text-chart-2" />
                )}
                <div>
                  <p className="text-sm font-medium">{contaminant.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Limit: {contaminant.limit} {contaminant.unit}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">
                  {contaminant.value} {contaminant.unit}
                </p>
                <Badge variant="secondary" className="text-chart-2 border-chart-2">
                  {contaminant.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 rounded-lg bg-chart-2/10">
          <p className="text-sm font-medium text-chart-2">All Clear</p>
          <p className="text-xs text-muted-foreground mt-1">No harmful contaminants detected above safety thresholds</p>
        </div>
      </CardContent>
    </Card>
  )
}
