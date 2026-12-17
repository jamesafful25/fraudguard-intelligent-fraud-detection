
function ModelOverview() {
    return (
        <section className="dashboard-panel">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="dashboard-panel-title">
                        Model Overview
                    </h2>

                    <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                        FraudGuard Random Forest Baseline
                    </p>
                </div>

                <span className="inline-flex w-fit items-center rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                    Evaluation Completed
                </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-4">
                    <p className="text-xs font-medium text-[var(--color-text-secondary)]">
                        Algorithm
                    </p>
                    <p className="mt-2 text-base font-bold text-[var(--color-text-primary)]">
                        Random Forest
                    </p>
                </div>

                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-4">
                    <p className="text-xs font-medium text-[var(--color-text-secondary)]">
                        Classification Threshold
                    </p>
                    <p className="mt-2 text-base font-bold text-[var(--color-text-primary)]">
                        50.00%
                    </p>
                </div>

                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-4">
                    <p className="text-xs font-medium text-[var(--color-text-secondary)]">
                        Number of Estimators
                    </p>
                    <p className="mt-2 text-base font-bold text-[var(--color-text-primary)]">
                        100 Trees
                    </p>
                </div>
            </div>
        </section>
    )
}

export default ModelOverview
