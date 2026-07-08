import { createContext, useState, useEffect } from "react";

export const ExpenseContext = createContext();

const initialTransactions = [
  { id: 1, title: "Salary", amount: 40000, type: "income", category: "Salary", date: "2026-07-01" },
  { id: 2, title: "Food", amount: 300, type: "expense", category: "Food", date: "2026-07-02" },
  { id: 3, title: "Shopping", amount: 900, type: "expense", category: "Shopping", date: "2026-07-03" },
  { id: 4, title: "Travel", amount: 400, type: "expense", category: "Travel", date: "2026-07-04" },
];

export function ExpenseProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem("budget");
    return saved ? JSON.parse(saved) : 20000;
  });

  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("budget", JSON.stringify(budget));
  }, [budget]);

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const addTransaction = (t) => setTransactions([{ ...t, id: Date.now() }, ...transactions]);
  const deleteTransaction = (id) => setTransactions(transactions.filter((t) => t.id !== id));
  const editTransaction = (id, updated) =>
    setTransactions(transactions.map((t) => (t.id === id ? { ...t, ...updated } : t)));
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  const totalIncome = transactions.filter((t) => t.type === "income").reduce((s, t) => s + Number(t.amount), 0);
  const totalExpense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + Number(t.amount), 0);
  const balance = totalIncome - totalExpense;

  return (
    <ExpenseContext.Provider
      value={{ transactions, addTransaction, deleteTransaction, editTransaction, budget, setBudget, theme, toggleTheme, totalIncome, totalExpense, balance }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}