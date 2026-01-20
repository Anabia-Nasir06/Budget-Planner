import { useState } from "react";
import { supabase } from "../services/supabase";

export default function AddTransaction({ onAdd }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    type: "income",
  });

  async function handleSubmit(e) {
    e.preventDefault();

    await supabase.from("transactions").insert([
      { ...form, amount: Number(form.amount) },
    ]);

    setForm({ title: "", amount: "", category: "", type: "income" });
    onAdd();
  }

  return (
    <form className="box" onSubmit={handleSubmit}>
      <h3>Add New</h3>

      <input
        placeholder="Description"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
      />

      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={e => setForm({ ...form, amount: e.target.value })}
      />

      <select
        value={form.type}
        onChange={e => setForm({ ...form, type: e.target.value })}
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <input
        placeholder="Category"
        value={form.category}
        onChange={e => setForm({ ...form, category: e.target.value })}
      />

      <button>Add</button>
    </form>
  );
}
