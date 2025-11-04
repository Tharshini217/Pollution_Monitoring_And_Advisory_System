import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, Settings, Bell } from "lucide-react"

const actions = [
  {
    icon: FileText,
    label: "Generate Report",
    description: "Create environmental report",
  },
  {
    icon: Download,
    label: "Export Data",
    description: "Download monitoring data",
  },
  {
    icon: Settings,
    label: "Configure Alerts",
    description: "Set threshold values",
  },
  {
    icon: Bell,
    label: "Notifications",
    description: "Manage alert settings",
  },
]

export function QuickActions() {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Quick Actions</h2>

        <div className="space-y-2">
          {actions.map((action) => {
            const Icon = action.icon
            return (
              <Button
                key={action.label}
                variant="outline"
                className="w-full justify-start gap-3 h-auto py-3 bg-transparent"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <div className="flex flex-col items-start">
                  <span className="font-medium">{action.label}</span>
                  <span className="text-xs text-muted-foreground">{action.description}</span>
                </div>
              </Button>
            )
          })}
        </div>
      </div>
    </Card>
  )
}
