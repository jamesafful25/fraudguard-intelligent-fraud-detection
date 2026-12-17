
function ModelEvaluationSummary() {
    return (
        <section className="dashboard-panel">
            <div>
                <h2 className="dashboard-panel-title">
                    Model Evaluation Summary
                </h2>

                <p className="dashboard-panel-description mt-1">
                    Interpretation of FraudGuard's recorded performance metrics.
                </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-5">
                    <h3 className="text-sm font-bold text-[var(--color-text-primary)]">
                        Fraud Detection Capability
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                        The recall of 99.63% indicates that the model detected
                        nearly all actual fraudulent transactions in the
                        evaluation data. This is important in fraud detection,
                        where missing fraudulent activity can be costly.
                    </p>
                </div>

                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-5">
                    <h3 className="text-sm font-bold text-[var(--color-text-primary)]">
                        Prediction Reliability
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                        Precision of 78.10% indicates that some transactions
                        classified as fraudulent may actually be legitimate.
                        These cases require investigation to manage false
                        positive alerts.
                    </p>
                </div>

                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-5">
                    <h3 className="text-sm font-bold text-[var(--color-text-primary)]">
                        Balance of Performance
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                        The F1-score of 87.56% reflects a strong balance
                        between detecting fraudulent transactions and
                        limiting false positive classifications.
                    </p>
                </div>

                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-5">
                    <h3 className="text-sm font-bold text-[var(--color-text-primary)]">
                        Classification Capability
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                        ROC-AUC of 100.00% and PR-AUC of 98.46% indicate
                        exceptionally strong discrimination in the recorded
                        evaluation results. Independent validation is still
                        important before production deployment.
                    </p>
                </div>
            </div>
        </section>
    )
}

export default ModelEvaluationSummary
