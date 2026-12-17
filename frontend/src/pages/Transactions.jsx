
import { useCallback, useEffect, useState } from 'react'

import {
    getTransactions,
    getTransactionStatistics
} from '../services/dashboardService'

import TransactionStats from '../components/transactions/TransactionStats'
import TransactionFilters from '../components/transactions/TransactionFilters'
import TransactionTable from '../components/transactions/TransactionTable'
import TransactionDetailsModal from '../components/transactions/TransactionDetailsModal'

function Transactions() {

    const [transactions, setTransactions] = useState([])
    const [statistics, setStatistics] = useState({})
    const [selectedTransaction, setSelectedTransaction] = useState(null)

    const [filters, setFilters] = useState({})

    const [page, setPage] = useState(1)
    const [pageSize] = useState(10)
    const [total, setTotal] = useState(0)
    const [totalPages, setTotalPages] = useState(0)

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const fetchTransactions = useCallback(async () => {

        setLoading(true)
        setError('')

        try {

            const [transactionResponse, statisticsResponse] =
                await Promise.all([
                    getTransactions({
                        page,
                        page_size: pageSize,
                        ...filters
                    }),

                    getTransactionStatistics(filters)
                ])

            setTransactions(transactionResponse.items || [])
            setTotal(transactionResponse.total || 0)
            setTotalPages(transactionResponse.total_pages || 0)

            setStatistics(statisticsResponse || {})

        } catch (error) {

            console.error('Transaction Explorer error:', error)

            setError(
                error.response?.data?.detail ||
                'Unable to retrieve transaction records. Please try again.'
            )

        } finally {

            setLoading(false)

        }

    }, [page, pageSize, filters])

    useEffect(() => {
        fetchTransactions()
    }, [fetchTransactions])

    const handleApplyFilters = (newFilters) => {
        setPage(1)
        setFilters(newFilters)
    }

    const handleResetFilters = () => {
        setPage(1)
        setFilters({})
    }

    const handlePreviousPage = () => {
        setPage((currentPage) => Math.max(1, currentPage - 1))
    }

    const handleNextPage = () => {
        setPage((currentPage) => Math.min(totalPages, currentPage + 1))
    }

    return (

        <div className="space-y-6">

            {/* PAGE HEADING */}

            <div>
                <h1 className="text-2xl font-extrabold text-[var(--color-text-primary)]">
                    Transaction Explorer
                </h1>

                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    Search, filter and examine recorded transactions.
                </p>
            </div>

            {/* TRANSACTION STATISTICS */}

            <TransactionStats statistics={statistics} />

            {/* TRANSACTION FILTERS */}

            <TransactionFilters
                onApply={handleApplyFilters}
                onReset={handleResetFilters}
            />

            {/* ERROR MESSAGE */}

            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                    {error}
                </div>
            )}

            {/* TRANSACTION TABLE */}

            {loading ? (

                <section className="dashboard-panel">
                    <div className="py-12 text-center text-sm font-medium text-[var(--color-text-secondary)]">
                        Loading transactions...
                    </div>
                </section>

            ) : (

                <TransactionTable
                    transactions={transactions}
                    onViewDetails={setSelectedTransaction}
                />

            )}

            {/* PAGINATION */}

            <div className="dashboard-panel flex flex-wrap items-center justify-between gap-4">

                <p className="text-sm text-[var(--color-text-secondary)]">
                    Showing {total === 0 ? 0 : ((page - 1) * pageSize) + 1}
                    {'–'}
                    {Math.min(page * pageSize, total)}
                    {' '}of {total.toLocaleString()} transactions
                </p>

                <div className="flex items-center gap-3">

                    <button
                        type="button"
                        onClick={handlePreviousPage}
                        disabled={page <= 1 || loading}
                        className="rounded-lg border border-[var(--color-border)] bg-white px-4 py-2 text-sm font-semibold text-[var(--color-text-secondary)] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Previous
                    </button>

                    <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                        Page {totalPages === 0 ? 0 : page} of {totalPages}
                    </span>

                    <button
                        type="button"
                        onClick={handleNextPage}
                        disabled={page >= totalPages || loading}
                        className="rounded-lg border border-[var(--color-border)] bg-white px-4 py-2 text-sm font-semibold text-[var(--color-text-secondary)] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Next
                    </button>

                </div>

            </div>

            {/* TRANSACTION DETAILS MODAL */}

            {selectedTransaction && (
                <TransactionDetailsModal
                    transaction={selectedTransaction}
                    onClose={() => setSelectedTransaction(null)}
                />
            )}

        </div>
    )
}

export default Transactions
