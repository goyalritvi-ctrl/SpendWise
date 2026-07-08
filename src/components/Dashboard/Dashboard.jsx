import "./Dashboard.css";
import { useContext } from "react";
import { ExpenseContext } from "../../context/ExpenseContext";

function Dashboard() {
  const { balance, totalIncome, totalExpense } = useContext(ExpenseContext);

  return (
    <div className="dashboard">
      <div className="balance-card">
        <h3>Total Balance</h3>
        <h1>₹{balance.toLocaleString()}</h1>
        <p>Updated just now</p>
      </div>

      <div className="summary">
        <div className="card income">
          <h4>Income</h4>
          <h2>₹{totalIncome.toLocaleString()}</h2>
        </div>
        <div className="card expense">
          <h4>Expense</h4>
          <h2>₹{totalExpense.toLocaleString()}</h2>
        </div>
        <div className="card savings">
          <h4>Savings</h4>
          <h2>₹{balance.toLocaleString()}</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;