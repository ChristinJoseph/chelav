import { PieChart, Pie, Tooltip } from "recharts";

export default function CategoryPie({ expenses = [] }) {

 const categoryMap = {};

  expenses.forEach(e => {
    if (!e.category) return;

    categoryMap[e.category] =
      (categoryMap[e.category] || 0) + e.amount;
  });

    const data = Object.keys(categoryMap).map(category => ({
    name: category,
    value: categoryMap[category],
  }));

  return (
    <div className="bg-white p-5 rounded-lg shadow ">
      <h3 className="font-semibold text-2xl mb-4 text-center">Category Breakdown</h3>

      {data.length === 0 ? (
        <p className="text-gray-500 text-sm">No data yet</p>
      ) : (
      <div className="flex justify-center">
       <PieChart width={300} height={250} >
         <Pie data={data} dataKey="value" outerRadius={80} />
         <Tooltip />
       </PieChart>
       </div>
      )}
    </div>
  );
}