
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip
} from 'recharts'


function RiskDistribution({ data }) {

    // Extract total classified transactions
    const total = data?.total_classified_transactions || 0

    // Extract risk category statistics
    const distribution = data?.risk_distribution || {}

    // Prepare chart data
    const categories = [
        {
            name: 'Low Risk',
            value: distribution.low_risk?.count || 0,
            percentage: distribution.low_risk?.percentage || 0,
            color: '#2563EB',
            className: 'classification-item-blue',
        },
        {
            name: 'Moderate Risk',
            value: distribution.moderate_risk?.count || 0,
            percentage: distribution.moderate_risk?.percentage || 0,
            color: '#0D9488',
            className: 'classification-item-teal',
        },
        {
            name: 'High Risk',
            value: distribution.high_risk?.count || 0,
            percentage: distribution.high_risk?.percentage || 0,
            color: '#7C3AED',
            className: 'classification-item-purple',
        },
    ]


    return (

        <div className="dashboard-panel">

            {/* CHART HEADING */}
            <div>

                <h2 className="dashboard-panel-title">
                    Risk Distribution
                </h2>

                <p className="dashboard-panel-description">
                    Distribution of classified transactions across risk levels.
                </p>

            </div>


            {/* CHART CONTENT */}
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


                        {/* CENTRE TOTAL */}
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">

                            <div className="classification-total">

                                <p className="classification-total-value">
                                    {total.toLocaleString()}
                                </p>

                                <p className="classification-total-label">
                                    Classified Transactions
                                </p>

                            </div>

                        </div>

                    </div>

                </div>


                {/* RISK CATEGORY LEGEND */}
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
                                        {category.percentage.toFixed(1)}%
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


export default RiskDistribution
