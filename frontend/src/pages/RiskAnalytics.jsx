
import FraudTrendsAnalysis from '../components/risk-analytics/FraudTrendsAnalysis'
import RiskDistributionAnalysis from '../components/risk-analytics/RiskDistributionAnalysis'
import TransactionAmountAnalysis from '../components/risk-analytics/TransactionAmountAnalysis'
import FraudByTransactionType from '../components/risk-analytics/FraudByTransactionType'
import FraudProbabilityAnalysis from '../components/risk-analytics/FraudProbabilityAnalysis'

function RiskAnalytics() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-extrabold text-[var(--color-text-primary)]">
                    Risk Analytics
                </h1>

                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    Analyse fraud patterns, transaction risks and fraud probability across assessed transactions.
                </p>
            </div>

            <FraudTrendsAnalysis />

            <RiskDistributionAnalysis />

            <TransactionAmountAnalysis />

            <FraudByTransactionType />

            <FraudProbabilityAnalysis />
        </div>
    )
}

export default RiskAnalytics
