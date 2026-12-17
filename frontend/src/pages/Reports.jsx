
import { useEffect, useState } from 'react'

import { getReportsData } from '../services/reportsService'

import FraudSummaryReport from '../components/reports/FraudSummaryReport'
import TransactionReport from '../components/reports/TransactionReport'
import RiskAnalysisReport from '../components/reports/RiskAnalysisReport'
import ModelPerformanceReport from '../components/reports/ModelPerformanceReport'
import ReportExport from '../components/reports/ReportExport'

function Reports() {
    const [reportData, setReportData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Retrieve report information from the backend.
    useEffect(() => {
        const fetchReports = async () => {
            try {
                setLoading(true)
                setError('')

                const response = await getReportsData()
                setReportData(response)
            } catch (err) {
                console.error('Reports loading error:', err)

                setError(
                    'Unable to retrieve report data. Please check your backend connection and try again.'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchReports()
    }, [])

    // Format transaction dates for CSV exports.
    const formatDate = (value) =>
        value ? new Date(value).toLocaleString() : '—'

    // Prepare fraud summary CSV data.
    const summaryCSV = reportData
        ? Object.entries(reportData.summary).map(([metric, value]) => ({
            metric: metric.replace(/_/g, ' '),
            value
        }))
        : []

    // Prepare transaction register CSV data.
    const transactionCSV = (reportData?.transactions.items || []).map(
        (transaction) => ({
            transaction_id: transaction.id,
            transaction_step: transaction.step,
            transaction_type: transaction.transaction_type,
            amount: transaction.amount,
            origin_account: transaction.origin_account,
            destination_account: transaction.destination_account,
            old_balance_origin: transaction.old_balance_origin,
            old_balance_destination: transaction.old_balance_destination,
            classification: transaction.prediction?.prediction || 'UNCLASSIFIED',
            fraud_probability: transaction.prediction?.fraud_probability ?? '',
            classification_threshold: transaction.prediction?.threshold ?? '',
            model_name: transaction.prediction?.model_name || '',
            prediction_created_at: formatDate(
                transaction.prediction?.created_at
            ),
            transaction_created_at: formatDate(transaction.created_at)
        })
    )

    // Prepare risk analysis CSV data.
    const riskCSV = reportData
        ? [
            ...reportData.fraudTrends.trends.map((item) => ({
                report_section: 'Fraud Trends',
                transaction_step: item.step,
                total_transactions: item.total_transactions,
                classified_transactions: item.classified_transactions,
                fraudulent_transactions: item.fraudulent_transactions,
                legitimate_transactions: item.legitimate_transactions,
                unclassified_transactions: item.unclassified_transactions,
                fraud_rate: item.fraud_rate,
                fraudulent_transaction_value: item.fraudulent_transaction_value
            })),

            ...reportData.fraudByType.analytics.map((item) => ({
                report_section: 'Fraud by Transaction Type',
                transaction_type: item.transaction_type,
                total_transactions: item.total_transactions,
                fraudulent_transactions: item.fraudulent_transactions,
                legitimate_transactions: item.legitimate_transactions,
                fraud_rate: item.fraud_rate,
                fraudulent_transaction_value: item.fraudulent_transaction_value
            })),

            ...Object.entries(
                reportData.riskDistribution.risk_distribution
            ).map(([category, item]) => ({
                report_section: 'Risk Distribution',
                risk_category: category,
                transaction_count: item.count,
                percentage: item.percentage
            })),

            ...Object.entries(
                reportData.fraudProbability.probability_distribution
            ).map(([range, count]) => ({
                report_section: 'Fraud Probability Distribution',
                probability_range: range,
                transaction_count: count
            }))
        ]
        : []

    // Prepare model performance CSV data.
    const modelCSV = [
        { metric: 'Model Name', value: 'FraudGuard Random Forest Baseline' },
        { metric: 'Algorithm', value: 'Random Forest Classifier' },
        { metric: 'Classification Threshold', value: '50.00%' },
        { metric: 'Number of Estimators', value: '100 Trees' },
        { metric: 'Precision', value: '78.10%' },
        { metric: 'Recall', value: '99.63%' },
        { metric: 'F1-Score', value: '87.56%' },
        { metric: 'ROC-AUC', value: '100.00%' },
        { metric: 'PR-AUC', value: '98.46%' },
        { metric: 'Validation True Negatives', value: 392352 },
        { metric: 'Validation False Positives', value: 78 },
        { metric: 'Validation False Negatives', value: 0 },
        { metric: 'Validation True Positives', value: 244 },
        { metric: 'Total Validation Observations', value: 392674 }
    ]

    // Loading state.
    if (loading) {
        return (
            <div className="dashboard-panel p-8 text-center">
                <p className="font-semibold text-[var(--color-text-primary)]">
                    Generating reports...
                </p>

                <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                    Retrieving transaction, fraud and model information.
                </p>
            </div>
        )
    }

    // Error state.
    if (error) {
        return (
            <div className="dashboard-panel p-8 text-center">
                <p className="font-semibold text-[var(--color-red)]">
                    Report Generation Failed
                </p>

                <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                    {error}
                </p>

                <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="mt-5 rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white"
                >
                    Try Again
                </button>
            </div>
        )
    }

    return (
        <div className="space-y-6">

            {/* Reports page heading */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-extrabold text-[var(--color-text-primary)]">
                        Reports
                    </h1>

                    <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                        Generate, review and export FraudGuard intelligence reports.
                    </p>
                </div>

                <div className="text-xs text-[var(--color-text-muted)]">
                    Generated: {new Date().toLocaleString()}
                </div>
            </div>

            {/* Report retrieval information */}
            <div className="flex flex-wrap gap-2">
                <span className="rounded-lg bg-[var(--color-card-blue)] px-3 py-2 text-xs font-semibold text-[var(--color-blue)]">
                    {reportData.transactions.total} Transactions Retrieved
                </span>

                <span className="rounded-lg bg-[var(--color-card-teal)] px-3 py-2 text-xs font-semibold text-[var(--color-teal)]">
                    {reportData.transactions.pages_retrieved} Page(s) Retrieved
                </span>
            </div>

            {/* 01. Fraud Summary */}
            <div className="report-section space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
                        01. Fraud Summary
                    </h2>

                    <ReportExport
                        reportName="Fraud Summary"
                        reportKey="fraud-summary"
                        data={summaryCSV}
                        reportData={reportData}
                    />
                </div>

                <FraudSummaryReport data={reportData.summary} />
            </div>

            {/* 02. Transaction Register */}
            <div className="report-section space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
                        02. Transaction Register
                    </h2>

                    <ReportExport
                        reportName="Transaction"
                        reportKey="transaction"
                        data={transactionCSV}
                        reportData={reportData}
                    />
                </div>

                <TransactionReport data={reportData.transactions} />
            </div>

            {/* 03. Risk Analysis */}
            <div className="report-section space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
                        03. Risk Analysis
                    </h2>

                    <ReportExport
                        reportName="Risk Analysis"
                        reportKey="risk-analysis"
                        data={riskCSV}
                        reportData={reportData}
                    />
                </div>

                <RiskAnalysisReport data={reportData} />
            </div>

            {/* 04. Model Performance */}
            <div className="report-section space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
                        04. Model Performance
                    </h2>

                    <ReportExport
                        reportName="Model Performance"
                        reportKey="model-performance"
                        data={modelCSV}
                        reportData={reportData}
                    />
                </div>

                <ModelPerformanceReport />
            </div>

        </div>
    )
}

export default Reports
