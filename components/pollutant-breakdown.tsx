"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

const pollutants = [
  {
    name: "PM2.5",
    fullName: "Fine Particulate Matter",
    value: 12,
    unit: "µg/m³",
    limit: 35,
    status: "Good",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    description: "Particles smaller than 2.5 micrometers",
  },
  {
    name: "PM10",
    fullName: "Coarse Particulate Matter",
    value: 28,
    unit: "µg/m³",
    limit: 150,
    status: "Good",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    description: "Particles smaller than 10 micrometers",
  },
  {
    name: "O₃",
    fullName: "Ozone",
    value: 45,
    unit: "ppb",
    limit: 70,
    status: "Good",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    description: "Ground-level ozone concentration",
  },
  {
    name: "NO₂",
    fullName: "Nitrogen Dioxide",
    value: 18,
    unit: "ppb",
    limit: 100,
    status: "Good",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    description: "Traffic-related pollutant",
  },
  {
    name: "SO₂",
    fullName: "Sulfur Dioxide",
    value: 8,
    unit: "ppb",
    limit: 75,
    status: "Good",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    description: "Industrial emissions indicator",
  },
  {
    name: "CO",
    fullName: "Carbon Monoxide",
    value: 0.4,
    unit: "ppm",
    limit: 9,
    status: "Good",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    description: "Combustion byproduct",
  },
]

export function PollutantBreakdown() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pollutant Breakdown</CardTitle>
        <CardDescription>Detailed analysis of individual air pollutants</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {pollutants.map((pollutant) => {
            const percentage = (pollutant.value / pollutant.limit) * 100

            return (
              <div key={pollutant.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${pollutant.bgColor}`}>
                      <span className={`text-sm font-bold ${pollutant.color}`}>{pollutant.name}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">{pollutant.fullName}</p>
                      <p className="text-xs text-muted-foreground">{pollutant.description}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className={`${pollutant.color} border-current`}>
                    {pollutant.status}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      {pollutant.value} {pollutant.unit}
                    </span>
                    <span className="text-muted-foreground">
                      Limit: {pollutant.limit} {pollutant.unit}
                    </span>
                  </div>
                  <Progress value={percentage} className="h-2" />
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
