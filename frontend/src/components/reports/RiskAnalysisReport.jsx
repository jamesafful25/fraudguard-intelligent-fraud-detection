
function RiskAnalysisReport({ data }) {
    const fraudTrends = data?.fraudTrends?.trends || []
    const riskDistribution = data?.riskDistribution?.risk_distribution || {}
    const transactionTypes = data?.fraudByType?.analytics || []
    const probability = data?.fraudProbability || {}
    const probabilityDistribution = probability.probability_distribution || {}

    const formatNumber = (value) =>
        Number(value || 0).toLocaleString('en-US')

    const formatCurrency = (value) =>
        `₵${formatNumber(value)}`

    const formatPercentage = (value) =>
        `${Number(value || 0).toFixed(2)}%`

    const riskCategories = [
        {
            label: 'Low Risk',
            key: 'low_risk',
            background: 'var(--color-card-teal)',
            accent: 'var(--color-teal)'
        },
        {
            label: 'Moderate Risk',
            key: 'moderate_risk',
            background: 'var(--color-card-amber)',
            accent: 'var(--color-amber)'
        },
        {
            label: 'High Risk',
            key: 'high_risk',
            background: 'var(--color-card-purple)',
            accent: 'var(--color-purple)'
        }
    ]

    const probabilityMetrics = [
        {
            label: 'Average Fraud Probability',
            value: formatPercentage(
                (probability.average_fraud_probability || 0) * 100
            ),
            background: 'var(--color-card-blue)',
            accent: 'var(--color-blue)'
        },
        {
            label: 'Highest Fraud Probability',
            value: formatPercentage(
                (probability.highest_fraud_probability || 0) * 100
            ),
            background: 'var(--color-card-purple)',
            accent: 'var(--color-purple)'
        },
        {
            label: 'Lowest Fraud Probability',
            value: formatPercentage(
                (probability.lowest_fraud_probability || 0) * 100
            ),
            background: 'var(--color-card-teal)',
            accent: 'var(--color-teal)'
        }
    ]

    return (
        <section className="dashboard-panel">
            <div className="mb-6">
                <h2 className="dashboard-panel-title">
                    Risk Analysis Report
                </h2>

                <p className="dashboard-panel-description">
                    Analysis of fraud trends, transaction risk categories,
                    transaction types and model-generated fraud probabilities.
                </p>
            </div>

            {/* Risk Distribution */}
            <div className="mb-8">
                <h3 className="mb-4 text-sm font-bold text-[var(--color-text-primary)]">
                    Risk Distribution
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {riskCategories.map((category) => {
                        const metric = riskDistribution[category.key] || {}

                        return (
                            <div
                                key={category.key}
                                className="rounded-xl border border-[var(--color-border)] p-5"
                                style={{ backgroundColor: category.background }}
                            >
                                <p className="text-xs font-semibold text-[var(--color-text-secondary)]">
                                    {category.label}
                                </p>

                                <p
                                    className="mt-3 text-2xl font-extrabold"
                                    style={{ color: category.accent }}
                                >
                                    {formatNumber(metric.count)}
                                </p>

                                <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                                    {formatPercentage(metric.percentage)} of classified transactions
                                </p>
                            </div>
                        )
                    })}
                </div>

                <p className="mt-3 text-xs text-[var(--color-text-muted)]">
                    Risk distribution is based on classified predictions only.
                    Low risk is below 20%, moderate risk is 20% to below 40%,
                    and high risk is 40% or above.
                </p>
            </div>

            {/* Fraud Probability */}
            <div className="mb-8">
                <h3 className="mb-4 text-sm font-bold text-[var(--color-text-primary)]">
                    Fraud Probability Analysis
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {probabilityMetrics.map((metric) => (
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

                <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[500px] text-left text-xs">
                        <thead>
                            <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-secondary)]">
                                <th className="px-4 py-3 font-semibold">Probability Range</th>
                                <th className="px-4 py-3 font-semibold text-right">Transactions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {[
                                ['Below 25%', 'below_25_percent'],
                                ['25% to below 50%', '25_to_below_50_percent'],
                                ['50% to below 75%', '50_to_below_75_percent'],
                                ['75% to 100%', '75_to_100_percent']
                            ].map(([label, key]) => (
                                <tr
                                    key={key}
                                    className="border-b border-[var(--color-border)] last:border-0"
                                >
                                    <td className="px-4 py-3">{label}</td>
                                    <td className="px-4 py-3 text-right font-semibold">
                                        {formatNumber(probabilityDistribution[key])}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <p className="mt-3 text-xs text-[var(--color-text-muted)]">
                    Probability ranges describe the distribution of model-generated
                    probabilities. They are separate from the model's 50% classification threshold.
                </p>
            </div>

            {/* Fraud by Transaction Type */}
            <div className="mb-8">
                <h3 className="mb-4 text-sm font-bold text-[var(--color-text-primary)]">
                    Fraud Analysis by Transaction Type
                </h3>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[650px] text-left text-xs">
                        <thead>
                            <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-secondary)]">
                                {[
                                    'Transaction Type',
                                    'Total Transactions',
                                    'Fraudulent',
                                    'Legitimate',
                                    'Fraud Rate',
                                    'Fraudulent Value'
                                ].map((heading) => (
                                    <th key={heading} className="px-4 py-3 font-semibold whitespace-nowrap">
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {transactionTypes.length > 0 ? (
                                transactionTypes.map((item) => (
                                    <tr
                                        key={item.transaction_type}
                                        className="border-b border-[var(--color-border)] last:border-0"
                                    >
                                        <td className="px-4 py-3 font-semibold">
                                            {item.transaction_type}
                                        </td>
                                        <td className="px-4 py-3">
                                            {formatNumber(item.total_transactions)}
                                        </td>
                                        <td className="px-4 py-3">
                                            {formatNumber(item.fraudulent_transactions)}
                                        </td>
                                        <td className="px-4 py-3">
                                            {formatNumber(item.legitimate_transactions)}
                                        </td>
                                        <td className="px-4 py-3">
                                            {formatPercentage(item.fraud_rate)}
                                        </td>
                                        <td className="px-4 py-3 whitespace-nowrap">
                                            {formatCurrency(item.fraudulent_transaction_value)}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-4 py-6 text-center text-[var(--color-text-secondary)]">
                                        No transaction-type analytics available.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Fraud Trends */}
            <div>
                <h3 className="mb-4 text-sm font-bold text-[var(--color-text-primary)]">
                    Fraud Trends by Transaction Period
                </h3>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[650px] text-left text-xs">
                        <thead>
                            <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-secondary)]">
                                {[
                                    'Transaction Period (Step)',
                                    'Total Transactions',
                                    'Classified',
                                    'Fraudulent',
                                    'Legitimate',
                                    'Unclassified',
                                    'Fraud Rate',
                                    'Fraudulent Value'
                                ].map((heading) => (
                                    <th key={heading} className="px-3 py-3 font-semibold whitespace-nowrap">
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {fraudTrends.length > 0 ? (
                                fraudTrends.map((item) => (
                                    <tr
                                        key={item.step}
                                        className="border-b border-[var(--color-border)] last:border-0"
                                    >
                                        <td className="px-3 py-3 font-semibold">
                                            {item.step}
                                        </td>
                                        <td className="px-3 py-3">
                                            {formatNumber(item.total_transactions)}
                                        </td>
                                        <td className="px-3 py-3">
                                            {formatNumber(item.classified_transactions)}
                                        </td>
                                        <td className="px-3 py-3">
                                            {formatNumber(item.fraudulent_transactions)}
                                        </td>
                                        <td className="px-3 py-3">
                                            {formatNumber(item.legitimate_transactions)}
                                        </td>
                                        <td className="px-3 py-3">
                                            {formatNumber(item.unclassified_transactions)}
                                        </td>
                                        <td className="px-3 py-3">
                                            {formatPercentage(item.fraud_rate)}
                                        </td>
                                        <td className="px-3 py-3 whitespace-nowrap">
                                            {formatCurrency(item.fraudulent_transaction_value)}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" className="px-4 py-6 text-center text-[var(--color-text-secondary)]">
                                        No fraud trend data available.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <p className="mt-3 text-xs text-[var(--color-text-muted)]">
                    Fraud rate is calculated using classified transactions only.
                    Unclassified transactions are excluded from the denominator.
                </p>
            </div>
        </section>
    )
}

export default RiskAnalysisReport
