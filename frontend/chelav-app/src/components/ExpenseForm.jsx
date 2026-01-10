import { useState } from "react";
import { TAGS } from "../utils/tags";



export default function ExpenseForm({ onAdd }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [label, setLabel] = useState("");
  const [date, setDate] = useState("");
  const [selectedTags,setSelectedTags]= useState([])


   function toggleTag(tag) {
    
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
        
    );
  }

   function handleSubmit(e) {
    e.preventDefault();

    onAdd({
      amount: Number(amount),
      category,
      label,
      tags: selectedTags,
      date,
    });

    // reset
    setAmount("");
    setCategory("");
    setLabel("");
    setDate("");
    setSelectedTags([]);
  }

  return (
    <div className="bg-white p-5 rounded-lg shadow ">
      <h3 className="font-semibold mb-4">Add Expense</h3>
      
      <form className="grid gap-4 " onSubmit={handleSubmit}>

        {/* Amount */}
        <input type="number" 
        placeholder="Enter Amount" 
        className="input" 
        value={amount}
        onChange={e => setAmount(e.target.value)}
        required/>

        {/* Label */}
        <input
        type="text"
        placeholder="What was this for? (e.g. Lunch)"
        className="input"
        value={label}
        onChange={e => setLabel(e.target.value)}
        
        />

        {/* Category */}
        <select className="input"
        value={category}
        onChange={e => setCategory(e.target.value)}
        required>
          <option value="">Select Category</option>
          <option>Food</option>
          <option>Travel</option>
          <option>Rent</option>
          <option>Shopping</option>
        </select>

        {/* Tags */}
        <div>
          <p className="text-sm text-gray-500 mb-2">Tags</p>
          <div className="flex flex-wrap gap-2">
            {TAGS.map(tag => (
              <button
                type="button"
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-3 py-1 rounded-full text-sm border
                  ${
                    selectedTags.includes(tag)
                      ? "bg-black text-white"
                      : "bg-gray-100 text-gray-700"
                  }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>

        <input type="date"
         className="input" 
         value={date}
         onChange={e => setDate(e.target.value)}
         required
         />

        <button className="bg-black text-white py-2 rounded">
          Add Expense
        </button>
      </form>
    </div>
    );
}