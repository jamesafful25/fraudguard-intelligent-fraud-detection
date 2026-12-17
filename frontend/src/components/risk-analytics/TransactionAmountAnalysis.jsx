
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

import { getTransactionValueAnalysis } from '../../services/dashboardService'

const formatCurrency = (value) =>
    `GH₵ ${Number(value).toLocaleString('en-GH', {
        maximumFractionDigits: 2
    })}`

function TransactionAmountAnalysis() {
    const [analytics, setAnalytics] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchTransactionAmounts = async () => {
            try {
                setLoading(true)
                setError('')

                const response = await getTransactionValueAnalysis()

                setAnalytics(response.analytics || [])
            } catch (err) {
                console.error('Transaction Amount Analysis Error:', err)

                setError(
                    err.response?.data?.detail ||
                    'Unable to retrieve transaction amount analysis.'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchTransactionAmounts()
    }, [])

    if (loading) {
        return (
            <section className="dashboard-panel">
                <p className="text-sm text-[var(--color-text-secondary)]">
                    Loading transaction amount analysis...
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
                    Transaction Amount Analysis
                </h2>

                <p className="dashboard-panel-description">
                    Compare transaction values and fraudulent transaction
                    values across different transaction types.
                </p>
            </div>

            {analytics.length === 0 ? (
                <p className="py-12 text-center text-sm text-[var(--color-text-secondary)]">
                    No transaction amount data is currently available.
                </p>
            ) : (
                <>
                    <div style={{ width: '100%', height: Math.max(320, analytics.length * 85) }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={analytics}
                                layout="vertical"
                                margin={{
                                    top: 10,
                                    right: 30,
                                    left: 25,
                                    bottom: 10
                                }}
                                barGap={6}
                            >
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="var(--color-border)"
                                />

                                <XAxis
                                    type="number"
                                    tickFormatter={(value) =>
                                        `GH₵${Number(value).toLocaleString('en-GH')}`
                                    }
                                    tick={{
                                        fill: 'var(--color-text-secondary)',
                                        fontSize: 11
                                    }}
                                />

                                <YAxis
                                    type="category"
                                    dataKey="transaction_type"
                                    width={100}
                                    tick={{
                                        fill: 'var(--color-text-secondary)',
                                        fontSize: 11
                                    }}
                                />

                                <Tooltip
                                    formatter={(value, name) => [
                                        formatCurrency(value),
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
                                    dataKey="total_transaction_value"
                                    name="Total Transaction Value"
                                    fill="var(--color-blue)"
                                    radius={[0, 5, 5, 0]}
                                    barSize={18}
                                />

                                <Bar
                                    dataKey="fraudulent_transaction_value"
                                    name="Fraudulent Transaction Value"
                                    fill="var(--color-purple)"
                                    radius={[0, 5, 5, 0]}
                                    barSize={18}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="mt-5 overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-[var(--color-border)] text-xs text-[var(--color-text-secondary)]">
                                    <th className="px-3 py-3">Transaction Type</th>
                                    <th className="px-3 py-3">Transactions</th>
                                    <th className="px-3 py-3">Average Amount</th>
                                    <th className="px-3 py-3">Fraudulent Transactions</th>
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
                                            {formatCurrency(item.average_transaction_amount)}
                                        </td>

                                        <td className="px-3 py-3">
                                            {item.fraudulent_transactions.toLocaleString()}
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

export default TransactionAmountAnalysis
