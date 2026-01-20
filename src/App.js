import { useEffect, useState } from "react";
import { supabase } from "./services/supabase";

import SummaryCards from "./components/SummaryCards";
import AddTransaction from "./components/AddTransaction";
import MonthlySummary from "./components/MonthlySummary";
import TransactionsTable from "./components/TransactionsTable";

function App() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetchTransactions();
  }, []);

  async function fetchTransactions() {
    const { data } = await supabase
      .from("transactions")
      .select("*")
      .order("created_at", { ascending: false });

    setTransactions(data || []);
  }

  return (
    <div className="app">
      <h1 className="logo">🌿 Budget Bloom</h1>

      <SummaryCards transactions={transactions} />

      <div className="grid">
        <AddTransaction onAdd={fetchTransactions} />
        <MonthlySummary transactions={transactions} />
      </div>

      <TransactionsTable
        transactions={transactions}
        onChange={fetchTransactions}
      />
    </div>
  );
}

export default App;
