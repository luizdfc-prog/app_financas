import AppearanceSettings from "@/components/settings/appearance-settings"

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Configurações</h1>
        <p className="text-muted-foreground">Personalize a aparência do app</p>
      </div>
      <AppearanceSettings />
    </div>
  )
}
