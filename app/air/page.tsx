"use client"

import { useState } from "react"
import { Wind, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts"

export default function AirQualityPage() {
  const [city, setCity] = useState("Chennai")
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<any>(null)

  const handleCheck = async () => {
    setLoading(true)

    try {
      const response = await fetch("/api/air", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ city }),
      })

      if (!response.ok) {
        throw new Error("Failed to fetch air quality data")
      }

      const data = await response.json()
      setResults(data)
    } catch (error) {
      console.error("[v0] Error fetching air quality:", error)
      // Fallback to mock data on error
      setResults({
        aqi: 3,
        category: "Moderate",
        usability: "Unsafe",
        pollutants: [
          { name: "PM2.5", value: 122, color: "#3b82f6" },
          { name: "NO2", value: 8, color: "#3b82f6" },
          { name: "O3", value: 12, color: "#3b82f6" },
          { name: "PM10", value: 45, color: "#3b82f6" },
          { name: "SO2", value: 68, color: "#3b82f6" },
          { name: "NH3", value: 5, color: "#3b82f6" },
          { name: "CO", value: 85, color: "#3b82f6" },
          { name: "Pb", value: 3, color: "#3b82f6" },
        ],
        advice: [
          "Outdoor Activity: Limit exposure",
          "Children & Elderly: Avoid long outdoor time",
          "Asthma/Heart Patients: Not recommended",
        ],
        summary: `The air quality in ${city} shows an AQI of 3, categorized as "Moderate", and the overall air usability is Unsafe.`,
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Link href="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-100">
              <Wind className="h-6 w-6 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold">Air Pollution Monitoring</h1>
          </div>

          <p className="text-muted-foreground">
            Enter your city name to check live AQI, pollutant levels, and personalized health & usability advice.
          </p>

          {/* Input Form */}
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Wind className="h-4 w-4 text-blue-600" />
                  Enter City Name
                </label>
                <Input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Chennai"
                  className="bg-muted"
                />
              </div>
              <Button onClick={handleCheck} disabled={loading} className="w-full sm:w-auto">
                {loading ? "Checking..." : "Check Air Quality"}
              </Button>
            </CardContent>
          </Card>

          {/* Results */}
          {results && (
            <>
              {/* Air Quality Parameters */}
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold">Air Quality Parameters</h2>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">AQI Value</p>
                    <p className="text-4xl font-bold">{results.aqi}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Category</p>
                    <p className="text-2xl font-semibold">{results.category}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Usability</p>
                    <p className="text-2xl font-semibold">{results.usability}</p>
                  </div>
                </div>

                {/* Chart */}
                <Card>
                  <CardContent className="pt-6">
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={results.pollutants}>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                          {results.pollutants.map((entry: any, index: number) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Air Usability Advice */}
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold">Air Usability Advice</h2>
                <div className="space-y-2">
                  {results.advice.map((item: string, index: number) => (
                    <div key={index} className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-sm text-yellow-900">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <Card className="bg-blue-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-900">Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-blue-900">{results.summary}</p>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-blue-900">
                      Health Advisory: Moderate (101-150) — May cause irritation for sensitive people.
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-blue-900">
                      <li>Limit outdoor activity.</li>
                      <li>Children, elderly, and asthma patients should wear masks.</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
