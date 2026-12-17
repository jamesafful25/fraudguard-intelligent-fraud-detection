
function FraudSummaryReport({ data }) {
    const statistics = data || {}

    const formatNumber = (value) =>
        Number(value || 0).toLocaleString('en-US')

    const formatCurrency = (value) =>
        `₵${formatNumber(Number(value || 0).toFixed(2))}`

    const total = statistics.total_transactions || 0

    const metrics = [
        {
            label: 'Total Transactions',
            value: formatNumber(total),
            background: 'var(--color-card-blue)',
            accent: 'var(--color-blue)'
        },
        {
            label: 'Classified Transactions',
            value: formatNumber(statistics.classified_transactions),
            background: 'var(--color-card-teal)',
            accent: 'var(--color-teal)'
        },
        {
            label: 'Fraudulent Transactions',
            value: formatNumber(statistics.fraudulent_transactions),
            background: 'var(--color-card-purple)',
            accent: 'var(--color-purple)'
        },
        {
            label: 'Legitimate Transactions',
            value: formatNumber(statistics.legitimate_transactions),
            background: 'var(--color-card-amber)',
            accent: 'var(--color-amber)'
        },
        {
            label: 'Unclassified Transactions',
            value: formatNumber(statistics.unclassified_transactions),
            background: 'var(--color-surface-secondary)',
            accent: 'var(--color-text-secondary)'
        },
        {
            label: 'Fraud Rate',
            value: `${Number(statistics.fraud_rate || 0).toFixed(2)}%`,
            background: 'var(--color-card-purple)',
            accent: 'var(--color-purple)'
        },
        {
            label: 'Total Transaction Value',
            value: formatCurrency(statistics.total_transaction_value),
            background: 'var(--color-card-blue)',
            accent: 'var(--color-blue)'
        },
        {
            label: 'Average Transaction Value',
            value: formatCurrency(statistics.average_transaction_value),
            background: 'var(--color-card-teal)',
            accent: 'var(--color-teal)'
        },
        {
            label: 'Fraudulent Transaction Value',
            value: formatCurrency(statistics.fraudulent_transaction_value),
            background: 'var(--color-card-amber)',
            accent: 'var(--color-amber)'
        }
    ]

    return (
        <section className="dashboard-panel">
            <div className="mb-5">
                <h2 className="dashboard-panel-title">
                    Fraud Summary Report
                </h2>
                <p className="dashboard-panel-description">
                    Overview of transaction classifications, fraud exposure and transaction values.
                </p>
            </div>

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
                    </div>
                ))}
            </div>

            <p className="mt-5 text-xs text-[var(--color-text-muted)]">
                Fraud rate is calculated using classified transactions only.
                Classification counts include all recorded transactions.
            </p>
        </section>
    )
}

export default FraudSummaryReport
