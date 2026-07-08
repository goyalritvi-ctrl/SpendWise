import "./Insights.css";
import { useContext } from "react";
import { ExpenseContext } from "../../context/ExpenseContext";

function getMonth(dateStr) { return dateStr.slice(0, 7); }

function Insights() {
  const { transactions } = useContext(ExpenseContext);

  const months = [...new Set(transactions.map((t) => getMonth(t.date)))].sort();
  const currentMonth = months[months.length - 1];
  const prevMonth = months[months.length - 2];

  const sumByCategory = (month) => {
    const result = {};
    transactions.filter((t) => t.type === "expense" && getMonth(t.date) === month)
      .forEach((t) => { result[t.category] = (result[t.category] || 0) + Number(t.amount); });
    return result;
  };

  const currentData = sumByCategory(currentMonth);
  const prevData = prevMonth ? sumByCategory(prevMonth) : {};
  const insights = [];

  const topCategory = Object.keys(currentData).sort((a, b) => currentData[b] - currentData[a])[0];
  if (topCategory) insights.push(`💡 ${topCategory} is your highest spending category this month.`);

  Object.keys(currentData).forEach((cat) => {
    if (prevData[cat]) {
      const change = ((currentData[cat] - prevData[cat]) / prevData[cat]) * 100;
      if (Math.abs(change) >= 10) {
        insights.push(`💡 Your ${cat} expenses ${change > 0 ? "increased" : "decreased"} by ${Math.abs(change).toFixed(0)}% compared to last month.`);
      }
    }
  });

  if (insights.length === 0) insights.push("💡 Add more transactions to unlock smart insights.");

  return (
    <div className="insights">
      <h3>🤖 AI Expense Insights</h3>
      {insights.map((text, i) => <p key={i} className="insight-item">{text}</p>)}
    </div>
  );
}

export default Insights;