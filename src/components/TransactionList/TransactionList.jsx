import "./TransactionList.css";
import { useContext, useState } from "react";
import { ExpenseContext } from "../../context/ExpenseContext";

function TransactionList() {
  const { transactions, deleteTransaction } = useContext(ExpenseContext);
  const [search, setSearch] = useState("");
  const [monthFilter, setMonthFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const months = ["All", ...new Set(transactions.map((t) => t.date.slice(0, 7)))];
  const categories = ["All", ...new Set(transactions.map((t) => t.category))];

  const filtered = transactions.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
    const matchesMonth = monthFilter === "All" || t.date.slice(0, 7) === monthFilter;
    const matchesCategory = categoryFilter === "All" || t.category === categoryFilter;
    return matchesSearch && matchesMonth && matchesCategory;
  });

  return (
    <div className="transaction-list">
      <h3>Recent Transactions</h3>

      <div className="filters">
        <input type="text" placeholder="🔍 Search transactions" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={monthFilter} onChange={(e) => setMonthFilter(e.target.value)}>
          {months.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>📭 No transactions found</p>
        </div>
      ) : (
        <div className="list">
          {filtered.map((t) => (
            <div className="transaction-item" key={t.id}>
              <div>
                <h4>{t.title}</h4>
                <span className="category-tag">{t.category}</span>
              </div>
              <div className="right">
                <p className={t.type === "income" ? "amount-income" : "amount-expense"}>
                  {t.type === "income" ? "+" : "-"}₹{t.amount.toLocaleString()}
                </p>
                <button className="delete-btn" onClick={() => deleteTransaction(t.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TransactionList;