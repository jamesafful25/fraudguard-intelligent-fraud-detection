
import { X, ShieldCheck, ShieldAlert, Clock, Activity } from 'lucide-react'

function TransactionDetailsModal({ transaction, onClose }) {

    if (!transaction) return null

    const prediction = transaction.prediction

    const isClassified = Boolean(prediction)
    const isFraud = prediction?.is_fraud === true
    const probability = prediction?.fraud_probability

    const riskLevel = probability == null
        ? 'Not Available'
        : probability >= 0.40
            ? 'High'
            : probability >= 0.20
                ? 'Moderate'
                : 'Low'

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-GH', {
            style: 'currency',
            currency: 'GHS',
            minimumFractionDigits: 2
        }).format(amount ?? 0)
    }

    const formatDate = (date) => {
        if (!date) return 'Not Available'

        return new Date(date).toLocaleString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    return (
        <div
            className="transaction-modal-overlay"
            onClick={onClose}
        >

            <div
                className="transaction-details-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="transaction-modal-title"
                onClick={(event) => event.stopPropagation()}
            >

                <div className="transaction-modal-header">

                    <div>
                        <h2 id="transaction-modal-title">
                            Transaction Details
                        </h2>

                        <p>
                            Transaction #{transaction.id}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="transaction-modal-close"
                        aria-label="Close transaction details"
                    >
                        <X size={20} />
                    </button>

                </div>

                <div className="transaction-modal-content">

                    {/* TRANSACTION INFORMATION */}

                    <section className="transaction-modal-section">

                        <h3>
                            <Activity size={17} />
                            Transaction Information
                        </h3>

                        <div className="transaction-detail-grid">

                            <div>
                                <span>Transaction Type</span>
                                <strong>{transaction.transaction_type || '—'}</strong>
                            </div>

                            <div>
                                <span>Transaction Amount</span>
                                <strong>{formatCurrency(transaction.amount)}</strong>
                            </div>

                            <div>
                                <span>Transaction Step</span>
                                <strong>{transaction.step ?? '—'}</strong>
                            </div>

                            <div>
                                <span>Date Recorded</span>
                                <strong>{formatDate(transaction.created_at)}</strong>
                            </div>

                        </div>

                    </section>

                    {/* ACCOUNT INFORMATION */}

                    <section className="transaction-modal-section">

                        <h3>Account Information</h3>

                        <div className="transaction-detail-grid">

                            <div>
                                <span>Origin Account</span>
                                <strong>{transaction.origin_account || '—'}</strong>
                            </div>

                            <div>
                                <span>Destination Account</span>
                                <strong>{transaction.destination_account || '—'}</strong>
                            </div>

                        </div>

                    </section>

                    {/* ACCOUNT BALANCES */}

                    <section className="transaction-modal-section">

                        <h3>Account Balance Information</h3>

                        <div className="transaction-detail-grid">

                            <div>
                                <span>Origin Balance Before</span>
                                <strong>
                                    {formatCurrency(transaction.old_balance_origin)}
                                </strong>
                            </div>

                            <div>
                                <span>Destination Balance Before</span>
                                <strong>
                                    {formatCurrency(transaction.old_balance_destination)}
                                </strong>
                            </div>

                        </div>

                    </section>

                    {/* FRAUD ASSESSMENT */}

                    <section className="transaction-modal-section">

                        <h3>
                            {isFraud
                                ? <ShieldAlert size={17} />
                                : isClassified
                                    ? <ShieldCheck size={17} />
                                    : <Clock size={17} />
                            }
                            Fraud Assessment
                        </h3>

                        <div className="transaction-detail-grid">

                            <div>
                                <span>Classification</span>
                                <strong>
                                    {!isClassified
                                        ? 'Unclassified'
                                        : isFraud
                                            ? 'Fraudulent'
                                            : 'Legitimate'}
                                </strong>
                            </div>

                            <div>
                                <span>Fraud Probability</span>
                                <strong>
                                    {probability != null
                                        ? `${(Number(probability) * 100).toFixed(2)}%`
                                        : 'Not Available'}
                                </strong>
                            </div>

                            <div>
                                <span>Risk Category</span>
                                <strong>{riskLevel}</strong>
                            </div>

                            <div>
                                <span>Prediction Model</span>
                                <strong>
                                    {prediction?.model_name || 'Not Available'}
                                </strong>
                            </div>

                            <div>
                                <span>Classification Threshold</span>
                                <strong>
                                    {prediction?.threshold != null
                                        ? `${(Number(prediction.threshold) * 100).toFixed(2)}%`
                                        : 'Not Available'}
                                </strong>
                            </div>

                            <div>
                                <span>Prediction Date</span>
                                <strong>
                                    {formatDate(prediction?.created_at)}
                                </strong>
                            </div>

                        </div>

                    </section>

                </div>

                <div className="transaction-modal-footer">

                    <button
                        type="button"
                        onClick={onClose}
                    >
                        Close
                    </button>

                </div>

            </div>

        </div>
    )
}

export default TransactionDetailsModal
