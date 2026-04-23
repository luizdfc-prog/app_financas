import Link from "next/link"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { type Transaction } from "@/lib/supabase/types"

function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

export default function RecentTransactions({
  transactions,
}: {
  transactions: Transaction[]
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base">Últimas Transações</CardTitle>
        <Link
          href="/transactions"
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          Ver todas
          <ArrowRight className="h-3 w-3" />
        </Link>
      </CardHeader>
      <CardContent className="p-0">
        {transactions.length === 0 ? (
          <div className="flex items-center justify-center h-24 text-muted-foreground text-sm">
            Nenhuma transação registrada
          </div>
        ) : (
          <div className="grid sm:grid-cols-2">
            {transactions.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between px-6 py-3 border-b border-border"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-medium ${
                      t.type === "income"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">
                      {t.description}
                    </p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Badge variant="outline" className="text-xs py-0 h-4">
                        {t.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {format(new Date(t.date + "T12:00:00"), "dd MMM", {
                          locale: ptBR,
                        })}
                      </span>
                    </div>
                  </div>
                </div>
                <span
                  className={`text-sm font-semibold ml-3 shrink-0 ${
                    t.type === "income" ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"}
                  {formatCurrency(t.amount)}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
