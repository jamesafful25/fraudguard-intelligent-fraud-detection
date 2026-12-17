
import {
    ShieldAlert,
    ShieldCheck,
    AlertTriangle,
    Activity
} from 'lucide-react'

function FraudMonitoringStats({ statistics = {} }) {

    const cards = [
        {
            title: 'Total Fraud Alerts',
            value: statistics.total_fraud_alerts ?? 0,
            icon: ShieldAlert,
            className: 'fraud-stat-blue',
            iconClass: 'fraud-stat-icon-blue'
        },
        {
            title: 'High Risk',
            value: statistics.high_risk ?? 0,
            icon: AlertTriangle,
            className: 'fraud-stat-purple',
            iconClass: 'fraud-stat-icon-purple'
        },
        {
            title: 'Moderate Risk',
            value: statistics.moderate_risk ?? 0,
            icon: Activity,
            className: 'fraud-stat-teal',
            iconClass: 'fraud-stat-icon-teal'
        },
        {
            title: 'Low Risk',
            value: statistics.low_risk ?? 0,
            icon: ShieldCheck,
            className: 'fraud-stat-amber',
            iconClass: 'fraud-stat-icon-amber'
        }
    ]

    return (
        <div className="fraud-monitoring-stat-grid">

            {cards.map((card) => {
                const Icon = card.icon

                return (
                    <div
                        key={card.title}
                        className={`fraud-monitoring-stat-card ${card.className}`}
                    >
                        <div className="flex items-start justify-between gap-3">

                            <p className="text-sm font-semibold text-[var(--color-text-secondary)]">
                                {card.title}
                            </p>

                            <div className={`fraud-monitoring-stat-icon ${card.iconClass}`}>
                                <Icon size={22} strokeWidth={2} />
                            </div>

                        </div>

                        <h2 className="mt-4 text-3xl font-extrabold text-[var(--color-text-primary)]">
                            {Number(card.value).toLocaleString()}
                        </h2>

                    </div>
                )
            })}

        </div>
    )
}

export default FraudMonitoringStats
