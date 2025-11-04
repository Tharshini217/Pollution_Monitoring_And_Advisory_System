import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Wind } from "lucide-react"

export function DashboardHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Wind className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">EcoMonitor</span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Dashboard
            </Link>
            <Link
              href="/air"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Air Quality
            </Link>
            <Link
              href="/water"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Water Quality
            </Link>
            <Link
              href="/soil"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Soil Analysis
            </Link>
            <Link
              href="/noise"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Noise Levels
            </Link>
          </nav>

          <Button variant="outline" size="sm">
            Settings
          </Button>
        </div>
      </div>
    </header>
  )
}
