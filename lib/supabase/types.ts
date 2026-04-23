export type TransactionType = "income" | "expense"

export type Category =
  | "Alimentação"
  | "Transporte"
  | "Moradia"
  | "Saúde"
  | "Educação"
  | "Lazer"
  | "Roupas"
  | "Salário"
  | "Freelance"
  | "Investimentos"
  | "Outros"

export interface Transaction {
  id: string
  user_id: string
  type: TransactionType
  amount: number
  description: string
  category: Category
  date: string
  created_at: string
}

export interface TransactionInsert {
  type: TransactionType
  amount: number
  description: string
  category: Category
  date: string
}

export interface TransactionUpdate extends Partial<TransactionInsert> {
  id: string
}

export const INCOME_CATEGORIES: Category[] = [
  "Salário",
  "Freelance",
  "Investimentos",
  "Outros",
]

export const EXPENSE_CATEGORIES: Category[] = [
  "Alimentação",
  "Transporte",
  "Moradia",
  "Saúde",
  "Educação",
  "Lazer",
  "Roupas",
  "Outros",
]

export const ALL_CATEGORIES: Category[] = [
  "Alimentação",
  "Transporte",
  "Moradia",
  "Saúde",
  "Educação",
  "Lazer",
  "Roupas",
  "Salário",
  "Freelance",
  "Investimentos",
  "Outros",
]
