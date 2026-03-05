// CounterDisplay.jsx
// This is a CHILD component that receives data via PROPS
// It has NO state of its own — it just displays what the parent passes in

const CounterDisplay = ({ count, label }) => {
  // 'count' and 'label' are PROPS passed down from the parent component
  const isNegative = count < 0;
  const isPositive = count > 0;

  return (
    <div className="counter-display">
      <p className="counter-label">{label}</p>
      <div
        className={`counter-value ${
          isNegative ? "negative" : isPositive ? "positive" : "zero"
        }`}
      >
        {count}
      </div>
      <p className="counter-hint">
        {count === 0
          ? "Start counting!"
          : count > 0
          ? `${count} above zero`
          : `${Math.abs(count)} below zero`}
      </p>
    </div>
  );
};

export default CounterDisplay;
