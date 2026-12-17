
import { useEffect, useState } from 'react'

import {
    getFraudMonitoringTransactions,
    getFraudMonitoringStatistics
} from '../services/dashboardService'

import FraudMonitoringStats from '../components/fraud-monitoring/FraudMonitoringStats'
import FraudAlertFilters from '../components/fraud-monitoring/FraudAlertFilters'
import FraudTransactionsTable from '../components/fraud-monitoring/FraudTransactionsTable'
import TransactionDetailsModal from '../components/fraud-monitoring/TransactionDetailsModal'

function FraudAlerts() {
    const [transactions, setTransactions] = useState([])
    const [statistics, setStatistics] = useState({
        total_fraud_alerts: 0,
        high_risk: 0,
        moderate_risk: 0,
        low_risk: 0
    })

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [filters, setFilters] = useState({})

    const [selectedTransaction, setSelectedTransaction] = useState(null)

    // Pagination state
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(10)
    const [total, setTotal] = useState(0)
    const [totalPages, setTotalPages] = useState(0)

    useEffect(() => {
        const fetchFraudMonitoringData = async () => {
            try {
                setLoading(true)
                setError('')

                // Retrieve current page of fraudulent transactions
                const transactionData = await getFraudMonitoringTransactions({
                    page,
                    page_size: pageSize,
                    ...filters
                })

                // Retrieve overall fraud statistics
                const statisticsData = await getFraudMonitoringStatistics(
                    filters
                )

                setTransactions(transactionData.items || [])
                setTotal(transactionData.total || 0)
                setTotalPages(transactionData.total_pages || 0)

                setStatistics(statisticsData)

            } catch (err) {
                console.error('Fraud monitoring error:', err)

                setError(
                    'Unable to load fraud monitoring data. Please check the API connection.'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchFraudMonitoringData()

    }, [filters, page, pageSize])

    const handleApplyFilters = (selectedFilters) => {
        setPage(1)
        setFilters(selectedFilters)
    }

    const handleResetFilters = () => {
        setPage(1)
        setFilters({})
    }

    const handleViewDetails = (transaction) => {
        setSelectedTransaction(transaction)
    }

    const handleCloseDetails = () => {
        setSelectedTransaction(null)
    }

    const handlePageSizeChange = (event) => {
        setPageSize(Number(event.target.value))
        setPage(1)
    }

    const firstRecord = total === 0
        ? 0
        : (page - 1) * pageSize + 1

    const lastRecord = Math.min(page * pageSize, total)

    return (
        <section className="space-y-6">

            <div>
                <h1 className="text-2xl font-bold text-slate-800">
                    Fraud Monitoring
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Monitor and investigate transactions classified as fraudulent.
                </p>
            </div>

            <FraudAlertFilters
                onApply={handleApplyFilters}
                onReset={handleResetFilters}
            />

            {loading && (
                <div className="dashboard-panel">
                    <p className="text-sm text-slate-500">
                        Loading fraudulent transactions...
                    </p>
                </div>
            )}

            {error && (
                <div className="dashboard-panel">
                    <p className="text-sm text-red-600">
                        {error}
                    </p>
                </div>
            )}

            {!loading && !error && (
                <>
                    <FraudMonitoringStats
                        statistics={statistics}
                    />

                    <FraudTransactionsTable
                        transactions={transactions}
                        onViewDetails={handleViewDetails}
                    />

                    <div className="fraud-pagination">

                        <div className="fraud-pagination-info">
                            Showing {firstRecord}–{lastRecord} of {total} transactions
                        </div>

                        <div className="fraud-pagination-controls">

                            <label htmlFor="fraud-page-size">
                                Rows per page
                            </label>

                            <select
                                id="fraud-page-size"
                                value={pageSize}
                                onChange={handlePageSizeChange}
                            >
                                <option value="10">10</option>
                                <option value="25">25</option>
                                <option value="50">50</option>
                                <option value="100">100</option>
                            </select>

                            <span className="fraud-pagination-page">
                                Page {totalPages === 0 ? 0 : page} of {totalPages}
                            </span>

                            <button
                                type="button"
                                disabled={page <= 1 || loading}
                                onClick={() => setPage(current => current - 1)}
                            >
                                Previous
                            </button>

                            <button
                                type="button"
                                disabled={page >= totalPages || loading}
                                onClick={() => setPage(current => current + 1)}
                            >
                                Next
                            </button>

                        </div>

                    </div>
                </>
            )}

            {selectedTransaction && (
                <TransactionDetailsModal
                    transaction={selectedTransaction}
                    onClose={handleCloseDetails}
                />
            )}

        </section>
    )
}

export default FraudAlerts
