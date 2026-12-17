
import { useState } from 'react'
import { Search, Filter, RotateCcw } from 'lucide-react'

function TransactionFilters({ onApply, onReset }) {

    const [transactionId, setTransactionId] = useState('')
    const [transactionType, setTransactionType] = useState('')
    const [fraudStatus, setFraudStatus] = useState('')
    const [startDate, setStartDate] = useState('')
    const [endDate, setEndDate] = useState('')

    const handleApply = () => {
        onApply({
            transaction_id: transactionId
                ? Number(transactionId)
                : undefined,
            transaction_type: transactionType || undefined,
            fraud_status: fraudStatus || undefined,
            start_date: startDate || undefined,
            end_date: endDate || undefined
        })
    }

    const handleReset = () => {
        setTransactionId('')
        setTransactionType('')
        setFraudStatus('')
        setStartDate('')
        setEndDate('')

        onReset()
    }

    return (
        <section className="dashboard-panel">

            <div className="flex items-center gap-2 mb-5">
                <Filter size={19} className="text-[var(--color-primary)]" />

                <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
                    Transaction Filters
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">

                <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-2">
                        Transaction ID
                    </label>

                    <div className="relative">
                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="number"
                            min="1"
                            value={transactionId}
                            onChange={(event) => setTransactionId(event.target.value)}
                            placeholder="Enter ID"
                            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[var(--color-primary)]"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-2">
                        Transaction Type
                    </label>

                    <select
                        value={transactionType}
                        onChange={(event) => setTransactionType(event.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
                    >
                        <option value="">All Types</option>
                        <option value="TRANSFER">TRANSFER</option>
                        <option value="CASH_OUT">CASH_OUT</option>
                        <option value="CASH_IN">CASH_IN</option>
                        <option value="DEBIT">DEBIT</option>
                        <option value="PAYMENT">PAYMENT</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-2">
                        Classification
                    </label>

                    <select
                        value={fraudStatus}
                        onChange={(event) => setFraudStatus(event.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
                    >
                        <option value="">All Classifications</option>
                        <option value="FRAUD">Fraudulent</option>
                        <option value="LEGITIMATE">Legitimate</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-2">
                        Start Date
                    </label>

                    <input
                        type="date"
                        value={startDate}
                        max={endDate || undefined}
                        onChange={(event) => setStartDate(event.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-2">
                        End Date
                    </label>

                    <input
                        type="date"
                        value={endDate}
                        min={startDate || undefined}
                        onChange={(event) => setEndDate(event.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
                    />
                </div>

            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 mt-5">

                <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                    <RotateCcw size={16} />
                    Reset
                </button>

                <button
                    type="button"
                    onClick={handleApply}
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                >
                    <Search size={16} />
                    Apply Filters
                </button>

            </div>

        </section>
    )
}

export default TransactionFilters
