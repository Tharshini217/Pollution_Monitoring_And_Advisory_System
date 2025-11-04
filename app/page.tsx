import Link from "next/link"
import { Wind, Droplets, Sprout, Volume2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-bold tracking-tight text-balance">Intelligent Pollution Detection Platform</h1>
            <p className="text-xl text-muted-foreground text-balance">
              Monitor and analyze environmental pollution across air, water, soil, and noise using advanced ML models
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Link href="/air">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-blue-100">
                      <Wind className="h-6 w-6 text-blue-600" />
                    </div>
                    <h2 className="text-2xl font-semibold">Air Quality</h2>
                  </div>
                  <p className="text-muted-foreground">
                    Check real-time AQI, pollutant levels, and get personalized health advice for any city
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/water">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-cyan-100">
                      <Droplets className="h-6 w-6 text-cyan-600" />
                    </div>
                    <h2 className="text-2xl font-semibold">Water Quality</h2>
                  </div>
                  <p className="text-muted-foreground">
                    Upload water sample images to analyze pH, turbidity, and get usability recommendations
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/soil">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-green-100">
                      <Sprout className="h-6 w-6 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-semibold">Soil Analysis</h2>
                  </div>
                  <p className="text-muted-foreground">
                    Analyze soil composition and get suitability recommendations for farming or construction
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/noise">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-purple-100">
                      <Volume2 className="h-6 w-6 text-purple-600" />
                    </div>
                    <h2 className="text-2xl font-semibold">Noise Pollution</h2>
                  </div>
                  <p className="text-muted-foreground">
                    Record or upload audio to analyze noise levels and get safety advice for different age groups
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
