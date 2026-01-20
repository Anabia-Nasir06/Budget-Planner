import { supabase } from "../services/supabase";

export default function TransactionsTable({ transactions, onChange }) {
  async function deleteItem(id) {
    await supabase.from("transactions").delete().eq("id", id);
    onChange();
  }

  return (
    <div className="table">
      <h3>Transactions</h3>

      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map(t => (
            <tr key={t.id}>
              <td>{t.title}</td>
              <td>{t.category}</td>
              <td className={t.type}>{t.amount}</td>
              <td>
                <button onClick={() => deleteItem(t.id)}>🗑</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
