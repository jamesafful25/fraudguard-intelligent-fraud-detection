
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


function TransactionValueAnalysis({ data }) {

    // Extract analytics from the API response
    const analytics = data?.analytics || []

    // Format values as Ghana cedis
    const formatCurrency = (value) => {

        return new Intl.NumberFormat('en-GH', {
            style: 'currency',
            currency: 'GHS',
            notation: 'compact',
            maximumFractionDigits: 2,
        }).format(value || 0)

    }


    // Custom tooltip
    const CustomTooltip = ({ active, payload }) => {

        if (!active || !payload || !payload.length) {
            return null
        }

        const transaction = payload[0].payload

        return (

            <div className="rounded-xl border border-[var(--color-border)] bg-white p-4 shadow-lg">

                <p className="mb-2 text-sm font-bold text-[var(--color-text-primary)]">
                    {transaction.transaction_type}
                </p>

                <p className="text-xs text-[var(--color-blue)]">
                    Total Value: {formatCurrency(transaction.total_transaction_value)}
                </p>

                <p className="mt-1 text-xs text-[var(--color-purple)]">
                    Fraudulent Value: {formatCurrency(transaction.fraudulent_transaction_value)}
                </p>

                <p className="mt-2 text-xs text-[var(--color-text-secondary)]">
                    Transactions: {transaction.total_transactions.toLocaleString()}
                </p>

                <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                    Average Amount: {formatCurrency(transaction.average_transaction_amount)}
                </p>

            </div>

        )

    }


    return (

        <div className="dashboard-panel">

            {/* CHART HEADING */}
            <div>

                <h2 className="dashboard-panel-title">
                    Transaction Value Analysis
                </h2>

                <p className="dashboard-panel-description">
                    Comparison of total and fraudulent transaction values by transaction type.
                </p>

            </div>


            {/* CHART CONTENT */}
            <div className="classification-content mt-5">

                <div className="classification-chart-tile">

                    <div className="h-[350px] w-full">

                        {analytics.length > 0 ? (

                            <ResponsiveContainer width="100%" height="100%">

                                <BarChart
                                    data={analytics}
                                    layout="vertical"
                                    margin={{
                                        top: 15,
                                        right: 25,
                                        left: 25,
                                        bottom: 15
                                    }}
                                    barGap={8}
                                >

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        horizontal={false}
                                        stroke="#E2E8F0"
                                    />

                                    <XAxis
                                        type="number"
                                        tickFormatter={formatCurrency}
                                        tick={{ fontSize: 11, fill: '#64748B' }}
                                    />

                                    <YAxis
                                        type="category"
                                        dataKey="transaction_type"
                                        width={90}
                                        tick={{ fontSize: 12, fill: '#1E293B' }}
                                    />

                                    <Tooltip content={<CustomTooltip />} />

                                    <Legend
                                        verticalAlign="top"
                                        height={40}
                                    />

                                    <Bar
                                        dataKey="total_transaction_value"
                                        name="Total Transaction Value"
                                        fill="#2563EB"
                                        radius={[0, 6, 6, 0]}
                                        barSize={16}
                                    />

                                    <Bar
                                        dataKey="fraudulent_transaction_value"
                                        name="Fraudulent Transaction Value"
                                        fill="#7C3AED"
                                        radius={[0, 6, 6, 0]}
                                        barSize={16}
                                    />

                                </BarChart>

                            </ResponsiveContainer>

                        ) : (

                            <div className="flex h-full items-center justify-center">

                                <p className="text-sm text-[var(--color-text-secondary)]">
                                    No transaction value data available.
                                </p>

                            </div>

                        )}

                    </div>

                </div>

            </div>

        </div>

    )

}


export default TransactionValueAnalysis
