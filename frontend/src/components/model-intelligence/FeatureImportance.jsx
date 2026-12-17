

import { useEffect, useState } from 'react'
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from 'recharts'

import { getFeatureImportance } from '../../services/modelIntelligenceService'

function FeatureImportance() {
    const [features, setFeatures] = useState([])
    const [modelName, setModelName] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchFeatureImportance = async () => {
            try {
                setLoading(true)
                setError('')

                const response = await getFeatureImportance()

                setFeatures(response.feature_importance || [])
                setModelName(response.model_name || '')
            } catch (err) {
                console.error('Feature Importance Error:', err)

                setError(
                    err.response?.data?.detail ||
                    'Unable to retrieve feature importance. Please try again.'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchFeatureImportance()
    }, [])

    if (loading) {
        return (
            <div className="dashboard-panel">
                <p className="text-sm text-[var(--color-text-secondary)]">
                    Loading feature importance...
                </p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="dashboard-panel">
                <p className="text-sm text-[var(--color-red)]">
                    {error}
                </p>
            </div>
        )
    }

    if (features.length === 0) {
        return (
            <div className="dashboard-panel">
                <p className="text-sm text-[var(--color-text-secondary)]">
                    No feature importance data is available.
                </p>
            </div>
        )
    }

    const chartHeight = Math.max(features.length * 40, 500)

    return (
        <section className="dashboard-panel">
            <div className="mb-5">
                <h2 className="dashboard-panel-title">
                    Feature Importance Analysis
                </h2>

                <p className="dashboard-panel-description">
                    Relative importance of the variables used by the saved
                    FraudGuard model when making fraud predictions.
                </p>

                <p className="mt-2 text-xs font-medium text-[var(--color-text-secondary)]">
                    Model: {modelName}
                    {' | '}
                    Features analysed: {features.length}
                </p>
            </div>

            <div style={{ width: '100%', height: chartHeight }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={features}
                        layout="vertical"
                        margin={{
                            top: 15,
                            right: 40,
                            left: 25,
                            bottom: 15
                        }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            horizontal={false}
                            stroke="var(--color-border)"
                        />

                        <XAxis
                            type="number"
                            domain={[0, 35]}
                            tickFormatter={(value) => `${value}%`}
                            tick={{
                                fill: 'var(--color-text-secondary)',
                                fontSize: 11
                            }}
                        />

                        <YAxis
                            type="category"
                            dataKey="feature"
                            width={310}
                            interval={0}
                            tick={{
                                fill: 'var(--color-text-primary)',
                                fontSize: 10
                            }}
                        />

                        <Tooltip
                            formatter={(value) => [
                                `${Number(value).toFixed(4)}%`,
                                'Importance'
                            ]}
                            contentStyle={{
                                backgroundColor: 'var(--color-surface)',
                                border: '1px solid var(--color-border)',
                                borderRadius: '8px',
                                fontSize: '12px'
                            }}
                        />

                        <Bar
                            dataKey="importance_percentage"
                            name="Importance"
                            fill="var(--color-purple)"
                            radius={[0, 5, 5, 0]}
                            barSize={20}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                Interpretation: Higher values indicate that the model relies
                more heavily on a feature when making predictions. Feature
                importance does not establish causation or mean that a feature
                is responsible for the same percentage of fraud cases.
            </p>
        </section>
    )
}

export default FeatureImportance
