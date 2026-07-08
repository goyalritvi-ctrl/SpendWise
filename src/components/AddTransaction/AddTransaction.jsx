import "./AddTransaction.css";
import { useState, useContext } from "react";
import { ExpenseContext } from "../../context/ExpenseContext";

const categories = ["Food", "Shopping", "Travel", "Bills", "Salary", "Other"];

function AddTransaction() {
  const { addTransaction } = useContext(ExpenseContext);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    addTransaction({
      title,
      amount: Number(amount),
      type,
      category,
      date: new Date().toISOString().split("T")[0],
    });

    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("Food");
    setShowForm(false);
  };

  return (
    <div className="add-transaction">
      <button className="add-btn" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cancel ✖" : "+ Add Transaction"}
      </button>

      {showForm && (
        <form className="transaction-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Title (e.g. Groceries)" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <button type="submit" className="submit-btn">Save</button>
        </form>
      )}
    </div>
  );
}

export default AddTransaction;