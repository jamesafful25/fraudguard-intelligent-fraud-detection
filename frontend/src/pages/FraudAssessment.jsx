
import { useState } from 'react'

import { assessTransaction } from '../services/fraudAssessmentService'

import FraudAssessmentForm from '../components/fraud-assessment/FraudAssessmentForm'
import FraudAssessmentResult from '../components/fraud-assessment/FraudAssessmentResult'

function FraudAssessment() {

    const [result, setResult] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [resetSignal, setResetSignal] = useState(0)

    // Submit transaction for fraud assessment
    const handleAssessment = async (transactionData) => {

        setLoading(true)
        setError('')
        setResult(null)

        try {

            const prediction = await assessTransaction(transactionData)

            setResult(prediction)

        } catch (error) {

            console.error('Fraud Assessment error:', error)

            setError(
                error.response?.data?.detail ||
                'Unable to assess this transaction. Please try again.'
            )

        } finally {

            setLoading(false)

        }
    }

    // Start a new assessment
    const handleNewAssessment = () => {

        setResult(null)
        setError('')
        setResetSignal((current) => current + 1)

    }

    return (

        <div className="space-y-6">

            {/* PAGE HEADING */}

            <div>
                <h1 className="text-2xl font-extrabold text-[var(--color-text-primary)]">
                    Fraud Assessment
                </h1>

                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    Evaluate transaction details and identify potential fraudulent activity.
                </p>
            </div>

            {/* ASSESSMENT FORM */}

            <FraudAssessmentForm
                onSubmit={handleAssessment}
                loading={loading}
                resetSignal={resetSignal}
            />

            {/* ERROR MESSAGE */}

            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                    {error}
                </div>
            )}

            {/* NEW ASSESSMENT BUTTON */}

            {result && (
                <div className="flex justify-end">
                    <button
                        type="button"
                        onClick={handleNewAssessment}
                        className="rounded-lg border border-[var(--color-primary)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-purple-50"
                    >
                        New Assessment
                    </button>
                </div>
            )}

            {/* ASSESSMENT RESULT */}

            {result && (
                <FraudAssessmentResult result={result} />
            )}

        </div>
    )
}

export default FraudAssessment
