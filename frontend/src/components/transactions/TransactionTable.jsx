
import { Eye, ArrowUpDown } from 'lucide-react'

function TransactionTable({ transactions = [], onViewDetails }) {

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-GH', {
            style: 'currency',
            currency: 'GHS',
            minimumFractionDigits: 2
        }).format(amount || 0)
    }

    const formatDate = (date) => {
        if (!date) return '—'

        return new Date(date).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        })
    }

    const getClassification = (transaction) => {
        if (!transaction.prediction) {
            return {
                label: 'Unclassified',
                className: 'transaction-status-unclassified'
            }
        }

        if (transaction.prediction.is_fraud) {
            return {
                label: 'Fraudulent',
                className: 'transaction-status-fraud'
            }
        }

        return {
            label: 'Legitimate',
            className: 'transaction-status-legitimate'
        }
    }

    return (
        <section className="dashboard-panel">

            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">

                <div>
                    <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
                        Transaction History
                    </h2>

                    <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                        Review and examine recorded transactions.
                    </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-500">
                    <ArrowUpDown size={16} />
                    Newest first
                </div>

            </div>

            <div className="transaction-table-container">

                <table className="transaction-history-table">

                    <thead>
                        <tr>
                            <th>Transaction ID</th>
                            <th>Type</th>
                            <th>Amount</th>
                            <th>Origin Account</th>
                            <th>Destination Account</th>
                            <th>Classification</th>
                            <th>Fraud Probability</th>
                            <th>Step</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {transactions.length > 0 ? (

                            transactions.map((transaction) => {
                                const classification =
                                    getClassification(transaction)

                                const probability =
                                    transaction.prediction?.fraud_probability

                                return (
                                    <tr key={transaction.id}>

                                        <td className="font-semibold">
                                            #{transaction.id}
                                        </td>

                                        <td>{transaction.transaction_type}</td>

                                        <td className="font-semibold">
                                            {formatCurrency(transaction.amount)}
                                        </td>

                                        <td>
                                            {transaction.origin_account}
                                        </td>

                                        <td>
                                            {transaction.destination_account}
                                        </td>

                                        <td>
                                            <span className={`transaction-status-badge ${classification.className}`}>
                                                {classification.label}
                                            </span>
                                        </td>

                                        <td>
                                            {probability !== undefined && probability !== null
                                                ? `${(Number(probability) * 100).toFixed(2)}%`
                                                : '—'}
                                        </td>

                                        <td>{transaction.step}</td>

                                        <td>{formatDate(transaction.created_at)}</td>

                                        <td>
                                            <button
                                                type="button"
                                                onClick={() => onViewDetails?.(transaction)}
                                                className="transaction-view-button"
                                                title="View transaction details"
                                            >
                                                <Eye size={16} />
                                                View
                                            </button>
                                        </td>

                                    </tr>
                                )
                            })

                        ) : (

                            <tr>
                                <td colSpan="10">
                                    <div className="transaction-table-empty">

                                        <h3>No Transactions Found</h3>

                                        <p>
                                            No transactions match your selected filters.
                                        </p>

                                    </div>
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </section>
    )
}

export default TransactionTable
