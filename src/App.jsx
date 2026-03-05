import { useState } from "react";
import CounterDisplay from "./components/CounterDisplay";
import ControlButtons from "./components/ControlButtons";
import StepControl from "./components/StepControl";
import HistoryLog from "./components/HistoryLog";
import "./App.css";

function App() {
  // ─────────────────────────────────────────────────────────
  // STATE — managed in the parent, NOT in child components
  // ─────────────────────────────────────────────────────────
  const [count, setCount] = useState(0);          // the counter value
  const [step, setStep] = useState(1);            // how much to change by
  const [history, setHistory] = useState([]);     // log of operations
  const [isAnimating, setIsAnimating] = useState(false); // for pulse animation

  // Helper: triggers a brief animation on the counter card
  const pulse = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 350);
  };

  // ─────────────────────────────────────────────────────────
  // HANDLERS — these update state; passed down as props
  // ─────────────────────────────────────────────────────────
  const handleIncrement = () => {
    const newCount = count + step;
    setCount(newCount);
    setHistory((prev) => [
      ...prev,
      { action: "increment", value: step, result: newCount },
    ]);
    pulse();
  };

  const handleDecrement = () => {
    const newCount = count - step;
    setCount(newCount);
    setHistory((prev) => [
      ...prev,
      { action: "decrement", value: -step, result: newCount },
    ]);
    pulse();
  };

  const handleReset = () => {
    setCount(0);
    setHistory((prev) => [
      ...prev,
      { action: "reset", value: 0, result: 0 },
    ]);
    pulse();
  };

  const handleStepChange = (newStep) => {
    setStep(newStep);
  };

  // ─────────────────────────────────────────────────────────
  // RENDER — passes state values and handlers as PROPS
  // ─────────────────────────────────────────────────────────
  return (
    <div className="app">
      {/* ── Background decoration ── */}
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-orb orb-3" />

      {/* ── Header ── */}
      <header className="app-header">

        <h1 className="app-title">Counter App</h1>

      </header>

      {/* ── Main Counter Card ── */}
      <main className="app-main">
        <div className={`counter-card ${isAnimating ? "pulse" : ""}`}>

          {/* Child 1 — CounterDisplay receives count & label as PROPS */}
          <CounterDisplay count={count} label="Current Count" />

          <div className="divider" />

          {/* Child 2 — StepControl receives step & change callback as PROPS */}
          <StepControl step={step} onStepChange={handleStepChange} />

          {/* Child 3 — ControlButtons receives three callback PROPS + step */}
          <ControlButtons
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
            onReset={handleReset}
            step={step}
          />
        </div>

        {/* Child 4 — HistoryLog receives history array as a PROP */}
        <HistoryLog history={history} />
      </main>


    </div>
  );
}

export default App;
