import { createClient } from "@/lib/supabase/server"
import DashboardClient from "@/components/dashboard/dashboard-client"

export default async function DashboardPage() {
  const supabase = await createClient()

  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, "0")
  const startOfMonth = `${year}-${month}-01`
  const endOfMonth = `${year}-${month}-31`

  const { data: allTransactions } = await supabase
    .from("transactions")
    .select("*")
    .order("date", { ascending: false })

  const { data: monthTransactions } = await supabase
    .from("transactions")
    .select("*")
    .gte("date", startOfMonth)
    .lte("date", endOfMonth)

  return (
    <DashboardClient
      allTransactions={allTransactions ?? []}
      monthTransactions={monthTransactions ?? []}
    />
  )
}
