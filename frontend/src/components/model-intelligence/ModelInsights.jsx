
import { useEffect, useState } from 'react'
import { getFeatureImportance } from '../../services/modelIntelligenceService'

const featureExplanations = {
    'Origin Balance Utilisation': {
        meaning: 'Measures how much of the originating account balance is used by the transaction.',
        interpretation: 'Helps the model assess whether a transaction consumes an unusually large proportion of the available balance.'
    },
    'Origin Balance Before Transaction': {
        meaning: 'Represents the originating account balance before the transaction takes place.',
        interpretation: 'Provides context for evaluating the transaction amount against the funds available in the account.'
    },
    'Transaction Step': {
        meaning: 'Represents the transaction period or time step in the dataset.',
        interpretation: 'Allows the model to consider transaction timing and patterns associated with different periods.'
    },
    'Transaction Amount': {
        meaning: 'Represents the monetary value being transferred or processed.',
        interpretation: 'Helps the model distinguish between transactions of different sizes and identify potentially unusual amounts.'
    },
    'Transaction Type: TRANSFER': {
        meaning: 'Indicates whether the transaction belongs to the TRANSFER category.',
        interpretation: 'Allows the model to account for patterns associated with transfer transactions.'
    }
}

function ModelInsights() {
    const [insights, setInsights] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchInsights = async () => {
            try {
                const response = await getFeatureImportance()

                const topFeatures = (response.feature_importance || [])
                    .slice(0, 5)

                const formattedInsights = topFeatures.map((item, index) => ({
                    ...item,
                    rank: index + 1,
                    ...(featureExplanations[item.feature] || {
                        meaning: 'A variable used by the FraudGuard prediction model.',
                        interpretation: 'Contributes to the model assessment of transaction risk.'
                    })
                }))

                setInsights(formattedInsights)
            } catch (err) {
                console.error('Model Insights Error:', err)
                setError('Unable to load model insights.')
            } finally {
                setLoading(false)
            }
        }

        fetchInsights()
    }, [])

    if (loading) {
        return (
            <section className="dashboard-panel">
                <p className="text-sm text-[var(--color-text-secondary)]">
                    Loading model insights...
                </p>
            </section>
        )
    }

    if (error) {
        return (
            <section className="dashboard-panel">
                <p className="text-sm text-[var(--color-red)]">
                    {error}
                </p>
            </section>
        )
    }

    return (
        <section className="dashboard-panel">
            <div className="mb-5">
                <h2 className="dashboard-panel-title">
                    Model Insights & Interpretation
                </h2>

                <p className="dashboard-panel-description">
                    The five most influential features identified by the
                    saved FraudGuard Random Forest model.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                {insights.map((item) => (
                    <article
                        key={item.feature}
                        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-5"
                    >
                        <div className="mb-3 flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-card-purple)] text-sm font-bold text-[var(--color-purple)]">
                                    {item.rank}
                                </span>

                                <h3 className="pt-1 text-sm font-bold text-[var(--color-text-primary)]">
                                    {item.feature}
                                </h3>
                            </div>

                            <span className="shrink-0 rounded-full bg-[var(--color-card-purple)] px-3 py-1 text-xs font-bold text-[var(--color-purple)]">
                                {Number(item.importance_percentage).toFixed(2)}%
                            </span>
                        </div>

                        <div className="space-y-3">
                            <div>
                                <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[var(--color-text-secondary)]">
                                    What it represents
                                </p>

                                <p className="text-sm leading-relaxed text-[var(--color-text-primary)]">
                                    {item.meaning}
                                </p>
                            </div>

                            <div>
                                <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[var(--color-text-secondary)]">
                                    Why it matters
                                </p>

                                <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                                    {item.interpretation}
                                </p>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                These insights describe how the trained model uses its
                input features. Importance scores indicate relative model
                reliance, not causation or the probability that a feature
                independently produces fraud.
            </p>
        </section>
    )
}

export default ModelInsights
