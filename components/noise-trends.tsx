"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Area, AreaChart } from "recharts"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

const hourlyData = [
  { time: "00:00", level: 42 },
  { time: "03:00", level: 38 },
  { time: "06:00", level: 52 },
  { time: "09:00", level: 65 },
  { time: "12:00", level: 68 },
  { time: "15:00", level: 62 },
  { time: "18:00", level: 72 },
  { time: "21:00", level: 58 },
]

const dailyData = [
  { day: "Mon", level: 62 },
  { day: "Tue", level: 58 },
  { day: "Wed", level: 64 },
  { day: "Thu", level: 60 },
  { day: "Fri", level: 68 },
  { day: "Sat", level: 55 },
  { day: "Sun", level: 52 },
]

const chartConfig = {
  level: {
    label: "Noise Level (dB)",
    color: "hsl(var(--chart-3))",
  },
}

export function NoiseTrends() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Noise Trends</CardTitle>
        <CardDescription>Historical noise level patterns</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="hourly" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="hourly">24 Hours</TabsTrigger>
            <TabsTrigger value="daily">7 Days</TabsTrigger>
          </TabsList>

          <TabsContent value="hourly" className="space-y-4">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="level"
                    stroke="var(--color-level)"
                    fill="var(--color-level)"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="flex items-center justify-between text-sm">
              <div>
                <p className="font-medium">Average Level</p>
                <p className="text-2xl font-bold text-chart-3">57 dB</p>
              </div>
              <div>
                <p className="font-medium">Peak Time</p>
                <p className="text-2xl font-bold">18:00</p>
              </div>
              <div>
                <p className="font-medium">Quietest Time</p>
                <p className="text-2xl font-bold">03:00</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="daily" className="space-y-4">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="level"
                    stroke="var(--color-level)"
                    strokeWidth={2}
                    dot={{ fill: "var(--color-level)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="flex items-center justify-between text-sm">
              <div>
                <p className="font-medium">Weekly Average</p>
                <p className="text-2xl font-bold text-chart-3">60 dB</p>
              </div>
              <div>
                <p className="font-medium">Loudest Day</p>
                <p className="text-2xl font-bold">Fri</p>
              </div>
              <div>
                <p className="font-medium">Quietest Day</p>
                <p className="text-2xl font-bold">Sun</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
