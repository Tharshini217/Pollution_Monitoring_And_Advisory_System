"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"

const frequencyData = [
  { frequency: "63 Hz", level: 45 },
  { frequency: "125 Hz", level: 52 },
  { frequency: "250 Hz", level: 58 },
  { frequency: "500 Hz", level: 62 },
  { frequency: "1 kHz", level: 58 },
  { frequency: "2 kHz", level: 54 },
  { frequency: "4 kHz", level: 48 },
  { frequency: "8 kHz", level: 42 },
]

const chartConfig = {
  level: {
    label: "Sound Level (dB)",
    color: "hsl(var(--chart-3))",
  },
}

export function NoiseFrequencyAnalysis() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Frequency Analysis</CardTitle>
        <CardDescription>Sound level distribution across frequency spectrum</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={frequencyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="frequency" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="level" fill="var(--color-level)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Dominant Frequency</p>
            <p className="text-2xl font-bold text-chart-3">500 Hz</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Peak Level</p>
            <p className="text-2xl font-bold">62 dB</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Frequency Range</p>
            <p className="text-2xl font-bold">20 dB</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
