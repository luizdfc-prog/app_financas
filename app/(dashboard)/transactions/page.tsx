import { createClient } from "@/lib/supabase/server"
import TransactionsList from "@/components/transactions/transactions-list"

export default async function TransactionsPage() {
  const supabase = await createClient()
  const { data: transactions } = await supabase
    .from("transactions")
    .select("*")
    .order("date", { ascending: false })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Transações</h1>
        <p className="text-muted-foreground">
          Gerencie suas receitas e despesas
        </p>
      </div>
      <TransactionsList initialTransactions={transactions ?? []} />
    </div>
  )
}
