"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { createClient } from "@/lib/supabase/client"
import {
  type Transaction,
  type Category,
  INCOME_CATEGORIES,
  EXPENSE_CATEGORIES,
} from "@/lib/supabase/types"

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  transaction: Transaction | null
  onSaved: (transaction: Transaction) => void
}

const today = new Date().toISOString().split("T")[0]

export default function TransactionDialog({
  open,
  onOpenChange,
  transaction,
  onSaved,
}: Props) {
  const [type, setType] = useState<"income" | "expense">("expense")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState<Category | "">("")
  const [date, setDate] = useState(today)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const categories = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES

  useEffect(() => {
    if (transaction) {
      setType(transaction.type)
      setAmount(String(transaction.amount))
      setDescription(transaction.description)
      setCategory(transaction.category)
      setDate(transaction.date)
    } else {
      setType("expense")
      setAmount("")
      setDescription("")
      setCategory("")
      setDate(today)
    }
    setError(null)
  }, [transaction, open])

  // reset category when type changes
  useEffect(() => {
    if (!transaction) setCategory("")
  }, [type, transaction])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!category) {
      setError("Selecione uma categoria.")
      return
    }
    const numAmount = parseFloat(amount)
    if (isNaN(numAmount) || numAmount <= 0) {
      setError("Informe um valor válido.")
      return
    }

    setLoading(true)
    setError(null)
    const supabase = createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      setError("Sessão expirada. Faça login novamente.")
      setLoading(false)
      return
    }

    const fields = {
      type,
      amount: numAmount,
      description,
      category: category as Category,
      date,
    }

    if (transaction) {
      const { data, error } = await supabase
        .from("transactions")
        .update(fields)
        .eq("id", transaction.id)
        .select()
        .single()
      if (error) {
        setError(error.message)
        setLoading(false)
        return
      }
      onSaved(data as Transaction)
    } else {
      const { data, error } = await supabase
        .from("transactions")
        .insert({ ...fields, user_id: user.id })
        .select()
        .single()
      if (error) {
        setError(error.message)
        setLoading(false)
        return
      }
      onSaved(data as Transaction)
    }
    setLoading(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {transaction ? "Editar Transação" : "Nova Transação"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Type toggle */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setType("income")}
              className={`rounded-md py-2 text-sm font-medium transition-colors ${
                type === "income"
                  ? "bg-emerald-600 text-white"
                  : "border border-input bg-background hover:bg-accent"
              }`}
            >
              Receita
            </button>
            <button
              type="button"
              onClick={() => setType("expense")}
              className={`rounded-md py-2 text-sm font-medium transition-colors ${
                type === "expense"
                  ? "bg-rose-600 text-white"
                  : "border border-input bg-background hover:bg-accent"
              }`}
            >
              Despesa
            </button>
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Valor (R$)</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              min="0.01"
              placeholder="0,00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descrição</Label>
            <Input
              id="description"
              placeholder="Ex: Almoço, Salário..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Categoria</Label>
            <Select
              value={category}
              onValueChange={(v) => setCategory(v as Category)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Data</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Salvando..." : transaction ? "Salvar" : "Adicionar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
