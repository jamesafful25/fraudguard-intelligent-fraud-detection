
import { X, ShieldAlert, Activity, Calendar, Wallet } from 'lucide-react'

function TransactionDetailsModal({ transaction, onClose }) {

    if (!transaction) return null

    const prediction = transaction.prediction

    const probability = prediction?.fraud_probability ?? 0

    const getRiskLevel = () => {
        if (probability >= 0.40) return 'High'
        if (probability >= 0.20) return 'Moderate'
        return 'Low'
    }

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

    return (
        <div className="transaction-modal-overlay">

            <div
                className="transaction-details-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="transaction-details-title"
            >

                <div className="transaction-modal-header">

                    <div className="flex items-center gap-3">
                        <div className="fraud-filter-heading-icon">
                            <ShieldAlert size={21} />
                        </div>

                        <div>
                            <h2 id="transaction-details-title">
                                Transaction Investigation
                            </h2>

                            <p>
                                Transaction #{transaction.id}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="transaction-modal-close"
                        onClick={onClose}
                        aria-label="Close transaction details"
                    >
                        <X size={21} />
                    </button>

                </div>

                <div className="transaction-modal-content">

                    <section className="transaction-detail-section">

                        <h3>
                            <Activity size={17} />
                            Transaction Information
                        </h3>

                        <div className="transaction-detail-grid">

                            <div>
                                <span>Transaction ID</span>
                                <strong>#{transaction.id}</strong>
                            </div>

                            <div>
                                <span>Transaction Type</span>
                                <strong>{transaction.transaction_type}</strong>
                            </div>

                            <div>
                                <span>Transaction Amount</span>
                                <strong>
                                    {formatCurrency(transaction.amount)}
                                </strong>
                            </div>

                            <div>
                                <span>Transaction Step</span>
                                <strong>{transaction.step}</strong>
                            </div>

                            <div>
                                <span>Transaction Date</span>
                                <strong>
                                    {formatDate(transaction.created_at)}
                                </strong>
                            </div>

                            <div>
                                <span>Detection Date</span>
                                <strong>
                                    {formatDate(prediction?.created_at)}
                                </strong>
                            </div>

                        </div>

                    </section>

                    <section className="transaction-detail-section">

                        <h3>
                            <Wallet size={17} />
                            Account Information
                        </h3>

                        <div className="transaction-detail-grid">

                            <div>
                                <span>Origin Account</span>
                                <strong>{transaction.origin_account || 'N/A'}</strong>
                            </div>

                            <div>
                                <span>Destination Account</span>
                                <strong>{transaction.destination_account || 'N/A'}</strong>
                            </div>

                            <div>
                                <span>Original Origin Balance</span>
                                <strong>
                                    {formatCurrency(transaction.old_balance_origin)}
                                </strong>
                            </div>

                            <div>
                                <span>Original Destination Balance</span>
                                <strong>
                                    {formatCurrency(transaction.old_balance_destination)}
                                </strong>
                            </div>

                        </div>

                    </section>

                    <section className="transaction-detail-section">

                        <h3>
                            <ShieldAlert size={17} />
                            Fraud Assessment
                        </h3>

                        <div className="transaction-detail-grid">

                            <div>
                                <span>Prediction</span>
                                <strong>{prediction?.prediction || 'N/A'}</strong>
                            </div>

                            <div>
                                <span>Fraud Probability</span>
                                <strong>
                                    {(probability * 100).toFixed(2)}%
                                </strong>
                            </div>

                            <div>
                                <span>Risk Level</span>
                                <strong className={`fraud-risk-text fraud-risk-text-${getRiskLevel().toLowerCase()}`}>
                                    {getRiskLevel()}
                                </strong>
                            </div>

                            <div>
                                <span>Decision Threshold</span>
                                <strong>
                                    {prediction?.threshold != null
                                        ? `${(prediction.threshold * 100).toFixed(2)}%`
                                        : 'N/A'}
                                </strong>
                            </div>

                            <div>
                                <span>Model Name</span>
                                <strong>{prediction?.model_name || 'N/A'}</strong>
                            </div>

                            <div>
                                <span>Fraud Classification</span>
                                <strong>
                                    {prediction?.is_fraud ? 'Fraudulent' : 'Legitimate'}
                                </strong>
                            </div>

                        </div>

                    </section>

                    <div className="transaction-modal-footer">
                        <span>
                            <Calendar size={15} />
                            FraudGuard Transaction Record
                        </span>

                        <button
                            type="button"
                            onClick={onClose}
                        >
                            Close
                        </button>
                    </div>

                </div>

            </div>

        </div>
    )
}

export default TransactionDetailsModal
