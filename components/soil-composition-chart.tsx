"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

const compositionData = [
  { name: "Sand", value: 40, color: "hsl(var(--chart-5))" },
  { name: "Silt", value: 35, color: "hsl(var(--chart-1))" },
  { name: "Clay", value: 25, color: "hsl(var(--chart-3))" },
]

const chartConfig = {
  sand: {
    label: "Sand",
    color: "hsl(var(--chart-5))",
  },
  silt: {
    label: "Silt",
    color: "hsl(var(--chart-1))",
  },
  clay: {
    label: "Clay",
    color: "hsl(var(--chart-3))",
  },
}

export function SoilCompositionChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Soil Composition</CardTitle>
        <CardDescription>Particle size distribution and texture analysis</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={compositionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {compositionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-chart-5" />
              <span className="text-sm font-medium">Sand</span>
            </div>
            <span className="text-sm font-bold">40%</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-chart-1" />
              <span className="text-sm font-medium">Silt</span>
            </div>
            <span className="text-sm font-bold">35%</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-chart-3" />
              <span className="text-sm font-medium">Clay</span>
            </div>
            <span className="text-sm font-bold">25%</span>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-chart-5/10">
          <p className="text-sm font-medium text-chart-5">Soil Texture: Loam</p>
          <p className="text-xs text-muted-foreground mt-1">
            Ideal balance of sand, silt, and clay for most agricultural applications
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
