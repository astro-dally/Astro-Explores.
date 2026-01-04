import { BookOpen, Tv, Trophy, Layers } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface StatsCardsProps {
  tracksCount: number
  entriesCount: number
  watchingCount: number
  milestonesCount: number
}

export function StatsCards({ tracksCount, entriesCount, watchingCount, milestonesCount }: StatsCardsProps) {
  const stats = [
    {
      label: "Learning Tracks",
      value: tracksCount,
      icon: Layers,
      color: "text-violet-500",
      bgColor: "bg-violet-500/10",
    },
    {
      label: "Journal Entries",
      value: entriesCount,
      icon: BookOpen,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      label: "Currently Watching",
      value: watchingCount,
      icon: Tv,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
    },
    {
      label: "Milestones",
      value: milestonesCount,
      icon: Trophy,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label} className="border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
