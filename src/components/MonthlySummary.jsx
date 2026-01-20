export default function MonthlySummary({ transactions }) {
  const expenseTotal = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const incomeTotal = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const savings = incomeTotal
    ? Math.round(((incomeTotal - expenseTotal) / incomeTotal) * 100)
    : 0;

  return (
    <div className="box">
      <h3>Monthly Summary</h3>
      <div className="circle">
        <span>Savings</span>
        <strong>{savings}%</strong>
      </div>
    </div>
  );
}
