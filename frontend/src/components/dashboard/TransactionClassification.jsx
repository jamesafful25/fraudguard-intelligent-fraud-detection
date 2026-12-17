
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip
} from 'recharts'


function TransactionClassification({ statistics }) {

    const total = statistics.total_transactions || 0

    const categories = [
        {
            name: 'Legitimate',
            value: statistics.legitimate_transactions || 0,
            color: '#2563EB',
            className: 'classification-item-blue',
        },
        {
            name: 'Fraudulent',
            value: statistics.fraudulent_transactions || 0,
            color: '#0D9488',
            className: 'classification-item-teal',
        },
        {
            name: 'Unclassified',
            value: statistics.unclassified_transactions || 0,
            color: '#64748B',
            className: 'classification-item-grey',
        },
    ]

    const formatPercentage = (value) => {
        return total > 0
            ? `${((value / total) * 100).toFixed(1)}%`
            : '0.0%'
    }

    return (
        <div className="dashboard-panel">

            <div>
                <h2 className="dashboard-panel-title">
                    Transaction Classification
                </h2>

                <p className="dashboard-panel-description">
                    Distribution of transactions by classification status.
                </p>
            </div>

            <div className="classification-content grid grid-cols-1 items-center gap-5 md:grid-cols-2">

                {/* DOUGHNUT CHART */}
                <div className="classification-chart-tile">

                    <div className="relative h-[260px] w-full">

                        <ResponsiveContainer width="100%" height="100%">

                            <PieChart>

                                <Pie
                                    data={categories}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={65}
                                    outerRadius={95}
                                    paddingAngle={3}
                                    stroke="none"
                                >
                                    {categories.map((category) => (
                                        <Cell
                                            key={category.name}
                                            fill={category.color}
                                        />
                                    ))}
                                </Pie>

                                <Tooltip
                                    formatter={(value, name) => [
                                        Number(value).toLocaleString(),
                                        name
                                    ]}
                                />

                            </PieChart>

                        </ResponsiveContainer>

                        {/* TOTAL TRANSACTIONS */}
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">

                            <div className="classification-total">

                                <p className="classification-total-value">
                                    {total.toLocaleString()}
                                </p>

                                <p className="classification-total-label">
                                    Total Transactions
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

                {/* CLASSIFICATION SUMMARY */}
                <div className="space-y-3">

                    {categories.map((category) => (

                        <div
                            key={category.name}
                            className={`classification-item ${category.className}`}
                        >

                            <div className="flex items-center justify-between gap-3">

                                <div className="flex items-center gap-2">

                                    <span
                                        className="h-3 w-3 shrink-0 rounded-full"
                                        style={{
                                            backgroundColor: category.color
                                        }}
                                    />

                                    <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                                        {category.name}
                                    </span>

                                </div>

                                <div className="text-right">

                                    <p className="classification-item-value">
                                        {category.value.toLocaleString()}
                                    </p>

                                    <p className="text-xs text-[var(--color-text-secondary)]">
                                        {formatPercentage(category.value)}
                                    </p>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    )
}

export default TransactionClassification
