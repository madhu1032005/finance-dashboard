import { useState, useMemo, useEffect } from "react";
import "./App.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const data = [
  { id: 1, date: "04-01", amount: 5000, category: "Salary", type: "income" },
  { id: 2, date: "04-02", amount: 1200, category: "Food", type: "expense" },
  { id: 3, date: "04-03", amount: 800, category: "Transport", type: "expense" },
  { id: 4, date: "04-04", amount: 2000, category: "Freelance", type: "income" },
];

export default function App() {
  const [transactions, setTransactions] = useState(data);
  const [role, setRole] = useState("admin");

  const summary = useMemo(() => {
    const income = transactions.filter(t => t.type === "income").reduce((a,b)=>a+b.amount,0);
    const expenses = transactions.filter(t => t.type === "expense").reduce((a,b)=>a+b.amount,0);
    return { income, expenses, balance: income - expenses };
  }, [transactions]);

  const trendData = transactions.map((t,i)=>({
    name: t.date,
    balance: transactions.slice(0,i+1).reduce((acc,x)=> acc + (x.type==="income"?x.amount:-x.amount),0)
  }));

  const pieData = Object.values(transactions.reduce((acc,t)=>{
    if(t.type==="expense"){
      acc[t.category] = acc[t.category] || { name:t.category, value:0 };
      acc[t.category].value += t.amount;
    }
    return acc;
  },{}));

  const COLORS = ["#ff4d4f","#1890ff","#52c41a"];

  return (
    <div className="container">
      <div className="header">
        <h1>Finance Dashboard</h1>
        <select value={role} onChange={(e)=>setRole(e.target.value)}>
          <option>viewer</option>
          <option>admin</option>
        </select>
      </div>

      {/* Cards */}
      <div className="cards">
        <div className="card blue">
          <h3>Total Balance</h3>
          <p>₹{summary.balance}</p>
        </div>
        <div className="card green">
          <h3>Income</h3>
          <p>₹{summary.income}</p>
        </div>
        <div className="card red">
          <h3>Expenses</h3>
          <p>₹{summary.expenses}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="charts">
        <div className="chart-box">
          <h3>Balance Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={trendData}>
              <XAxis dataKey="name"/>
              <YAxis/>
              <Tooltip/>
              <Line dataKey="balance" stroke="#1890ff"/>
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>Expense Breakdown</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} dataKey="value">
                {pieData.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]} />)}
              </Pie>
              <Tooltip/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table */}
      <div className="table-section">
        <h3>Recent Transactions</h3>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(t=>(
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.category}</td>
                <td className={t.type==="income"?"green-text":"red-text"}>
                  ₹{t.amount}
                </td>
                <td>{t.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}