// ControlButtons.jsx
// This child component receives callback PROPS (functions) from the parent
// When a button is clicked, it calls the prop function to update state in the PARENT

const ControlButtons = ({ onIncrement, onDecrement, onReset, step }) => {
    // onIncrement, onDecrement, onReset — these are PROP functions passed from parent
    // step — a PROP telling us how much to change the count by

    return (
        <div className="control-buttons">
            <button
                className="btn btn-decrement"
                onClick={onDecrement}
                aria-label="Decrement counter"
            >
                <span className="btn-icon">−</span>
                <span className="btn-text">Decrement</span>
                <span className="btn-step">−{step}</span>
            </button>

            <button
                className="btn btn-reset"
                onClick={onReset}
                aria-label="Reset counter"
            >
                <span className="btn-icon">↺</span>
                <span className="btn-text">Reset</span>
            </button>

            <button
                className="btn btn-increment"
                onClick={onIncrement}
                aria-label="Increment counter"
            >
                <span className="btn-icon">+</span>
                <span className="btn-text">Increment</span>
                <span className="btn-step">+{step}</span>
            </button>
        </div>
    );
};

export default ControlButtons;
