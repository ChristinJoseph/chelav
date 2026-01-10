export default function SummaryCard({ title, amount }) {
  return (
    <div className="bg-white p-5 rounded-lg shadow">
      <p className="text-gray-500">{title}</p>
      <h2 className="text-2xl font-bold mt-2">₹{amount}</h2>
    </div>
  );
}