import Navbar from "../components/Navbar"
import ExpenseForm from "../components/ExpenseForm"
import ExpenseList from "../components/ExpenseList"
import CategoryPie from "../components/Charts/CategoryPie"

const Dashboard = () => {
  return (
    <>
      <Navbar />
      <div>
        <CategoryPie />
      </div>
      <ExpenseForm />
      <ExpenseList />
    </>
  )
}

export default Dashboard
