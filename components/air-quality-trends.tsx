"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

const hourlyData = [
  { time: "00:00", aqi: 38 },
  { time: "03:00", aqi: 35 },
  { time: "06:00", aqi: 42 },
  { time: "09:00", aqi: 48 },
  { time: "12:00", aqi: 45 },
  { time: "15:00", aqi: 42 },
  { time: "18:00", aqi: 46 },
  { time: "21:00", aqi: 40 },
]

const dailyData = [
  { day: "Mon", aqi: 45 },
  { day: "Tue", aqi: 52 },
  { day: "Wed", aqi: 48 },
  { day: "Thu", aqi: 42 },
  { day: "Fri", aqi: 38 },
  { day: "Sat", aqi: 35 },
  { day: "Sun", aqi: 42 },
]

const chartConfig = {
  aqi: {
    label: "AQI",
    color: "hsl(var(--chart-2))",
  },
}

export function AirQualityTrends() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Air Quality Trends</CardTitle>
        <CardDescription>Historical AQI data and patterns</CardDescription>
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
                <LineChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="aqi"
                    stroke="var(--color-aqi)"
                    strokeWidth={2}
                    dot={{ fill: "var(--color-aqi)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="flex items-center justify-between text-sm">
              <div>
                <p className="font-medium">Average AQI</p>
                <p className="text-2xl font-bold text-chart-2">42</p>
              </div>
              <div>
                <p className="font-medium">Peak Time</p>
                <p className="text-2xl font-bold">09:00</p>
              </div>
              <div>
                <p className="font-medium">Lowest Time</p>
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
                    dataKey="aqi"
                    stroke="var(--color-aqi)"
                    strokeWidth={2}
                    dot={{ fill: "var(--color-aqi)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="flex items-center justify-between text-sm">
              <div>
                <p className="font-medium">Weekly Average</p>
                <p className="text-2xl font-bold text-chart-2">43</p>
              </div>
              <div>
                <p className="font-medium">Best Day</p>
                <p className="text-2xl font-bold">Sat</p>
              </div>
              <div>
                <p className="font-medium">Worst Day</p>
                <p className="text-2xl font-bold">Tue</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
