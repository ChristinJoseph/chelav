const dummyExpenses = [
  { id: 1, category: "Food", amount: 250 },
  { id: 2, category: "Travel", amount: 1200 },
];


export default function ExpenseList() {
  return (
    <div className="bg-white p-5 rounded-lg shadow">
      <h3 className="font-semibold mb-4">Recent Expenses</h3>
      <ul className="space-y-2">
        {dummyExpenses.map(e => (
          <li key={e.id} className="flex justify-between border-b pb-2">
            <span>{e.category}</span>
            <span>₹{e.amount}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}