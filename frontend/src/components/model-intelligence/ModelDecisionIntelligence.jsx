
const decisionStages = [
    {
        number: '01',
        title: 'Transaction Information',
        description: 'Seven input fields capture transaction details, account identifiers and account balances.',
        details: 'Step, transaction type, amount, origin account, origin balance, destination account and destination balance.',
        icon: 'database'
    },
    {
        number: '02',
        title: 'Random Forest Processing',
        description: 'The trained FraudGuard Random Forest model evaluates the transaction using its learned patterns.',
        details: '100 decision trees · Saved Random Forest model · Engineered and transformed features.',
        icon: 'brain'
    },
    {
        number: '03',
        title: 'Fraud Probability',
        description: 'The model produces a probability score representing its estimated likelihood of fraud.',
        details: 'Output: a probability between 0% and 100%.',
        icon: 'chart'
    },
    {
        number: '04',
        title: 'Classification Decision',
        description: 'The probability is compared with the model classification threshold.',
        details: 'Below 50%: LEGITIMATE · 50% or above: FRAUD.',
        icon: 'scale'
    }
]

function ModelDecisionIntelligence() {
    return (
        <section className="dashboard-panel">
            <div className="mb-6">
                <h2 className="dashboard-panel-title">
                    Model Decision Intelligence
                </h2>

                <p className="dashboard-panel-description">
                    Understand how FraudGuard processes transaction
                    information and generates fraud classifications.
                </p>
            </div>

            <div className="space-y-4">
                {decisionStages.map((stage, index) => (
                    <div key={stage.number}>
                        <article className="flex gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-5">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-card-purple)] text-sm font-extrabold text-[var(--color-purple)]">
                                {stage.number}
                            </div>

                            <div className="min-w-0 flex-1">
                                <h3 className="mb-2 text-sm font-bold text-[var(--color-text-primary)]">
                                    {stage.title}
                                </h3>

                                <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                                    {stage.description}
                                </p>

                                <p className="mt-3 rounded-lg bg-[var(--color-surface)] p-3 text-xs font-medium leading-relaxed text-[var(--color-purple)]">
                                    {stage.details}
                                </p>
                            </div>
                        </article>

                        {index < decisionStages.length - 1 && (
                            <div className="flex justify-center py-2">
                                <span className="text-xl font-bold text-[var(--color-purple)]">
                                    ↓
                                </span>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-5">
                    <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-text-secondary)]">
                        Classification Threshold
                    </p>

                    <p className="mt-2 text-3xl font-extrabold text-[var(--color-purple)]">
                        50%
                    </p>

                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                        The probability boundary used to determine the
                        final FRAUD or LEGITIMATE classification.
                    </p>
                </div>

                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-5">
                    <p className="text-xs font-bold uppercase tracking-wide text-[var(--color-text-secondary)]">
                        Model Algorithm
                    </p>

                    <p className="mt-2 text-xl font-extrabold text-[var(--color-purple)]">
                        Random Forest
                    </p>

                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                        An ensemble learning algorithm that combines
                        predictions from multiple decision trees.
                    </p>
                </div>
            </div>

            <div className="mt-5 rounded-xl border border-[var(--color-border)] p-5">
                <h3 className="mb-3 text-sm font-bold text-[var(--color-text-primary)]">
                    Fraud Risk Categories
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-lg bg-[var(--color-card-blue)] p-4">
                        <p className="text-sm font-bold text-[var(--color-blue)]">
                            Low Risk
                        </p>
                        <p className="mt-1 text-lg font-extrabold text-[var(--color-text-primary)]">
                            Below 20%
                        </p>
                    </div>

                    <div className="rounded-lg bg-[var(--color-card-amber)] p-4">
                        <p className="text-sm font-bold text-[var(--color-amber)]">
                            Moderate Risk
                        </p>
                        <p className="mt-1 text-lg font-extrabold text-[var(--color-text-primary)]">
                            20% – 39.99%
                        </p>
                    </div>

                    <div className="rounded-lg bg-[var(--color-card-purple)] p-4">
                        <p className="text-sm font-bold text-[var(--color-purple)]">
                            High Risk
                        </p>
                        <p className="mt-1 text-lg font-extrabold text-[var(--color-text-primary)]">
                            40% and above
                        </p>
                    </div>
                </div>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                Risk categories are probability-based indicators.
                They do not change the model's 50% classification threshold.
            </p>
        </section>
    )
}

export default ModelDecisionIntelligence
