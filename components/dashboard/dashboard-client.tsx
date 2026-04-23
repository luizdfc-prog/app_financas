"use client"

import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { TrendingUp, TrendingDown, Wallet } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { type Transaction } from "@/lib/supabase/types"
import ExpensesByCategoryChart from "./expenses-by-category-chart"
import IncomeByCategoryChart from "./income-by-category-chart"
import RecentTransactions from "./recent-transactions"

function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

interface Props {
  allTransactions: Transaction[]
  monthTransactions: Transaction[]
}

export default function DashboardClient({
  allTransactions,
  monthTransactions,
}: Props) {
  const monthIncome = monthTransactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0)

  const monthExpenses = monthTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = monthIncome - monthExpenses

  const currentMonth = format(new Date(), "MMMM 'de' yyyy", { locale: ptBR })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight capitalize">
          {currentMonth}
        </h1>
        <p className="text-muted-foreground">Resumo financeiro do mês</p>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Receitas
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-emerald-600">
              {formatCurrency(monthIncome)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">este mês</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Despesas
            </CardTitle>
            <TrendingDown className="h-4 w-4 text-rose-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-rose-600">
              {formatCurrency(monthExpenses)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">este mês</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Saldo
            </CardTitle>
            <Wallet className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <p
              className={`text-2xl font-bold ${
                balance >= 0 ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {formatCurrency(balance)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">este mês</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ExpensesByCategoryChart transactions={monthTransactions} />
        <IncomeByCategoryChart transactions={monthTransactions} />
      </div>

      <RecentTransactions transactions={allTransactions.slice(0, 5)} />
    </div>
  )
}
