
import { useEffect, useState } from 'react'
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend
} from 'recharts'

import { getRiskDistribution } from '../../services/dashboardService'

const RISK_COLORS = {
    Low: 'var(--color-blue)',
    Moderate: 'var(--color-teal)',
    High: 'var(--color-purple)'
}

function RiskDistributionAnalysis() {
    const [distribution, setDistribution] = useState([])
    const [totalTransactions, setTotalTransactions] = useState(0)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchRiskDistribution = async () => {
            try {
                setLoading(true)
                setError('')

                const response = await getRiskDistribution()
                const riskData = response.risk_distribution || {}

                setTotalTransactions(
                    response.total_classified_transactions || 0
                )

                setDistribution([
                    {
                        name: 'Low Risk',
                        count: riskData.low_risk?.count || 0,
                        percentage: riskData.low_risk?.percentage || 0
                    },
                    {
                        name: 'Moderate Risk',
                        count: riskData.moderate_risk?.count || 0,
                        percentage: riskData.moderate_risk?.percentage || 0
                    },
                    {
                        name: 'High Risk',
                        count: riskData.high_risk?.count || 0,
                        percentage: riskData.high_risk?.percentage || 0
                    }
                ])
            } catch (err) {
                console.error('Risk Distribution Error:', err)

                setError(
                    err.response?.data?.detail ||
                    'Unable to retrieve risk distribution.'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchRiskDistribution()
    }, [])

    if (loading) {
        return (
            <section className="dashboard-panel">
                <p className="text-sm text-[var(--color-text-secondary)]">
                    Loading risk distribution...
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
                    Risk Distribution
                </h2>

                <p className="dashboard-panel-description">
                    Analyse classified transactions across FraudGuard's
                    probability-based risk categories.
                </p>

                <p className="mt-2 text-xs font-medium text-[var(--color-text-secondary)]">
                    Classified transactions: {totalTransactions.toLocaleString()}
                </p>
            </div>

            {totalTransactions === 0 ? (
                <p className="py-12 text-center text-sm text-[var(--color-text-secondary)]">
                    No classified transactions are currently available.
                </p>
            ) : (
                <>
                    <div style={{ width: '100%', height: 320 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={distribution}
                                    dataKey="count"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={75}
                                    outerRadius={110}
                                    paddingAngle={3}
                                    stroke="var(--color-surface)"
                                    strokeWidth={3}
                                >
                                    {distribution.map((entry) => (
                                        <Cell
                                            key={entry.name}
                                            fill={
                                                RISK_COLORS[
                                                entry.name.replace(' Risk', '')
                                                ]
                                            }
                                        />
                                    ))}
                                </Pie>

                                <Tooltip
                                    formatter={(value, name, props) => [
                                        `${Number(value).toLocaleString()} transactions (${Number(props.payload.percentage).toFixed(2)}%)`,
                                        name
                                    ]}
                                    contentStyle={{
                                        backgroundColor: 'var(--color-surface)',
                                        border: '1px solid var(--color-border)',
                                        borderRadius: '8px',
                                        fontSize: '12px'
                                    }}
                                />

                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {distribution.map((item) => (
                            <div
                                key={item.name}
                                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-4"
                            >
                                <div className="flex items-center gap-2">
                                    <span
                                        className="h-3 w-3 rounded-full"
                                        style={{
                                            backgroundColor:
                                                RISK_COLORS[
                                                item.name.replace(' Risk', '')
                                                ]
                                        }}
                                    />

                                    <span className="text-sm font-semibold text-[var(--color-text-secondary)]">
                                        {item.name}
                                    </span>
                                </div>

                                <p className="mt-3 text-xl font-extrabold text-[var(--color-text-primary)]">
                                    {item.count.toLocaleString()}
                                </p>

                                <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                                    {Number(item.percentage).toFixed(2)}% of classified transactions
                                </p>
                            </div>
                        ))}
                    </div>
                </>
            )}

            <p className="mt-4 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                Risk categories are based on fraud probability:
                Low below 20%, Moderate from 20% to below 40%,
                and High at 40% or above. Percentages exclude
                unclassified transactions.
            </p>
        </section>
    )
}

export default RiskDistributionAnalysis
