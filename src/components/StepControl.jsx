// StepControl.jsx
// A small child component passed a 'step' prop and an 'onStepChange' callback
// Demonstrates props for configuration / controlling behavior from parent

const StepControl = ({ step, onStepChange }) => {
    const steps = [1, 5, 10];

    return (
        <div className="step-control">
            <p className="step-label">Step Size</p>
            <div className="step-buttons">
                {steps.map((s) => (
                    <button
                        key={s}
                        className={`step-btn ${step === s ? "active" : ""}`}
                        onClick={() => onStepChange(s)}
                    >
                        {s}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default StepControl;
