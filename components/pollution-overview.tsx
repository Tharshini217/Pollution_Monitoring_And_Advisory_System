import { Card } from "@/components/ui/card"
import { Wind, Droplets, Sprout, Volume2, TrendingUp, TrendingDown, Minus } from "lucide-react"
import Link from "next/link"

const pollutionData = [
  {
    id: "air",
    title: "Air Quality",
    value: "42",
    unit: "AQI",
    status: "Good",
    trend: "down",
    change: "-5%",
    icon: Wind,
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    href: "/air",
  },
  {
    id: "water",
    title: "Water Quality",
    value: "87",
    unit: "Score",
    status: "Potable",
    trend: "up",
    change: "+3%",
    icon: Droplets,
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
    href: "/water",
  },
  {
    id: "soil",
    title: "Soil Health",
    value: "76",
    unit: "Score",
    status: "Suitable",
    trend: "stable",
    change: "0%",
    icon: Sprout,
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
    href: "/soil",
  },
  {
    id: "noise",
    title: "Noise Level",
    value: "58",
    unit: "dB",
    status: "Moderate",
    trend: "up",
    change: "+8%",
    icon: Volume2,
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
    href: "/noise",
  },
]

export function PollutionOverview() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {pollutionData.map((item) => {
        const Icon = item.icon
        const TrendIcon = item.trend === "up" ? TrendingUp : item.trend === "down" ? TrendingDown : Minus

        return (
          <Link key={item.id} href={item.href}>
            <Card className="p-6 hover:border-primary/50 transition-colors cursor-pointer">
              <div className="flex items-start justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${item.bgColor}`}>
                  <Icon className={`h-6 w-6 ${item.color}`} />
                </div>
                <div
                  className={`flex items-center gap-1 text-sm ${
                    item.trend === "up"
                      ? "text-chart-4"
                      : item.trend === "down"
                        ? "text-chart-2"
                        : "text-muted-foreground"
                  }`}
                >
                  <TrendIcon className="h-4 w-4" />
                  <span>{item.change}</span>
                </div>
              </div>

              <div className="mt-4 space-y-1">
                <p className="text-sm font-medium text-muted-foreground">{item.title}</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-bold">{item.value}</p>
                  <p className="text-sm text-muted-foreground">{item.unit}</p>
                </div>
                <p className="text-sm font-medium text-foreground">{item.status}</p>
              </div>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
