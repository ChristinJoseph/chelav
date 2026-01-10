export default function Navbar() {
  return (
    <div className="bg-[#e6ded1] shadow-md px-6 py-4 flex justify-between">
      <h1 className="text-[#4d5763] text-3xl font-bold">ചെലവ്</h1>
      <button className="text-sm px-4 py-2 bg-red-500 rounded-md text-white active:bg-red-400 transform active:scale-95">Logout</button>
    </div>
  );
}
