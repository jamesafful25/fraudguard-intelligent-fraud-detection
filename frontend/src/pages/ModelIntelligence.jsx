

import FeatureImportance from '../components/model-intelligence/FeatureImportance'
import ModelInsights from '../components/model-intelligence/ModelInsights'
import ModelDecisionIntelligence from '../components/model-intelligence/ModelDecisionIntelligence'

function ModelIntelligence() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-extrabold text-[var(--color-text-primary)]">
                    Model Intelligence
                </h1>

                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    Explore the factors influencing FraudGuard's fraud detection predictions.
                </p>
            </div>

            <FeatureImportance />

            <ModelInsights />

            <ModelDecisionIntelligence />
        </div>
    )
}

export default ModelIntelligence
