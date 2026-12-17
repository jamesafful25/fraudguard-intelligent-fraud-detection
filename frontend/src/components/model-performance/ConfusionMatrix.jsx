
function ConfusionMatrix() {
    const matrix = [
        {
            label: 'Actual Legitimate',
            values: [
                {
                    title: 'True Negative',
                    value: '392,352',
                    description: 'Correctly identified legitimate',
                    color: 'var(--color-card-blue)',
                },
                {
                    title: 'False Positive',
                    value: '78',
                    description: 'Legitimate flagged as fraud',
                    color: 'var(--color-card-amber)',
                },
            ],
        },
        {
            label: 'Actual Fraud',
            values: [
                {
                    title: 'False Negative',
                    value: '0',
                    description: 'Fraud incorrectly missed',
                    color: 'var(--color-card-amber)',
                },
                {
                    title: 'True Positive',
                    value: '244',
                    description: 'Fraud correctly detected',
                    color: 'var(--color-card-teal)',
                },
            ],
        },
    ]

    return (
        <section className="dashboard-panel">
            <div>
                <h2 className="dashboard-panel-title">
                    Confusion Matrix
                </h2>

                <p className="dashboard-panel-description mt-1">
                    Baseline Random Forest validation results.
                    Total evaluated transactions: 392,674.
                </p>
            </div>

            <div className="mt-6">
                <div className="mb-3 grid grid-cols-2 gap-3">
                    <div className="text-center">
                        <p className="text-xs font-semibold text-[var(--color-text-secondary)]">
                            Predicted Legitimate
                        </p>
                    </div>

                    <div className="text-center">
                        <p className="text-xs font-semibold text-[var(--color-text-secondary)]">
                            Predicted Fraud
                        </p>
                    </div>
                </div>

                <div className="space-y-3">
                    {matrix.map((row) => (
                        <div
                            key={row.label}
                            className="grid grid-cols-2 gap-3"
                        >
                            {row.values.map((cell) => (
                                <div
                                    key={cell.title}
                                    className="rounded-xl border border-[var(--color-border)] p-4 text-center"
                                    style={{ backgroundColor: cell.color }}
                                >
                                    <p className="text-xs font-semibold text-[var(--color-text-secondary)]">
                                        {cell.title}
                                    </p>

                                    <p className="mt-2 text-2xl font-extrabold text-[var(--color-text-primary)]">
                                        {cell.value}
                                    </p>

                                    <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                                        {cell.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                <div className="mt-4 rounded-lg bg-[var(--color-surface-secondary)] p-3">
                    <p className="text-xs text-[var(--color-text-secondary)]">
                        Rows represent actual transaction classes.
                        Columns represent predicted transaction classes.
                    </p>
                </div>
            </div>
        </section>
    )
}

export default ConfusionMatrix
