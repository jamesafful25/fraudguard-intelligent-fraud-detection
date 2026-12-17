
function TransactionReport({ data }) {
    const transactions = data?.items || []

    const formatNumber = (value) =>
        Number(value || 0).toLocaleString('en-US')

    const formatCurrency = (value) =>
        `₵${formatNumber(value)}`

    const formatDate = (value) => {
        if (!value) return '—'

        return new Date(value).toLocaleString()
    }

    return (
        <section className="dashboard-panel">
            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                    <h2 className="dashboard-panel-title">
                        Transaction Report
                    </h2>

                    <p className="dashboard-panel-description">
                        Complete register of recorded transactions and their model classifications.
                    </p>
                </div>

                <div className="rounded-lg bg-[var(--color-card-blue)] px-4 py-2">
                    <p className="text-xs font-semibold text-[var(--color-text-secondary)]">
                        Total Records
                    </p>
                    <p className="text-xl font-extrabold text-[var(--color-blue)]">
                        {formatNumber(data?.total ?? transactions.length)}
                    </p>
                </div>
            </div>

            {transactions.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[var(--color-border)] p-10 text-center">
                    <p className="font-semibold text-[var(--color-text-primary)]">
                        No transactions available
                    </p>
                    <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                        Transaction records will appear here when available.
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[1500px] text-left text-xs">
                        <thead>
                            <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-secondary)] text-[var(--color-text-secondary)]">
                                {[
                                    'ID',
                                    'Step',
                                    'Type',
                                    'Amount',
                                    'Origin Account',
                                    'Destination Account',
                                    'Origin Balance',
                                    'Destination Balance',
                                    'Classification',
                                    'Fraud Probability',
                                    'Threshold',
                                    'Model',
                                    'Transaction Date'
                                ].map((heading) => (
                                    <th key={heading} className="px-3 py-3 font-semibold whitespace-nowrap">
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {transactions.map((transaction) => {
                                const prediction = transaction.prediction

                                const classification =
                                    prediction?.prediction || 'UNCLASSIFIED'

                                return (
                                    <tr
                                        key={transaction.id}
                                        className="border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-surface-secondary)]"
                                    >
                                        <td className="px-3 py-3 font-semibold">
                                            #{transaction.id}
                                        </td>

                                        <td className="px-3 py-3">
                                            {transaction.step}
                                        </td>

                                        <td className="px-3 py-3">
                                            {transaction.transaction_type}
                                        </td>

                                        <td className="px-3 py-3 whitespace-nowrap">
                                            {formatCurrency(transaction.amount)}
                                        </td>

                                        <td className="px-3 py-3">
                                            {transaction.origin_account}
                                        </td>

                                        <td className="px-3 py-3">
                                            {transaction.destination_account}
                                        </td>

                                        <td className="px-3 py-3 whitespace-nowrap">
                                            {formatCurrency(transaction.old_balance_origin)}
                                        </td>

                                        <td className="px-3 py-3 whitespace-nowrap">
                                            {formatCurrency(transaction.old_balance_destination)}
                                        </td>

                                        <td className="px-3 py-3">
                                            <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${classification === 'FRAUD'
                                                    ? 'bg-red-100 text-red-700'
                                                    : classification === 'LEGITIMATE'
                                                        ? 'bg-teal-100 text-teal-700'
                                                        : 'bg-slate-100 text-slate-600'
                                                }`}>
                                                {classification}
                                            </span>
                                        </td>

                                        <td className="px-3 py-3 whitespace-nowrap">
                                            {prediction
                                                ? `${(prediction.fraud_probability * 100).toFixed(2)}%`
                                                : '—'}
                                        </td>

                                        <td className="px-3 py-3 whitespace-nowrap">
                                            {prediction
                                                ? `${(prediction.threshold * 100).toFixed(2)}%`
                                                : '—'}
                                        </td>

                                        <td className="px-3 py-3">
                                            {prediction?.model_name || '—'}
                                        </td>

                                        <td className="px-3 py-3 whitespace-nowrap">
                                            {formatDate(transaction.created_at)}
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            )}

            <p className="mt-4 text-xs text-[var(--color-text-muted)]">
                Unclassified transactions have no associated model prediction.
                Fraud probability and threshold are displayed as percentages.
            </p>
        </section>
    )
}

export default TransactionReport
