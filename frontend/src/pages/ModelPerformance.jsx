
import ModelOverview from '../components/model-performance/ModelOverview'
import PerformanceMetrics from '../components/model-performance/PerformanceMetrics'
import ModelEvaluationSummary from '../components/model-performance/ModelEvaluationSummary'
import ConfusionMatrix from '../components/model-performance/ConfusionMatrix'

function ModelPerformance() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-extrabold text-[var(--color-text-primary)]">
                    Model Performance
                </h1>

                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    Evaluate the effectiveness and predictive performance of the FraudGuard detection model.
                </p>
            </div>

            <ModelOverview />

            <PerformanceMetrics />

            <ConfusionMatrix />

            <ModelEvaluationSummary />
        </div>
    )
}

export default ModelPerformance
