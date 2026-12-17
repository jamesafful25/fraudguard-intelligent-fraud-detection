
function ModelPerformanceReport() {
    const metrics = [
        {
            label: 'Precision',
            value: '78.10%',
            description: 'Proportion of predicted fraud cases that were actually fraudulent.',
            background: 'var(--color-card-blue)',
            accent: 'var(--color-blue)'
        },
        {
            label: 'Recall',
            value: '99.63%',
            description: 'Proportion of actual fraud cases detected by the model.',
            background: 'var(--color-card-teal)',
            accent: 'var(--color-teal)'
        },
        {
            label: 'F1-Score',
            value: '87.56%',
            description: 'Harmonic balance between precision and recall.',
            background: 'var(--color-card-purple)',
            accent: 'var(--color-purple)'
        },
        {
            label: 'ROC-AUC',
            value: '100.00%',
            description: 'Ability of the model to distinguish between classes.',
            background: 'var(--color-card-amber)',
            accent: 'var(--color-amber)'
        },
        {
            label: 'PR-AUC',
            value: '98.46%',
            description: 'Area under the precision-recall curve.',
            background: 'var(--color-card-blue)',
            accent: 'var(--color-blue)'
        }
    ]

    const matrix = [
        {
            actual: 'Legitimate',
            tn: '392,352',
            fp: '78'
        },
        {
            actual: 'Fraudulent',
            tn: '0',
            fp: '244'
        }
    ]

    return (
        <section className="dashboard-panel">
            <div className="mb-6">
                <h2 className="dashboard-panel-title">
                    Model Performance Report
                </h2>

                <p className="dashboard-panel-description">
                    Evaluation metrics and validation results for the FraudGuard detection model.
                </p>
            </div>

            {/* Model Overview */}
            <div className="mb-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-5">
                <h3 className="mb-4 text-sm font-bold text-[var(--color-text-primary)]">
                    Model Overview
                </h3>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    <div>
                        <p className="text-xs text-[var(--color-text-secondary)]">
                            Model Name
                        </p>
                        <p className="mt-1 font-bold text-[var(--color-text-primary)]">
                            FraudGuard Random Forest Baseline
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-[var(--color-text-secondary)]">
                            Algorithm
                        </p>
                        <p className="mt-1 font-bold text-[var(--color-text-primary)]">
                            Random Forest Classifier
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-[var(--color-text-secondary)]">
                            Classification Threshold
                        </p>
                        <p className="mt-1 font-bold text-[var(--color-text-primary)]">
                            50.00%
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-[var(--color-text-secondary)]">
                            Number of Estimators
                        </p>
                        <p className="mt-1 font-bold text-[var(--color-text-primary)]">
                            100 Trees
                        </p>
                    </div>
                </div>
            </div>

            {/* Performance Metrics */}
            <div className="mb-8">
                <h3 className="mb-4 text-sm font-bold text-[var(--color-text-primary)]">
                    Performance Metrics
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {metrics.map((metric) => (
                        <div
                            key={metric.label}
                            className="rounded-xl border border-[var(--color-border)] p-5"
                            style={{ backgroundColor: metric.background }}
                        >
                            <p className="text-xs font-semibold text-[var(--color-text-secondary)]">
                                {metric.label}
                            </p>

                            <p
                                className="mt-3 text-2xl font-extrabold"
                                style={{ color: metric.accent }}
                            >
                                {metric.value}
                            </p>

                            <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                                {metric.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Confusion Matrix */}
            <div>
                <h3 className="mb-2 text-sm font-bold text-[var(--color-text-primary)]">
                    Confusion Matrix
                </h3>

                <p className="mb-4 text-xs text-[var(--color-text-secondary)]">
                    Baseline Random Forest validation results.
                </p>

                <div className="overflow-x-auto">
                    <table className="w-full max-w-2xl text-center text-sm">
                        <thead>
                            <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-secondary)]">
                                <th className="px-4 py-3 text-left">Actual Class</th>
                                <th className="px-4 py-3">Predicted Legitimate</th>
                                <th className="px-4 py-3">Predicted Fraud</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr className="border-b border-[var(--color-border)]">
                                <td className="px-4 py-4 text-left font-semibold">
                                    Legitimate
                                </td>
                                <td className="bg-[var(--color-card-teal)] px-4 py-4 font-extrabold text-[var(--color-teal)]">
                                    392,352
                                </td>
                                <td className="bg-[var(--color-card-amber)] px-4 py-4 font-extrabold text-[var(--color-amber)]">
                                    78
                                </td>
                            </tr>

                            <tr className="border-b border-[var(--color-border)]">
                                <td className="px-4 py-4 text-left font-semibold">
                                    Fraudulent
                                </td>
                                <td className="bg-[var(--color-card-purple)] px-4 py-4 font-extrabold text-[var(--color-purple)]">
                                    0
                                </td>
                                <td className="bg-[var(--color-card-blue)] px-4 py-4 font-extrabold text-[var(--color-blue)]">
                                    244
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="mt-4 rounded-lg bg-[var(--color-surface-secondary)] p-4">
                    <p className="text-xs font-semibold text-[var(--color-text-secondary)]">
                        Total validation observations
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-[var(--color-text-primary)]">
                        392,674
                    </p>
                </div>
            </div>

            <p className="mt-5 text-xs text-[var(--color-text-muted)]">
                Performance metrics and confusion matrix are from separate evaluation contexts.
                They should not be interpreted as measurements from the same sample.
            </p>
        </section>
    )
}

export default ModelPerformanceReport
