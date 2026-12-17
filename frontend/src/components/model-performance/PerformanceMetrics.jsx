
import PerformanceMetricCard from './PerformanceMetricCard'

const metrics = [
    {
        title: 'Precision',
        value: '78.10%',
        description: 'Proportion of predicted fraud cases that were actual fraud.',
        accent: 'blue',
    },
    {
        title: 'Recall',
        value: '99.63%',
        description: 'Proportion of actual fraud cases successfully detected.',
        accent: 'teal',
    },
    {
        title: 'F1-Score',
        value: '87.56%',
        description: 'Harmonic balance between precision and recall.',
        accent: 'purple',
    },
    {
        title: 'ROC-AUC',
        value: '100.00%',
        description: 'Ability to distinguish fraudulent from legitimate transactions.',
        accent: 'amber',
    },
    {
        title: 'PR-AUC',
        value: '98.46%',
        description: 'Area under the precision-recall curve.',
        accent: 'blue',
    },
]

function PerformanceMetrics() {
    return (
        <section>
            <div className="mb-5">
                <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
                    Model Performance Indicators
                </h2>

                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    Evaluation results from the saved FraudGuard model.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {metrics.map((metric) => (
                    <PerformanceMetricCard
                        key={metric.title}
                        {...metric}
                    />
                ))}
            </div>
        </section>
    )
}

export default PerformanceMetrics
