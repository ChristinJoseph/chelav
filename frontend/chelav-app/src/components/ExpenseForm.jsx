export default function ExpenseForm() {
  return (
    <div className="bg-white p-5 rounded-lg shadow">
      <h3 className="font-semibold mb-4">Add Expense</h3>
      
      <form className="grid gap-3">
        <input type="number" placeholder="Enter Amount" className="input" />
        <select className="input">
          <option>Food</option>
          <option>Travel</option>
          <option>Rent</option>
          <option>Shopping</option>
        </select>
        <input type="date" className="input" />
        <button className="bg-black text-white py-2 rounded">
          Add
        </button>
      </form>
    </div>
    );
}