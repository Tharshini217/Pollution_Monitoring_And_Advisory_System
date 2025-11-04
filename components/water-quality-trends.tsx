"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"

const trendData = [
  { day: "Mon", score: 85, ph: 7.1, turbidity: 0.9 },
  { day: "Tue", score: 86, ph: 7.2, turbidity: 0.8 },
  { day: "Wed", score: 84, ph: 7.0, turbidity: 1.0 },
  { day: "Thu", score: 87, ph: 7.2, turbidity: 0.8 },
  { day: "Fri", score: 88, ph: 7.3, turbidity: 0.7 },
  { day: "Sat", score: 87, ph: 7.2, turbidity: 0.8 },
  { day: "Sun", score: 87, ph: 7.2, turbidity: 0.8 },
]

const chartConfig = {
  score: {
    label: "Quality Score",
    color: "hsl(var(--chart-1))",
  },
  ph: {
    label: "pH Level",
    color: "hsl(var(--chart-2))",
  },
}

export function WaterQualityTrends() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quality Trends</CardTitle>
        <CardDescription>7-day water quality score history</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="score"
                stroke="var(--color-score)"
                strokeWidth={2}
                dot={{ fill: "var(--color-score)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Average Score</p>
            <p className="text-2xl font-bold text-chart-1">86</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Peak Day</p>
            <p className="text-2xl font-bold">Fri</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Improvement</p>
            <p className="text-2xl font-bold text-chart-2">+3%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
