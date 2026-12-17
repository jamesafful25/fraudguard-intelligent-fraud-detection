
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

import { getFraudProbabilityAnalysis } from '../../services/dashboardService'

function FraudProbabilityAnalysis() {
    const [probabilityData, setProbabilityData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchProbabilityAnalysis = async () => {
            try {
                setLoading(true)
                setError('')

                const response = await getFraudProbabilityAnalysis()

                setProbabilityData(response)
            } catch (err) {
                console.error('Fraud Probability Analysis Error:', err)

                setError(
                    err.response?.data?.detail ||
                    'Unable to retrieve fraud probability analysis.'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchProbabilityAnalysis()
    }, [])

    if (loading) {
        return (
            <section className="dashboard-panel">
                <p className="text-sm text-[var(--color-text-secondary)]">
                    Loading fraud probability analysis...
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

    if (!probabilityData) {
        return null
    }

    const distribution = probabilityData.probability_distribution || {}

    const chartData = [
        {
            range: 'Below 25%',
            count: distribution.below_25_percent || 0
        },
        {
            range: '25% – 50%',
            count: distribution['25_to_below_50_percent'] || 0
        },
        {
            range: '50% – 75%',
            count: distribution['50_to_below_75_percent'] || 0
        },
        {
            range: '75% – 100%',
            count: distribution['75_to_100_percent'] || 0
        }
    ]

    const metrics = [
        {
            title: 'Total Predictions',
            value: Number(probabilityData.total_predictions).toLocaleString(),
            background: 'var(--color-card-blue)',
            color: 'var(--color-blue)'
        },
        {
            title: 'Average Probability',
            value: `${(Number(probabilityData.average_fraud_probability) * 100).toFixed(2)}%`,
            background: 'var(--color-card-teal)',
            color: 'var(--color-teal)'
        },
        {
            title: 'Highest Probability',
            value: `${(Number(probabilityData.highest_fraud_probability) * 100).toFixed(2)}%`,
            background: 'var(--color-card-purple)',
            color: 'var(--color-purple)'
        },
        {
            title: 'Lowest Probability',
            value: `${(Number(probabilityData.lowest_fraud_probability) * 100).toFixed(2)}%`,
            background: 'var(--color-card-amber)',
            color: 'var(--color-amber)'
        }
    ]

    return (
        <section className="dashboard-panel">
            <div className="mb-5">
                <h2 className="dashboard-panel-title">
                    Fraud Probability Analysis
                </h2>

                <p className="dashboard-panel-description">
                    Examine fraud probability levels and understand
                    how assessed transactions are distributed across
                    probability ranges.
                </p>
            </div>

            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {metrics.map((metric) => (
                    <div
                        key={metric.title}
                        className="rounded-xl border border-[var(--color-border)] p-4"
                        style={{
                            backgroundColor: metric.background
                        }}
                    >
                        <p className="text-xs font-semibold text-[var(--color-text-secondary)]">
                            {metric.title}
                        </p>

                        <p
                            className="mt-3 text-2xl font-extrabold"
                            style={{ color: metric.color }}
                        >
                            {metric.value}
                        </p>
                    </div>
                ))}
            </div>

            <div className="mb-4">
                <h3 className="text-base font-bold text-[var(--color-text-primary)]">
                    Probability Distribution
                </h3>

                <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                    Number of predictions within each fraud probability range.
                </p>
            </div>

            <div style={{ width: '100%', height: 340 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={chartData}
                        margin={{
                            top: 15,
                            right: 20,
                            left: 5,
                            bottom: 15
                        }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="var(--color-border)"
                        />

                        <XAxis
                            dataKey="range"
                            tick={{
                                fill: 'var(--color-text-secondary)',
                                fontSize: 11
                            }}
                        />

                        <YAxis
                            allowDecimals={false}
                            tick={{
                                fill: 'var(--color-text-secondary)',
                                fontSize: 11
                            }}
                            label={{
                                value: 'Number of Predictions',
                                angle: -90,
                                position: 'insideLeft',
                                fill: 'var(--color-text-secondary)',
                                fontSize: 11
                            }}
                        />

                        <Tooltip
                            formatter={(value) => [
                                Number(value).toLocaleString(),
                                'Predictions'
                            ]}
                            contentStyle={{
                                backgroundColor: 'var(--color-surface)',
                                border: '1px solid var(--color-border)',
                                borderRadius: '8px',
                                fontSize: '12px'
                            }}
                        />

                        <Bar
                            dataKey="count"
                            name="Predictions"
                            fill="var(--color-purple)"
                            radius={[6, 6, 0, 0]}
                            barSize={55}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                Fraud probability represents the model's estimated
                likelihood of fraud. These probability ranges describe
                the distribution of model predictions and do not
                represent the model's final 50% classification threshold.
            </p>
        </section>
    )
}

export default FraudProbabilityAnalysis
