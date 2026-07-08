import "./App.css";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import Dashboard from "./components/Dashboard/Dashboard";
import BudgetGoal from "./components/BudgetGoal/BudgetGoal";
import AddTransaction from "./components/AddTransaction/AddTransaction";
import Insights from "./components/Insights/Insights";
import Charts from "./components/Charts/Charts";
import TransactionList from "./components/TransactionList/TransactionList";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loader-screen">
        <div className="spinner"></div>
        <p>Loading SpendWise...</p>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="app">
        <Dashboard />
        <BudgetGoal />
        <AddTransaction />
        <Insights />
        <Charts />
        <TransactionList />
      </div>
    </>
  );
}

export default App;