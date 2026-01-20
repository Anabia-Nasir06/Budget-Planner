export default function SummaryCards({ transactions }) {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expenses = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expenses;

  return (
    <div className="summary">
      <div className="card green">
        <p>Total Balance</p>
        <h2>${balance}</h2>
      </div>
      <div className="card green">
        <p>Income</p>
        <h2>${income}</h2>
      </div>
      <div className="card orange">
        <p>Expenses</p>
        <h2>${expenses}</h2>
      </div>
    </div>
  );
}
