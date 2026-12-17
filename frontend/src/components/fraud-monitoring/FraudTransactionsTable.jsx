
import { Eye, ShieldAlert } from 'lucide-react'

function FraudTransactionsTable({ transactions = [], onViewDetails }) {

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-GH', {
            style: 'currency',
            currency: 'GHS',
            minimumFractionDigits: 2
        }).format(amount || 0)
    }

    const formatDate = (date) => {
        if (!date) return 'N/A'

        return new Date(date).toLocaleString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const getRiskLevel = (probability) => {
        if (probability >= 0.40) return 'High'
        if (probability >= 0.20) return 'Moderate'
        return 'Low'
    }

    return (
        <section className="dashboard-panel mt-6">

            <div className="flex items-center gap-3">
                <div className="fraud-filter-heading-icon">
                    <ShieldAlert size={20} />
                </div>

                <div>
                    <h2 className="dashboard-panel-title">
                        Fraudulent Transactions
                    </h2>

                    <p className="dashboard-panel-description">
                        Review and investigate transactions classified as fraudulent.
                    </p>
                </div>
            </div>

            <div className="fraud-table-container mt-6">

                <table className="fraud-transactions-table">

                    <thead>
                        <tr>
                            <th>Transaction ID</th>
                            <th>Transaction Type</th>
                            <th>Amount</th>
                            <th>Fraud Probability</th>
                            <th>Risk Level</th>
                            <th>Transaction Step</th>
                            <th>Date Detected</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {transactions.length === 0 ? (
                            <tr>
                                <td colSpan="8">
                                    <div className="fraud-table-empty">
                                        <ShieldAlert size={30} />

                                        <h3>No Fraudulent Transactions</h3>

                                        <p>
                                            No transactions matching your selected
                                            filters have been classified as fraudulent.
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            transactions.map((transaction) => {

                                const probability =
                                    transaction.prediction?.fraud_probability || 0

                                const riskLevel = getRiskLevel(probability)

                                return (
                                    <tr key={transaction.id}>

                                        <td className="font-semibold">
                                            #{transaction.id}
                                        </td>

                                        <td>
                                            {transaction.transaction_type?.replace(
                                                '_',
                                                ' '
                                            )}
                                        </td>

                                        <td className="font-semibold">
                                            {formatCurrency(transaction.amount)}
                                        </td>

                                        <td>
                                            {(probability * 100).toFixed(2)}%
                                        </td>

                                        <td>
                                            <span className={`fraud-risk-badge fraud-risk-${riskLevel.toLowerCase()}`}>
                                                {riskLevel}
                                            </span>
                                        </td>

                                        <td>
                                            {transaction.step}
                                        </td>

                                        <td>
                                            {formatDate(
                                                transaction.prediction?.created_at
                                            )}
                                        </td>

                                        <td>
                                            <button
                                                type="button"
                                                className="fraud-table-view-button"
                                                onClick={() =>
                                                    onViewDetails?.(transaction)
                                                }
                                                title="View transaction details"
                                            >
                                                <Eye size={16} />
                                                View
                                            </button>
                                        </td>

                                    </tr>
                                )
                            })
                        )}

                    </tbody>

                </table>

            </div>

        </section>
    )
}

export default FraudTransactionsTable
