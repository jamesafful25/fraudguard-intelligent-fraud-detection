
import {
    Database,
    ShieldAlert,
    ShieldCheck,
    Clock
} from 'lucide-react'

function TransactionStats({ statistics = {} }) {

    const cards = [
        {
            title: 'Total Transactions',
            value: statistics.total_transactions ?? 0,
            icon: Database,
            className: 'fraud-stat-blue',
            iconClass: 'fraud-stat-icon-blue'
        },
        {
            title: 'Fraudulent Transactions',
            value: statistics.fraudulent_transactions ?? 0,
            icon: ShieldAlert,
            className: 'fraud-stat-purple',
            iconClass: 'fraud-stat-icon-purple'
        },
        {
            title: 'Legitimate Transactions',
            value: statistics.legitimate_transactions ?? 0,
            icon: ShieldCheck,
            className: 'fraud-stat-teal',
            iconClass: 'fraud-stat-icon-teal'
        },
        {
            title: 'Unclassified Transactions',
            value: statistics.unclassified_transactions ?? 0,
            icon: Clock,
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

export default TransactionStats
