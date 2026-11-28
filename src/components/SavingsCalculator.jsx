import { useState } from "react";
import background from "../assets/home/savings-background.png";

export default function SavingsCalculator() {
  const [monthly, setMonthly] = useState("10000");
  const [months, setMonths] = useState("24");
  const [rate, setRate] = useState("7000");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const barCount = Math.min(result?.months ?? 24, 24);

  function calculate(event) {
    event.preventDefault();
    const contribution = Number(monthly) * Number(months);
    if (!Number.isSafeInteger(contribution) || !Number.isFinite(Number(rate))) {
      setResult(null);
      setError("Please enter smaller values for the estimate.");
      return;
    }
    setError("");
    setResult({ contribution, grams: contribution / Number(rate), rate: Number(rate), months: Number(months) });
  }

  return (
    <section className="home-section" id="gold-plans">
      <div className="home-container savings-card">
        <form className="savings-form" onSubmit={calculate}>
          <span className="eyebrow">BUILD YOUR ELEGANT FUTURE</span>
          <h2>Your golden future,<br /><em>calculated beautifully.</em></h2>
          <p>Adjust your contribution and explore different gold-rate scenarios.</p>
          <label>Monthly contribution (₹)<input type="number" min="1" required value={monthly} onChange={(event) => { setMonthly(event.target.value); setResult(null); setError(""); }} /></label>
          <div className="savings-fields">
            <label>Duration (months)<input type="number" min="1" required value={months} onChange={(event) => { setMonths(event.target.value); setResult(null); setError(""); }} /></label>
            <label>Gold rate (₹/gram)<input type="number" min="1" required value={rate} onChange={(event) => { setRate(event.target.value); setResult(null); setError(""); }} /></label>
          </div>
          <button className="primary-button" type="submit">Calculate My Savings <span aria-hidden="true">→</span></button>
          {error && <p className="preview-notice" role="status">{error}</p>}
        </form>
        <div className="savings-result" style={{ "--savings-background": `url(${background})` }}>
          <span className="eyebrow">YOUR GOLDEN OUTLOOK</span>
          <h3>An idea of what<br />could grow.</h3>
          <div className="savings-stats" role="status">
            <div><span>YOUR CONTRIBUTIONS</span><strong>{result ? `₹${result.contribution.toLocaleString("en-IN")}` : "—"}</strong></div>
            <div><span>ASSUMED GOLD RATE</span><strong>{result ? `₹${result.rate.toLocaleString("en-IN")} /g` : "—"}</strong></div>
            <div><span>ESTIMATED GOLD</span><strong>{result ? `${result.grams.toFixed(2)} grams` : "—"}</strong></div>
          </div>
          <div className="savings-chart" aria-hidden="true">
            <span>{result ? `${result.months} month illustration` : "Illustration"}</span>
            <div className="gold-bars">{Array.from({ length: barCount }, (_, i) => <span key={i} style={{ height: `${((i + 1) / barCount) * 100}%` }} />)}</div>
            <div className="savings-chart-labels"><span>First contribution</span><span>Final contribution</span></div>
          </div>
          <small>Illustrative estimate only; gold prices can change.</small>
        </div>
      </div>
    </section>
  );
}
