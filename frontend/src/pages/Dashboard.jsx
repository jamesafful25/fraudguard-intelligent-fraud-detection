
import { useEffect, useState } from 'react'

import {
    Activity,
    ShieldAlert,
    Wallet,
    Percent
} from 'lucide-react'

import {
    getDashboardStatistics,
    getTransactionTrends,
    getFraudTrends,
    getRiskDistribution,
    getTransactionValueAnalysis,
    getRecentFraudAlerts
} from '../services/dashboardService'

import StatCard from '../components/dashboard/StatCard'
import TransactionClassification from '../components/dashboard/TransactionClassification'
import RecentFraudAlerts from '../components/dashboard/RecentFraudAlerts'

import TransactionTrends from '../components/charts/TransactionTrends'
import FraudTrends from '../components/charts/FraudTrends'
import RiskDistribution from '../components/charts/RiskDistribution'
import TransactionValueAnalysis from '../components/charts/TransactionValueAnalysis'


function Dashboard() {

    const [statistics, setStatistics] = useState(null)
    const [trends, setTrends] = useState([])
    const [fraudTrends, setFraudTrends] = useState([])
    const [riskDistribution, setRiskDistribution] = useState(null)
    const [transactionValueData, setTransactionValueData] = useState(null)
    const [recentFraudAlerts, setRecentFraudAlerts] = useState([])

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [trendsLoading, setTrendsLoading] = useState(true)
    const [trendsError, setTrendsError] = useState('')

    const [fraudTrendsLoading, setFraudTrendsLoading] = useState(true)
    const [fraudTrendsError, setFraudTrendsError] = useState('')

    const [riskLoading, setRiskLoading] = useState(true)
    const [riskError, setRiskError] = useState('')

    const [valueLoading, setValueLoading] = useState(true)
    const [valueError, setValueError] = useState('')

    const [alertsLoading, setAlertsLoading] = useState(true)
    const [alertsError, setAlertsError] = useState('')


    useEffect(() => {

        // Retrieve dashboard statistics
        const fetchDashboardData = async () => {

            try {
                setLoading(true)
                setError('')

                const data = await getDashboardStatistics()

                setStatistics(data)

            } catch (err) {

                console.error('Dashboard statistics error:', err)

                setError(
                    'Unable to load dashboard statistics. Please check the API connection.'
                )

            } finally {

                setLoading(false)

            }
        }


        // Retrieve transaction trends
        const fetchTransactionTrends = async () => {

            try {
                setTrendsLoading(true)
                setTrendsError('')

                const data = await getTransactionTrends()

                setTrends(data.trends || [])

            } catch (err) {

                console.error('Transaction trends error:', err)

                setTrendsError('Unable to load transaction trends.')

            } finally {

                setTrendsLoading(false)

            }
        }


        // Retrieve fraud trends
        const fetchFraudTrends = async () => {

            try {
                setFraudTrendsLoading(true)
                setFraudTrendsError('')

                const data = await getFraudTrends()

                setFraudTrends(data.trends || [])

            } catch (err) {

                console.error('Fraud trends error:', err)

                setFraudTrendsError('Unable to load fraud trends.')

            } finally {

                setFraudTrendsLoading(false)

            }
        }


        // Retrieve risk distribution
        const fetchRiskDistribution = async () => {

            try {
                setRiskLoading(true)
                setRiskError('')

                const data = await getRiskDistribution()

                setRiskDistribution(data)

            } catch (err) {

                console.error('Risk distribution error:', err)

                setRiskError('Unable to load risk distribution.')

            } finally {

                setRiskLoading(false)

            }
        }


        // Retrieve transaction value analysis
        const fetchTransactionValueAnalysis = async () => {

            try {
                setValueLoading(true)
                setValueError('')

                const data = await getTransactionValueAnalysis()

                setTransactionValueData(data)

            } catch (err) {

                console.error('Transaction value analysis error:', err)

                setValueError('Unable to load transaction value analysis.')

            } finally {

                setValueLoading(false)

            }
        }


        // Retrieve recent fraudulent transactions
        const fetchRecentFraudAlerts = async () => {

            try {
                setAlertsLoading(true)
                setAlertsError('')

                const data = await getRecentFraudAlerts()

                setRecentFraudAlerts(data.items || [])

            } catch (err) {

                console.error('Recent fraud alerts error:', err)

                setAlertsError('Unable to load recent fraud alerts.')

            } finally {

                setAlertsLoading(false)

            }
        }


        // Execute all dashboard requests
        fetchDashboardData()
        fetchTransactionTrends()
        fetchFraudTrends()
        fetchRiskDistribution()
        fetchTransactionValueAnalysis()
        fetchRecentFraudAlerts()

    }, [])


    // Format monetary values in Ghana cedis
    const formatCurrency = (amount) => {

        return new Intl.NumberFormat('en-GH', {
            style: 'currency',
            currency: 'GHS',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(amount || 0)

    }


    return (

        <section>

            {/* DASHBOARD HEADING */}
            <div>

                <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
                    FraudGuard Overview
                </h1>

                <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                    Fraud detection and transaction monitoring dashboard.
                </p>

            </div>


            {/* DASHBOARD STATISTICS */}
            {loading && (

                <p className="mt-6 text-sm text-[var(--color-text-secondary)]">
                    Loading dashboard statistics...
                </p>

            )}

            {error && (

                <p className="mt-6 text-sm text-[var(--color-red)]">
                    {error}
                </p>

            )}

            {!loading && !error && statistics && (

                <>

                    {/* FOUR KPI CARDS */}
                    <div className="stat-card-grid mt-7">

                        <StatCard
                            title="Total Transactions"
                            value={statistics.total_transactions.toLocaleString()}
                            icon={Activity}
                            color="stat-icon-blue"
                            description="All recorded transactions"
                        />

                        <StatCard
                            title="Fraudulent Transactions"
                            value={statistics.fraudulent_transactions.toLocaleString()}
                            icon={ShieldAlert}
                            color="stat-icon-teal"
                            description="Transactions classified as fraudulent"
                        />

                        <StatCard
                            title="Transaction Value"
                            value={formatCurrency(statistics.total_transaction_value)}
                            icon={Wallet}
                            color="stat-icon-purple"
                            description="Total value processed"
                        />

                        <StatCard
                            title="Fraud Rate"
                            value={`${statistics.fraud_rate.toFixed(2)}%`}
                            icon={Percent}
                            color="stat-icon-amber"
                            description="Of classified transactions"
                        />

                    </div>


                    {/* TRANSACTION CLASSIFICATION */}
                    <div className="mt-6 w-full">

                        <TransactionClassification
                            statistics={statistics}
                        />

                    </div>

                </>

            )}


            {/* TRANSACTION TRENDS */}
            <div className="mt-6 w-full">

                {trendsLoading && (

                    <div className="dashboard-panel">
                        <p className="text-sm text-[var(--color-text-secondary)]">
                            Loading transaction trends...
                        </p>
                    </div>

                )}

                {trendsError && (

                    <div className="dashboard-panel">
                        <p className="text-sm text-[var(--color-red)]">
                            {trendsError}
                        </p>
                    </div>

                )}

                {!trendsLoading && !trendsError && (

                    <TransactionTrends trends={trends} />

                )}

            </div>


            {/* FRAUD TRENDS */}
            <div className="mt-6 w-full">

                {fraudTrendsLoading && (

                    <div className="dashboard-panel">
                        <p className="text-sm text-[var(--color-text-secondary)]">
                            Loading fraud trends...
                        </p>
                    </div>

                )}

                {fraudTrendsError && (

                    <div className="dashboard-panel">
                        <p className="text-sm text-[var(--color-red)]">
                            {fraudTrendsError}
                        </p>
                    </div>

                )}

                {!fraudTrendsLoading && !fraudTrendsError && (

                    <FraudTrends trends={fraudTrends} />

                )}

            </div>


            {/* RISK DISTRIBUTION */}
            <div className="mt-6 w-full">

                {riskLoading && (

                    <div className="dashboard-panel">
                        <p className="text-sm text-[var(--color-text-secondary)]">
                            Loading risk distribution...
                        </p>
                    </div>

                )}

                {riskError && (

                    <div className="dashboard-panel">
                        <p className="text-sm text-[var(--color-red)]">
                            {riskError}
                        </p>
                    </div>

                )}

                {!riskLoading && !riskError && riskDistribution && (

                    <RiskDistribution data={riskDistribution} />

                )}

            </div>


            {/* TRANSACTION VALUE ANALYSIS */}
            <div className="mt-6 w-full">

                {valueLoading && (

                    <div className="dashboard-panel">
                        <p className="text-sm text-[var(--color-text-secondary)]">
                            Loading transaction value analysis...
                        </p>
                    </div>

                )}

                {valueError && (

                    <div className="dashboard-panel">
                        <p className="text-sm text-[var(--color-red)]">
                            {valueError}
                        </p>
                    </div>

                )}

                {!valueLoading && !valueError && transactionValueData && (

                    <TransactionValueAnalysis
                        data={transactionValueData}
                    />

                )}

            </div>


            {/* RECENT FRAUD ALERTS */}
            <div className="mt-6 w-full">

                <RecentFraudAlerts
                    data={recentFraudAlerts}
                    loading={alertsLoading}
                    error={alertsError}
                />

            </div>

        </section>

    )

}

export default Dashboard
