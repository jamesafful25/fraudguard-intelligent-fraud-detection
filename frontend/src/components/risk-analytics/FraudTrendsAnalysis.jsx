
import { useEffect, useState } from 'react'
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from 'recharts'

import { getFraudTrends } from '../../services/dashboardService'

function FraudTrendsAnalysis() {
    const [trends, setTrends] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchFraudTrends = async () => {
            try {
                setLoading(true)
                setError('')

                const response = await getFraudTrends()

                setTrends(response.trends || [])
            } catch (err) {
                console.error('Fraud Trends Error:', err)

                setError(
                    err.response?.data?.detail ||
                    'Unable to retrieve fraud trends.'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchFraudTrends()
    }, [])

    if (loading) {
        return (
            <section className="dashboard-panel">
                <p className="text-sm text-[var(--color-text-secondary)]">
                    Loading fraud trends...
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

    if (trends.length === 0) {
        return (
            <section className="dashboard-panel">
                <h2 className="dashboard-panel-title">
                    Fraud Trends Analysis
                </h2>

                <p className="mt-4 text-sm text-[var(--color-text-secondary)]">
                    No fraud trend data is currently available.
                </p>
            </section>
        )
    }

    return (
        <section className="dashboard-panel">
            <div className="mb-5">
                <h2 className="dashboard-panel-title">
                    Fraud Trends Analysis
                </h2>

                <p className="dashboard-panel-description">
                    Monitor fraudulent and legitimate transaction patterns
                    and fraud rates across transaction periods.
                </p>

                <p className="mt-2 text-xs font-medium text-[var(--color-text-secondary)]">
                    Transaction periods analysed: {trends.length}
                </p>
            </div>

            <div style={{ width: '100%', height: 350 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={trends}
                        margin={{
                            top: 15,
                            right: 20,
                            left: 5,
                            bottom: 10
                        }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="var(--color-border)"
                        />

                        <XAxis
                            dataKey="step"
                            tick={{
                                fill: 'var(--color-text-secondary)',
                                fontSize: 11
                            }}
                            tickMargin={10}
                            interval="preserveStartEnd"
                            label={null}
                        />

                        <YAxis
                            yAxisId="left"
                            allowDecimals={false}
                            tick={{
                                fill: 'var(--color-text-secondary)',
                                fontSize: 11
                            }}
                            label={{
                                value: 'Number of Transactions',
                                angle: -90,
                                position: 'insideLeft',
                                fill: 'var(--color-text-secondary)',
                                fontSize: 11
                            }}
                        />

                        <YAxis
                            yAxisId="right"
                            orientation="right"
                            domain={[0, 100]}
                            tickFormatter={(value) => `${value}%`}
                            tick={{
                                fill: 'var(--color-text-secondary)',
                                fontSize: 11
                            }}
                        />

                        <Tooltip
                            formatter={(value, name) => [
                                name === 'Fraud Rate'
                                    ? `${Number(value).toFixed(2)}%`
                                    : Number(value).toLocaleString(),
                                name
                            ]}
                            labelFormatter={(label) =>
                                `Transaction Step: ${label}`
                            }
                            contentStyle={{
                                backgroundColor: 'var(--color-surface)',
                                border: '1px solid var(--color-border)',
                                borderRadius: '8px',
                                fontSize: '12px'
                            }}
                        />

                        <Line
                            yAxisId="left"
                            type="monotone"
                            dataKey="fraudulent_transactions"
                            name="Fraudulent Transactions"
                            stroke="var(--color-purple)"
                            strokeWidth={2.5}
                            dot={{ r: 3 }}
                            activeDot={{ r: 6 }}
                        />

                        <Line
                            yAxisId="left"
                            type="monotone"
                            dataKey="legitimate_transactions"
                            name="Legitimate Transactions"
                            stroke="var(--color-teal)"
                            strokeWidth={2.5}
                            dot={{ r: 3 }}
                            activeDot={{ r: 6 }}
                        />

                        <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="fraud_rate"
                            name="Fraud Rate"
                            stroke="var(--color-blue)"
                            strokeWidth={2.5}
                            strokeDasharray="5 4"
                            dot={{ r: 3 }}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            <div className="mt-1 text-center">
                <p className="text-xs font-semibold text-[var(--color-text-secondary)]">
                    Transaction Period (Step)
                </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                <div className="flex items-center gap-2">
                    <span
                        className="h-2.5 w-5 rounded-full"
                        style={{ backgroundColor: 'var(--color-purple)' }}
                    />
                    <span className="text-xs font-medium text-[var(--color-text-secondary)]">
                        Fraudulent Transactions
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <span
                        className="h-2.5 w-5 rounded-full"
                        style={{ backgroundColor: 'var(--color-teal)' }}
                    />
                    <span className="text-xs font-medium text-[var(--color-text-secondary)]">
                        Legitimate Transactions
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <span
                        className="h-0.5 w-5"
                        style={{
                            backgroundColor: 'var(--color-blue)',
                            borderTop: '2px dashed var(--color-blue)'
                        }}
                    />
                    <span className="text-xs font-medium text-[var(--color-text-secondary)]">
                        Fraud Rate
                    </span>
                </div>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                Fraud rate is calculated using classified transactions only.
                Unclassified transactions are excluded from the fraud rate
                calculation.
            </p>
        </section>
    )
}

export default FraudTrendsAnalysis
