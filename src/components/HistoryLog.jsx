// HistoryLog.jsx
// Shows a history of counter operations — receives 'history' array via PROPS

const HistoryLog = ({ history }) => {
    if (history.length === 0) return null;

    return (
        <div className="history-log">
            <h3 className="history-title">History</h3>
            <ul className="history-list">
                {[...history].reverse().map((entry, idx) => (
                    <li
                        key={idx}
                        className={`history-item ${entry.action === "increment"
                                ? "inc"
                                : entry.action === "decrement"
                                    ? "dec"
                                    : "rst"
                            }`}
                    >
                        <span className="history-action">{entry.action}</span>
                        <span className="history-value">{entry.value > 0 ? `+${entry.value}` : entry.value}</span>
                        <span className="history-result">→ {entry.result}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default HistoryLog;
