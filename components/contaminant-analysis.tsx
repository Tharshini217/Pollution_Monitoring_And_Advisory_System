import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle } from "lucide-react"

const contaminants = [
  {
    name: "Heavy Metals",
    items: [
      { name: "Lead (Pb)", value: 8, unit: "ppm", limit: 300, status: "Safe" },
      { name: "Cadmium (Cd)", value: 0.5, unit: "ppm", limit: 3, status: "Safe" },
      { name: "Mercury (Hg)", value: 0.2, unit: "ppm", limit: 1, status: "Safe" },
    ],
  },
  {
    name: "Pesticide Residues",
    items: [
      { name: "Organophosphates", value: 0.01, unit: "ppm", limit: 0.5, status: "Safe" },
      { name: "Organochlorines", value: 0.005, unit: "ppm", limit: 0.1, status: "Safe" },
    ],
  },
  {
    name: "Other Contaminants",
    items: [
      { name: "Petroleum Hydrocarbons", value: 15, unit: "ppm", limit: 100, status: "Safe" },
      { name: "PCBs", value: 0.02, unit: "ppm", limit: 1, status: "Safe" },
    ],
  },
]

export function ContaminantAnalysis() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Contaminant Analysis</CardTitle>
        <CardDescription>Detection of harmful substances and pollutants</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {contaminants.map((category) => (
            <div key={category.name} className="space-y-3">
              <p className="text-sm font-semibold">{category.name}</p>
              <div className="space-y-2">
                {category.items.map((item) => {
                  const percentage = (item.value / item.limit) * 100
                  return (
                    <div key={item.name} className="p-3 rounded-lg bg-secondary/30 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-chart-2" />
                          <span className="text-sm font-medium">{item.name}</span>
                        </div>
                        <Badge variant="secondary" className="text-chart-2 border-chart-2">
                          {item.status}
                        </Badge>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">
                            {item.value} {item.unit}
                          </span>
                          <span className="text-muted-foreground">
                            Limit: {item.limit} {item.unit}
                          </span>
                        </div>
                        <Progress value={percentage} className="h-1.5" />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-lg bg-chart-2/10">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-chart-2" />
            <p className="text-sm font-medium text-chart-2">All Clear - No Contamination Detected</p>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            All tested contaminants are well below safety thresholds for agricultural use
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
