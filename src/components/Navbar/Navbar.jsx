import "./Navbar.css";
import { useContext } from "react";
import { ExpenseContext } from "../../context/ExpenseContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ExpenseContext);

  return (
    <div className="navbar">
      <h2>💸 SpendWise</h2>
      <button className="theme-btn" onClick={toggleTheme}>
        {theme === "light" ? "🌙" : "☀️"}
      </button>
    </div>
  );
}

export default Navbar;