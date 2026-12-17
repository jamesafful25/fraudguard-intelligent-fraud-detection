

import { useState } from 'react'

function FraudAssessmentForm({ onSubmit, loading, resetSignal }) {

    const initialFormData = {
        step: '',
        type: 'TRANSFER',
        amount: '',
        nameOrig: '',
        oldbalanceOrg: '',
        nameDest: '',
        oldbalanceDest: ''
    }

    const [formData, setFormData] = useState(initialFormData)

    const resetForm = () => {
        setFormData(initialFormData)
    }

    // Reset form when a new assessment is requested
    const [previousResetSignal, setPreviousResetSignal] = useState(resetSignal)

    if (previousResetSignal !== resetSignal) {
        setPreviousResetSignal(resetSignal)
        resetForm()
    }

    const handleChange = (event) => {

        const { name, value } = event.target

        setFormData((currentData) => ({
            ...currentData,
            [name]: value
        }))
    }

    const handleSubmit = (event) => {

        event.preventDefault()

        onSubmit({
            step: Number(formData.step),
            type: formData.type,
            amount: Number(formData.amount),
            nameOrig: formData.nameOrig.trim(),
            oldbalanceOrg: Number(formData.oldbalanceOrg),
            nameDest: formData.nameDest.trim(),
            oldbalanceDest: Number(formData.oldbalanceDest)
        })
    }

    const inputClass =
        "w-full rounded-lg border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-text-primary)] outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-purple-100"

    const labelClass =
        "mb-2 block text-sm font-semibold text-[var(--color-text-primary)]"

    return (

        <section className="dashboard-panel">

            <div className="mb-6">
                <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
                    Transaction Information
                </h2>

                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    Enter the transaction details to assess its fraud risk.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                    <div>
                        <label className={labelClass}>Transaction Step</label>
                        <input type="number" name="step" min="1" step="1" required value={formData.step} onChange={handleChange} placeholder="Enter transaction step" className={inputClass} />
                    </div>

                    <div>
                        <label className={labelClass}>Transaction Type</label>
                        <select name="type" required value={formData.type} onChange={handleChange} className={inputClass}>
                            <option value="TRANSFER">TRANSFER</option>
                            <option value="CASH_OUT">CASH_OUT</option>
                            <option value="CASH_IN">CASH_IN</option>
                            <option value="DEBIT">DEBIT</option>
                            <option value="PAYMENT">PAYMENT</option>
                        </select>
                    </div>

                    <div>
                        <label className={labelClass}>Transaction Amount (GH₵)</label>
                        <input type="number" name="amount" min="0.01" step="any" required value={formData.amount} onChange={handleChange} placeholder="Enter transaction amount" className={inputClass} />
                    </div>

                    <div>
                        <label className={labelClass}>Origin Account</label>
                        <input type="text" name="nameOrig" required value={formData.nameOrig} onChange={handleChange} placeholder="Enter origin account" className={inputClass} />
                    </div>

                    <div>
                        <label className={labelClass}>Origin Balance Before (GH₵)</label>
                        <input type="number" name="oldbalanceOrg" min="0" step="any" required value={formData.oldbalanceOrg} onChange={handleChange} placeholder="Enter origin balance" className={inputClass} />
                    </div>

                    <div>
                        <label className={labelClass}>Destination Account</label>
                        <input type="text" name="nameDest" required value={formData.nameDest} onChange={handleChange} placeholder="Enter destination account" className={inputClass} />
                    </div>

                    <div className="md:col-span-2">
                        <label className={labelClass}>Destination Balance Before (GH₵)</label>
                        <input type="number" name="oldbalanceDest" min="0" step="any" required value={formData.oldbalanceDest} onChange={handleChange} placeholder="Enter destination balance" className={inputClass} />
                    </div>

                </div>

                <div className="flex justify-end border-t border-[var(--color-border)] pt-5">

                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? 'Assessing Transaction...' : 'Assess Transaction'}
                    </button>

                </div>

            </form>

        </section>
    )
}

export default FraudAssessmentForm
