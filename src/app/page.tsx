"use client";
import { useState } from "react";

export default function PortfolioSummaryPage() {
  const [totalValue, setTotalValue] = useState("");
  const [costBasis, setCostBasis] = useState("");
  const [accountType, setAccountType] = useState("Taxable Brokerage");
  const [investmentGoals, setInvestmentGoals] = useState("");
  const [riskTolerance, setRiskTolerance] = useState("Moderate");
  const [timeHorizon, setTimeHorizon] = useState("5-10 years");
  const [dividends, setDividends] = useState("");
  const [contributions, setContributions] = useState("");
  const [withdrawals, setWithdrawals] = useState("");
  const [benchmark, setBenchmark] = useState("");
  const [holdings, setHoldings] = useState([{ symbol: "", name: "", shares: 0, price: 0, costBasis: 0 }]);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const addHolding = () => setHoldings([...holdings, { symbol: "", name: "", shares: 0, price: 0, costBasis: 0 }]);
  const removeHolding = (i: number) => setHoldings(holdings.filter((_, idx) => idx !== i));
  const updateHolding = (i: number, field: string, value: string | number) =>
    setHoldings(holdings.map((h, idx) => (idx === i ? { ...h, [field]: value } : h)));

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ totalValue, costBasis, accountType, investmentGoals, riskTolerance, timeHorizon, dividends, contributions, withdrawals, benchmark, holdings }),
      });
      const data = await res.json();
      setOutput(data.output || "No output generated.");
    } catch {
      setOutput("Error generating portfolio summary.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(120deg, 70%, 45%)" }}>AI Portfolio Summary Generator</h1>
          <p className="text-gray-400">Generate comprehensive investment portfolio analysis and reports</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-gray-200 mb-3">Portfolio Overview</h2>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Total Value ($)</label>
                  <input type="number" value={totalValue} onChange={(e) => setTotalValue(e.target.value)} placeholder="250000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Cost Basis ($)</label>
                  <input type="number" value={costBasis} onChange={(e) => setCostBasis(e.target.value)} placeholder="200000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Account Type</label>
                  <select value={accountType} onChange={(e) => setAccountType(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    <option>Taxable Brokerage</option>
                    <option>401(k)</option>
                    <option>IRA (Traditional)</option>
                    <option>IRA (Roth)</option>
                    <option>403(b)</option>
                    <option>HSA</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Risk Tolerance</label>
                  <select value={riskTolerance} onChange={(e) => setRiskTolerance(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    <option>Conservative</option><option>Moderate</option><option>Aggressive</option><option>Very Aggressive</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Time Horizon</label>
                  <select value={timeHorizon} onChange={(e) => setTimeHorizon(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    <option>1-3 years</option><option>3-5 years</option><option>5-10 years</option><option>10-20 years</option><option>20+ years</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Investment Goals</label>
                  <input value={investmentGoals} onChange={(e) => setInvestmentGoals(e.target.value)} placeholder="Retirement, Growth" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Annual Dividends ($)</label>
                  <input type="number" value={dividends} onChange={(e) => setDividends(e.target.value)} placeholder="5000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Annual Contributions ($)</label>
                  <input type="number" value={contributions} onChange={(e) => setContributions(e.target.value)} placeholder="12000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-400 uppercase tracking-wide">Benchmark (optional)</label>
                <input value={benchmark} onChange={(e) => setBenchmark(e.target.value)} placeholder="S&P 500, NASDAQ, Russell 2000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-semibold text-gray-200">Holdings</h2>
                <button onClick={addHolding} className="text-xs px-3 py-1 rounded-lg text-white" style={{ backgroundColor: "hsl(120deg, 70%, 45%)" }}>+ Add Holding</button>
              </div>
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {holdings.map((h, i) => (
                  <div key={i} className="bg-gray-700/50 border border-gray-600 rounded-lg p-3">
                    <div className="flex gap-2 mb-2">
                      <input value={h.symbol} onChange={(e) => updateHolding(i, "symbol", e.target.value)} placeholder="AAPL" className="w-20 bg-gray-600 border border-gray-500 rounded px-2 py-1 text-white text-xs" />
                      <input value={h.name} onChange={(e) => updateHolding(i, "name", e.target.value)} placeholder="Apple Inc." className="flex-1 bg-gray-600 border border-gray-500 rounded px-2 py-1 text-white text-xs" />
                      <button onClick={() => removeHolding(i)} className="text-red-400 text-xs px-2">✕</button>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <input type="number" value={h.shares} onChange={(e) => updateHolding(i, "shares", Number(e.target.value))} placeholder="Shares" className="bg-gray-600 border border-gray-500 rounded px-2 py-1 text-white text-xs" />
                      <input type="number" value={h.price} onChange={(e) => updateHolding(i, "price", Number(e.target.value))} placeholder="Price" className="bg-gray-600 border border-gray-500 rounded px-2 py-1 text-white text-xs" />
                      <input type="number" value={h.costBasis} onChange={(e) => updateHolding(i, "costBasis", Number(e.target.value))} placeholder="Cost Basis" className="bg-gray-600 border border-gray-500 rounded px-2 py-1 text-white text-xs" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white transition disabled:opacity-50" style={{ backgroundColor: "hsl(120deg, 70%, 45%)" }}>
              {loading ? "Analyzing..." : "Generate Portfolio Summary"}
            </button>
          </div>

          <div>
            {output ? (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-200">Portfolio Analysis</h2>
                  <button onClick={() => navigator.clipboard.writeText(output)} className="text-xs px-3 py-1 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition">📋 Copy</button>
                </div>
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">{output}</pre>
              </div>
            ) : (
              <div className="bg-gray-800/40 border border-dashed border-gray-700 rounded-2xl p-12 flex items-center justify-center">
                <p className="text-gray-500 text-center">Your portfolio analysis will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
