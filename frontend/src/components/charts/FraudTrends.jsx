
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from 'recharts'


function FraudTrends({ trends }) {

    const chartData = trends || []

    return (
        <div className="dashboard-panel">

            {/* CHART HEADING */}
            <div>
                <h2 className="dashboard-panel-title">
                    Fraud Trends
                </h2>

                <p className="dashboard-panel-description">
                    Fraud activity and fraud rates across dataset time steps.
                </p>
            </div>

            {/* CHART BACKGROUND */}
            <div className="mt-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] p-4 sm:p-5">

                <div className="rounded-xl border border-[var(--color-border)] bg-white p-3 shadow-sm sm:p-5">

                    {chartData.length > 0 ? (

                        <div className="h-[340px] w-full">

                            <ResponsiveContainer width="100%" height="100%">

                                <LineChart
                                    data={chartData}
                                    margin={{
                                        top: 15,
                                        right: 15,
                                        left: 5,
                                        bottom: 10
                                    }}
                                >

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        stroke="#E2E8F0"
                                        vertical={false}
                                    />

                                    <XAxis
                                        dataKey="step"
                                        tick={{ fill: '#64748B', fontSize: 12 }}
                                        axisLine={{ stroke: '#CBD5E1' }}
                                        tickLine={false}
                                        label={{
                                            value: 'Transaction Period (Step)',
                                            position: 'insideBottom',
                                            offset: -5,
                                            fill: '#64748B',
                                            fontSize: 12
                                        }}
                                    />

                                    {/* TRANSACTION COUNT AXIS */}
                                    <YAxis
                                        yAxisId="count"
                                        allowDecimals={false}
                                        tick={{ fill: '#64748B', fontSize: 12 }}
                                        axisLine={false}
                                        tickLine={false}
                                        width={45}
                                        label={{
                                            value: 'Number of Transactions',
                                            angle: -90,
                                            position: 'insideLeft',
                                            fill: '#64748B',
                                            fontSize: 12
                                        }}
                                    />

                                    {/* FRAUD RATE AXIS */}
                                    <YAxis
                                        yAxisId="rate"
                                        orientation="right"
                                        domain={[0, 100]}
                                        tickFormatter={(value) => `${value}%`}
                                        tick={{ fill: '#64748B', fontSize: 12 }}
                                        axisLine={false}
                                        tickLine={false}
                                        width={45}
                                    />

                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#FFFFFF',
                                            border: '1px solid #E2E8F0',
                                            borderRadius: '12px',
                                            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)'
                                        }}
                                        formatter={(value, name) => [
                                            name === 'Fraud Rate'
                                                ? `${Number(value).toFixed(2)}%`
                                                : Number(value).toLocaleString(),
                                            name
                                        ]}
                                        labelFormatter={(label) => `Step ${label}`}
                                    />

                                    <Legend
                                        verticalAlign="top"
                                        align="center"
                                        height={40}
                                    />

                                    {/* FRAUDULENT TRANSACTIONS */}
                                    <Line
                                        yAxisId="count"
                                        type="monotone"
                                        dataKey="fraudulent_transactions"
                                        name="Fraudulent Transactions"
                                        stroke="#7C3AED"
                                        strokeWidth={3}
                                        dot={{ r: 4, fill: '#7C3AED' }}
                                        activeDot={{ r: 7 }}
                                    />

                                    {/* LEGITIMATE TRANSACTIONS */}
                                    <Line
                                        yAxisId="count"
                                        type="monotone"
                                        dataKey="legitimate_transactions"
                                        name="Legitimate Transactions"
                                        stroke="#0D9488"
                                        strokeWidth={3}
                                        dot={{ r: 4, fill: '#0D9488' }}
                                        activeDot={{ r: 7 }}
                                    />

                                    {/* FRAUD RATE */}
                                    <Line
                                        yAxisId="rate"
                                        type="monotone"
                                        dataKey="fraud_rate"
                                        name="Fraud Rate"
                                        stroke="#2563EB"
                                        strokeWidth={3}
                                        dot={{ r: 4, fill: '#2563EB' }}
                                        activeDot={{ r: 7 }}
                                    />

                                </LineChart>

                            </ResponsiveContainer>

                        </div>

                    ) : (

                        <div className="flex h-[340px] items-center justify-center">
                            <p className="text-sm text-[var(--color-text-secondary)]">
                                No fraud trend data available.
                            </p>
                        </div>

                    )}

                </div>

            </div>

        </div>
    )
}

export default FraudTrends
