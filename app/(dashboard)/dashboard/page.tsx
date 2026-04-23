import { createClient } from "@/lib/supabase/server"
import DashboardClient from "@/components/dashboard/dashboard-client"

export default async function DashboardPage() {
  const supabase = await createClient()

  const now = new Date()
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
    .toISOString()
    .split("T")[0]
  const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1)
    .toISOString()
    .split("T")[0]

  const { data: allTransactions } = await supabase
    .from("transactions")
    .select("*")
    .order("date", { ascending: false })

  const { data: monthTransactions } = await supabase
    .from("transactions")
    .select("*")
    .gte("date", startOfMonth)
    .lt("date", startOfNextMonth)

  return (
    <DashboardClient
      allTransactions={allTransactions ?? []}
      monthTransactions={monthTransactions ?? []}
    />
  )
}
