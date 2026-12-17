

function StatCard({ title, value, icon: Icon, color, description }) {
    const cardColor = color.replace('stat-icon-', 'stat-card-')

    return (
        <div className={`stat-card ${cardColor}`}>
            <div className="flex items-start justify-between gap-3">
                <p className="min-w-0 text-sm font-medium text-[var(--color-text-secondary)]">
                    {title}
                </p>

                <div className={`stat-card-icon ${color}`}>
                    <Icon size={23} strokeWidth={2} />
                </div>
            </div>

            <h2 className="stat-card-value mt-3 font-bold text-[var(--color-text-primary)]">
                {value}
            </h2>

            {description && (
                <p className="mt-4 text-xs text-[var(--color-text-secondary)]">
                    {description}
                </p>
            )}
        </div>
    )
}

export default StatCard
