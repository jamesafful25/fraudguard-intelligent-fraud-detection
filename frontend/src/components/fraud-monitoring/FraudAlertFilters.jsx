
import { useState } from 'react'
import { Search, RotateCcw, Filter } from 'lucide-react'

function FraudAlertFilters({ onApply, onReset }) {

    const [transactionId, setTransactionId] = useState('')
    const [transactionType, setTransactionType] = useState('')
    const [startDate, setStartDate] = useState('')
    const [endDate, setEndDate] = useState('')

    const handleApply = () => {

        onApply({
            transaction_id: transactionId || undefined,
            transaction_type: transactionType || undefined,
            start_date: startDate || undefined,
            end_date: endDate || undefined
        })

    }

    const handleReset = () => {

        setTransactionId('')
        setTransactionType('')
        setStartDate('')
        setEndDate('')

        onReset()

    }

    return (

        <section className="dashboard-panel mt-6">

            {/* FILTER HEADING */}
            <div className="flex items-center gap-3">

                <div className="fraud-filter-heading-icon">
                    <Filter size={20} />
                </div>

                <div>
                    <h2 className="dashboard-panel-title">
                        Fraud Alert Filters
                    </h2>

                    <p className="dashboard-panel-description">
                        Find fraudulent transactions using specific criteria.
                    </p>
                </div>

            </div>


            {/* FILTER INPUTS */}
            <div className="fraud-filter-grid mt-6">

                {/* TRANSACTION ID */}
                <div className="fraud-filter-field">

                    <label htmlFor="fraud-transaction-id">
                        Transaction ID
                    </label>

                    <input
                        id="fraud-transaction-id"
                        type="number"
                        min="1"
                        placeholder="Enter transaction ID"
                        value={transactionId}
                        onChange={(event) => setTransactionId(event.target.value)}
                    />

                </div>


                {/* TRANSACTION TYPE */}
                <div className="fraud-filter-field">

                    <label htmlFor="fraud-transaction-type">
                        Transaction Type
                    </label>

                    <select
                        id="fraud-transaction-type"
                        value={transactionType}
                        onChange={(event) => setTransactionType(event.target.value)}
                    >
                        <option value="">All transaction types</option>
                        <option value="TRANSFER">Transfer</option>
                        <option value="CASH_OUT">Cash Out</option>
                        <option value="CASH_IN">Cash In</option>
                        <option value="DEBIT">Debit</option>
                        <option value="PAYMENT">Payment</option>
                    </select>

                </div>


                {/* START DATE */}
                <div className="fraud-filter-field">

                    <label htmlFor="fraud-start-date">
                        Start Date
                    </label>

                    <input
                        id="fraud-start-date"
                        type="date"
                        value={startDate}
                        max={endDate || undefined}
                        onChange={(event) => setStartDate(event.target.value)}
                    />

                </div>


                {/* END DATE */}
                <div className="fraud-filter-field">

                    <label htmlFor="fraud-end-date">
                        End Date
                    </label>

                    <input
                        id="fraud-end-date"
                        type="date"
                        value={endDate}
                        min={startDate || undefined}
                        onChange={(event) => setEndDate(event.target.value)}
                    />

                </div>

            </div>


            {/* FILTER ACTIONS */}
            <div className="fraud-filter-actions">

                <button
                    type="button"
                    className="fraud-filter-apply"
                    onClick={handleApply}
                >
                    <Search size={17} />
                    Apply Filters
                </button>

                <button
                    type="button"
                    className="fraud-filter-reset"
                    onClick={handleReset}
                >
                    <RotateCcw size={16} />
                    Reset
                </button>

            </div>

        </section>

    )

}

export default FraudAlertFilters
