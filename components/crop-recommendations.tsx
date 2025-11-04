import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sprout, Wheat, Leaf } from "lucide-react"

const crops = [
  {
    name: "Wheat",
    suitability: "Excellent",
    icon: Wheat,
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
    yield: "High",
    season: "Winter",
  },
  {
    name: "Corn",
    suitability: "Good",
    icon: Sprout,
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
    yield: "Medium-High",
    season: "Summer",
  },
  {
    name: "Soybeans",
    suitability: "Excellent",
    icon: Leaf,
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
    yield: "High",
    season: "Spring",
  },
]

export function CropRecommendations() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Crop Recommendations</CardTitle>
        <CardDescription>Suitable crops based on soil analysis</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {crops.map((crop) => {
            const Icon = crop.icon
            return (
              <div key={crop.name} className="p-4 rounded-lg border bg-card space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${crop.bgColor}`}>
                      <Icon className={`h-5 w-5 ${crop.color}`} />
                    </div>
                    <div>
                      <p className="font-medium">{crop.name}</p>
                      <p className="text-xs text-muted-foreground">{crop.season} Season</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className={`${crop.color} border-current`}>
                    {crop.suitability}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Expected Yield</span>
                  <span className="font-medium">{crop.yield}</span>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-6 p-3 rounded-lg bg-muted">
          <p className="text-sm font-medium mb-2">Soil Management Tips</p>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li>• Maintain organic matter through composting</li>
            <li>• Practice crop rotation to preserve nutrients</li>
            <li>• Monitor pH levels regularly</li>
            <li>• Use cover crops to prevent erosion</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
