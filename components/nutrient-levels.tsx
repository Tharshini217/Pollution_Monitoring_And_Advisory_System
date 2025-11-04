import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

const nutrients = [
  {
    name: "Nitrogen (N)",
    value: 45,
    unit: "ppm",
    range: "40-60",
    status: "Optimal",
    color: "text-chart-5",
    percentage: 75,
  },
  {
    name: "Phosphorus (P)",
    value: 28,
    unit: "ppm",
    range: "25-50",
    status: "Good",
    color: "text-chart-5",
    percentage: 56,
  },
  {
    name: "Potassium (K)",
    value: 180,
    unit: "ppm",
    range: "150-250",
    status: "Optimal",
    color: "text-chart-5",
    percentage: 72,
  },
  {
    name: "Calcium (Ca)",
    value: 1200,
    unit: "ppm",
    range: "1000-1500",
    status: "Good",
    color: "text-chart-5",
    percentage: 80,
  },
  {
    name: "Magnesium (Mg)",
    value: 180,
    unit: "ppm",
    range: "150-250",
    status: "Optimal",
    color: "text-chart-5",
    percentage: 72,
  },
  {
    name: "Sulfur (S)",
    value: 15,
    unit: "ppm",
    range: "10-20",
    status: "Good",
    color: "text-chart-5",
    percentage: 75,
  },
]

export function NutrientLevels() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Nutrient Levels</CardTitle>
        <CardDescription>Essential macro and micronutrient analysis</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {nutrients.map((nutrient) => (
            <div key={nutrient.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{nutrient.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Optimal: {nutrient.range} {nutrient.unit}
                  </p>
                </div>
                <Badge variant="secondary" className={`${nutrient.color} border-current`}>
                  {nutrient.status}
                </Badge>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">
                    {nutrient.value} {nutrient.unit}
                  </span>
                  <span className="text-muted-foreground">{nutrient.percentage}%</span>
                </div>
                <Progress value={nutrient.percentage} className="h-2" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-3 rounded-lg bg-chart-5/10">
          <p className="text-sm font-medium text-chart-5">Nutrient Balance: Excellent</p>
          <p className="text-xs text-muted-foreground mt-1">
            All essential nutrients are within optimal ranges for healthy crop growth
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
