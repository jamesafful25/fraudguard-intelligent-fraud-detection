
import { AlertTriangle, ShieldCheck } from 'lucide-react'

const currencyFormatter = new Intl.NumberFormat('en-GH', {
    style: 'currency',
    currency: 'GHS',
    maximumFractionDigits: 2
})

function getRiskLevel(probability) {
    if (probability >= 0.40) {
        return {
            label: 'High Risk',
            className: 'fraud-alert-risk-high'
        }
    }

    if (probability >= 0.20) {
        return {
            label: 'Moderate Risk',
            className: 'fraud-alert-risk-moderate'
        }
    }

    return {
        label: 'Low Risk',
        className: 'fraud-alert-risk-low'
    }
}

function RecentFraudAlerts({ data = [], loading = false, error = null }) {
    if (loading) {
        return (
            <section className="dashboard-panel">
                <p className="dashboard-panel-title">Recent Fraud Alerts</p>
                <div className="fraud-alert-empty">
                    Loading recent fraud alerts...
                </div>
            </section>
        )
    }

    if (error) {
        return (
            <section className="dashboard-panel">
                <p className="dashboard-panel-title">Recent Fraud Alerts</p>
                <div className="fraud-alert-empty">
                    Unable to retrieve recent fraud alerts.
                </div>
            </section>
        )
    }

    return (
        <section className="dashboard-panel">
            <div className="flex items-center justify-between gap-3">
                <div>
                    <h2 className="dashboard-panel-title">
                        Recent Fraud Alerts
                    </h2>
                    <p className="dashboard-panel-description">
                        Latest transactions classified as fraudulent
                    </p>
                </div>

                <div className="fraud-alert-heading-icon">
                    <AlertTriangle size={21} />
                </div>
            </div>

            {data.length === 0 ? (
                <div className="fraud-alert-empty">
                    <ShieldCheck size={32} />
                    <p>No fraudulent transactions detected.</p>
                    <span>
                        New fraud alerts will appear here when detected.
                    </span>
                </div>
            ) : (
                <div className="mt-5 overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">
                        <thead>
                            <tr className="fraud-alert-table-header">
                                <th>Transaction ID</th>
                                <th>Type</th>
                                <th>Amount</th>
                                <th>Fraud Probability</th>
                                <th>Risk Level</th>
                                <th>Period</th>
                                <th>Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {data.map((transaction) => {
                                const probability =
                                    transaction.prediction.fraud_probability

                                const risk = getRiskLevel(probability)

                                return (
                                    <tr
                                        key={transaction.id}
                                        className="fraud-alert-table-row"
                                    >
                                        <td className="font-semibold">
                                            #{transaction.id}
                                        </td>

                                        <td>
                                            {transaction.transaction_type}
                                        </td>

                                        <td className="font-semibold">
                                            {currencyFormatter.format(
                                                transaction.amount
                                            )}
                                        </td>

                                        <td>
                                            {(probability * 100).toFixed(2)}%
                                        </td>

                                        <td>
                                            <span className={risk.className}>
                                                {risk.label}
                                            </span>
                                        </td>

                                        <td>{transaction.step}</td>

                                        <td>
                                            {new Date(
                                                transaction.created_at
                                            ).toLocaleDateString('en-GB')}
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    )
}

export default RecentFraudAlerts
