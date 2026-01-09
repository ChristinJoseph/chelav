import { PieChart, Pie, Cell } from "recharts";

const data = [
  { name: "Food", value: 400 },
  { name: "Travel", value: 300 },
  { name: "Rent", value: 500 },
];

export default function CategoryPie() {
  return (
    <div className="bg-white p-5 rounded-lg shadow ">
      <h3 className="font-semibold text-2xl mb-4 text-center">Category Breakdown</h3>
      <div className="flex justify-center">
       <PieChart width={300} height={250} >
         <Pie data={data} dataKey="value" outerRadius={80} />
       </PieChart>
       </div>
    </div>
  );
}