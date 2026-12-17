
import { useEffect, useState } from 'react'
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from 'recharts'

import { getFraudByTransactionType } from '../../services/dashboardService'

const formatCurrency = (value) =>
    `GH₵ ${Number(value).toLocaleString('en-GH', {
        maximumFractionDigits: 2
    })}`

function FraudByTransactionType() {
    const [analytics, setAnalytics] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchFraudByType = async () => {
            try {
                setLoading(true)
                setError('')

                const response = await getFraudByTransactionType()

                setAnalytics(response.analytics || [])
            } catch (err) {
                console.error('Fraud By Transaction Type Error:', err)

                setError(
                    err.response?.data?.detail ||
                    'Unable to retrieve fraud analysis by transaction type.'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchFraudByType()
    }, [])

    if (loading) {
        return (
            <section className="dashboard-panel">
                <p className="text-sm text-[var(--color-text-secondary)]">
                    Loading fraud analysis by transaction type...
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
                    Fraud Analysis by Transaction Type
                </h2>

                <p className="dashboard-panel-description">
                    Compare fraudulent and legitimate transaction
                    activity across different transaction categories.
                </p>
            </div>

            {analytics.length === 0 ? (
                <p className="py-12 text-center text-sm text-[var(--color-text-secondary)]">
                    No transaction type fraud data is currently available.
                </p>
            ) : (
                <>
                    <div style={{ width: '100%', height: 380 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={analytics}
                                margin={{
                                    top: 15,
                                    right: 20,
                                    left: 5,
                                    bottom: 15
                                }}
                                barGap={6}
                            >
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="var(--color-border)"
                                />

                                <XAxis
                                    dataKey="transaction_type"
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
                                        value: 'Number of Transactions',
                                        angle: -90,
                                        position: 'insideLeft',
                                        fill: 'var(--color-text-secondary)',
                                        fontSize: 11
                                    }}
                                />

                                <Tooltip
                                    formatter={(value, name) => [
                                        Number(value).toLocaleString(),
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

                                <Bar
                                    dataKey="legitimate_transactions"
                                    name="Legitimate Transactions"
                                    fill="var(--color-blue)"
                                    radius={[5, 5, 0, 0]}
                                    barSize={28}
                                />

                                <Bar
                                    dataKey="fraudulent_transactions"
                                    name="Fraudulent Transactions"
                                    fill="var(--color-purple)"
                                    radius={[5, 5, 0, 0]}
                                    barSize={28}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="mt-6 overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-[var(--color-border)] text-xs text-[var(--color-text-secondary)]">
                                    <th className="px-3 py-3">Transaction Type</th>
                                    <th className="px-3 py-3">Total</th>
                                    <th className="px-3 py-3">Fraudulent</th>
                                    <th className="px-3 py-3">Legitimate</th>
                                    <th className="px-3 py-3">Fraud Rate</th>
                                    <th className="px-3 py-3">Fraud Value</th>
                                </tr>
                            </thead>

                            <tbody>
                                {analytics.map((item) => (
                                    <tr
                                        key={item.transaction_type}
                                        className="border-b border-[var(--color-border)] last:border-0"
                                    >
                                        <td className="px-3 py-3 font-semibold">
                                            {item.transaction_type}
                                        </td>

                                        <td className="px-3 py-3">
                                            {item.total_transactions.toLocaleString()}
                                        </td>

                                        <td className="px-3 py-3">
                                            {item.fraudulent_transactions.toLocaleString()}
                                        </td>

                                        <td className="px-3 py-3">
                                            {item.legitimate_transactions.toLocaleString()}
                                        </td>

                                        <td className="px-3 py-3 font-semibold text-[var(--color-purple)]">
                                            {Number(item.fraud_rate).toFixed(2)}%
                                        </td>

                                        <td className="px-3 py-3">
                                            {formatCurrency(item.fraudulent_transaction_value)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </section>
    )
}

export default FraudByTransactionType
