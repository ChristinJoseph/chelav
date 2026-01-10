import { useState } from "react"
import Navbar from "../components/Navbar"
import SummaryCard from "../components/SummaryCard"
import ExpenseForm from "../components/ExpenseForm"
import ExpenseList from "../components/ExpenseList"
import CategoryPie from "../components/Charts/CategoryPie"

export default function Dashboard () {
const [expenses, setExpenses] = useState([]);

function addExpense(expense) {
    setExpenses(prev => [expense, ...prev]);
  }

  return (
    <>
      <Navbar />
      <div className="p-6 grid gap-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SummaryCard title="Income" amount={50000} />
          <SummaryCard expenses={expenses} title="Expense" amount={32000} />
          <SummaryCard title="Savings" amount={18000} />
       </div>
      
      <div>
        <CategoryPie expenses={expenses} />
      </div>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <ExpenseForm onAdd={addExpense} />
      <ExpenseList expenses={expenses} />
      </div>  
      </div>
    </>
  )
}


