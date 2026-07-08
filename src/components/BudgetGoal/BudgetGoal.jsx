import "./BudgetGoal.css";
import { useContext, useState } from "react";
import { ExpenseContext } from "../../context/ExpenseContext";

function BudgetGoal() {
  const { budget, setBudget, totalExpense } = useContext(ExpenseContext);
  const [input, setInput] = useState(budget);

  const percentUsed = budget > 0 ? Math.min((totalExpense / budget) * 100, 100) : 0;
  const isOverBudget = totalExpense > budget;

  return (
    <div className="budget-goal">
      <div className={`budget-message ${isOverBudget ? "warning" : "success"}`}>
        {isOverBudget ? "⚠️ Warning! You have crossed your monthly budget." : "✅ Great job! You are within your monthly budget."}
      </div>

      <div className="budget-bar-wrapper">
        <div className="budget-bar">
          <div className="budget-fill" style={{ width: `${percentUsed}%`, background: isOverBudget ? "var(--red)" : "var(--green)" }}></div>
        </div>
        <p>₹{totalExpense.toLocaleString()} spent of ₹{Number(budget).toLocaleString()}</p>
      </div>

      <div className="budget-input">
        <input type="number" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Set monthly budget" />
        <button onClick={() => setBudget(Number(input))}>Set Goal</button>
      </div>
    </div>
  );
}

export default BudgetGoal;