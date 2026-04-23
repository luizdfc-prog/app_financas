"use client"

import { Monitor, Moon, Sun } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const options = [
  {
    value: "light" as const,
    label: "Claro",
    description: "Interface clara",
    icon: Sun,
    preview: "bg-white border-slate-200",
    previewInner: "bg-slate-100",
  },
  {
    value: "dark" as const,
    label: "Escuro",
    description: "Interface escura",
    icon: Moon,
    preview: "bg-slate-900 border-slate-700",
    previewInner: "bg-slate-800",
  },
  {
    value: "system" as const,
    label: "Sistema",
    description: "Segue o sistema operacional",
    icon: Monitor,
    preview: "bg-gradient-to-br from-white to-slate-900 border-slate-400",
    previewInner: "bg-gradient-to-br from-slate-100 to-slate-800",
  },
]

export default function AppearanceSettings() {
  const { theme, setTheme } = useTheme()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Aparência</CardTitle>
        <CardDescription>
          Escolha o tema de exibição do FinançasPessoais
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {options.map(({ value, label, description, icon: Icon, preview, previewInner }) => {
            const selected = theme === value
            return (
              <button
                key={value}
                onClick={() => setTheme(value)}
                className={cn(
                  "relative flex flex-col gap-3 rounded-xl border-2 p-4 text-left transition-all hover:bg-accent",
                  selected
                    ? "border-primary bg-accent"
                    : "border-border"
                )}
              >
                {/* Mini preview */}
                <div className={cn("h-20 w-full rounded-lg border p-2", preview)}>
                  <div className={cn("h-3 w-3/4 rounded mb-1.5", previewInner)} />
                  <div className={cn("h-2 w-1/2 rounded mb-2", previewInner)} />
                  <div className="flex gap-1">
                    <div className={cn("h-6 flex-1 rounded", previewInner)} />
                    <div className={cn("h-6 flex-1 rounded", previewInner)} />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
                  <div>
                    <p className="text-sm font-medium">{label}</p>
                    <p className="text-xs text-muted-foreground">{description}</p>
                  </div>
                </div>

                {selected && (
                  <span className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
