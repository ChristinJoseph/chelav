export default function ExpenseList({ expenses = [] }) {
  return (
    <div className="bg-white p-5 rounded-lg shadow">
      <h3 className="font-semibold mb-4">Recent Expenses</h3>

      {expenses.length === 0 ? (
        <p className="text-gray-500 text-sm">No expenses yet</p>
      ) : (
      <ul className="space-y-3">
        {expenses.map((e,i) => (
          <li key={i} className="border-b pb-2">
            <div className="flex justify-between">
              <span className="font-medium">{e.category}</span>
              <span>₹{e.amount}</span>
            </div>
            
            <div className="text-sm text-gray-500">
              {e.label} • {e.tags.map(t => `#${t}`).join(" ")}
            </div>
          </li>
        ))}
      </ul>
      )}
    </div>
  );
}