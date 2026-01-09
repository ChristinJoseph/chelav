export default function Navbar() {
  return (
    <div className="bg-yellow-300 shadow px-6 py-4 flex justify-between">
      <h1 className="text-3xl font-bold">ചെലവ്</h1>
      <button className="text-sm px-2 py-2 bg-red-500 rounded-sm text-white hover:bg-red-400">Logout</button>
    </div>
  );
}
