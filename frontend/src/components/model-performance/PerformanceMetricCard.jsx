
const accentStyles = {
    blue: {
        background: 'var(--color-card-blue)',
        accent: 'var(--color-blue)',
    },
    teal: {
        background: 'var(--color-card-teal)',
        accent: 'var(--color-teal)',
    },
    purple: {
        background: 'var(--color-card-purple)',
        accent: 'var(--color-purple)',
    },
    amber: {
        background: 'var(--color-card-amber)',
        accent: 'var(--color-amber)',
    },
}

function PerformanceMetricCard({
    title,
    value,
    description,
    accent = 'blue',
}) {
    const style = accentStyles[accent] || accentStyles.blue

    return (
        <article
            className="rounded-xl border border-[var(--color-border)] p-5 shadow-sm transition-shadow duration-200 hover:shadow-md"
            style={{ backgroundColor: style.background }}
        >
            <div
                className="mb-4 h-1 w-12 rounded-full"
                style={{ backgroundColor: style.accent }}
            />

            <p className="text-sm font-semibold text-[var(--color-text-secondary)]">
                {title}
            </p>

            <p
                className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--color-text-primary)]"
                aria-label={`${title}: ${value}`}
            >
                {value}
            </p>

            <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                {description}
            </p>
        </article>
    )
}

export default PerformanceMetricCard
