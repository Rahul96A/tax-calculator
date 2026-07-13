import { Calculator } from '../components/Calculator';

export default function Home() {
  return (
    <main>
      <header className="masthead">
        <div className="brand">
          <span className="mark">▦</span>
          <span className="wordmark">Take-Home</span>
        </div>
        <p className="tagline">
          What you actually keep — in any state, at a glance.
        </p>
      </header>

      <section className="hero">
        <h1>
          Enter your salary.
          <br />
          <span className="accent">See where every dollar goes.</span>
        </h1>
        <p className="lede">
          A plain-language income tax estimate for all 50 states and DC. No sign-up,
          no jargon — just move the numbers and watch your paycheck update.
        </p>
      </section>

      <Calculator />

      <footer className="foot">
        <p>
          Estimates only, not tax advice. Uses 2025 federal brackets, FICA, and
          state income tax rates (Tax Foundation). Local taxes, credits, and
          special surtaxes aren't included. Married-filing-jointly figures double
          single-filer brackets where a state doesn't publish separate ones.
        </p>
      </footer>
    </main>
  );
}
