import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sprout, ArrowLeft } from "lucide-react"

export function SoilAnalysisHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-5/10">
                <Sprout className="h-6 w-6 text-chart-5" />
              </div>
              <div>
                <span className="text-xl font-bold">Soil Analysis System</span>
                <p className="text-xs text-muted-foreground">Agricultural health monitoring</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              Download Report
            </Button>
            <Button size="sm">Request Analysis</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
