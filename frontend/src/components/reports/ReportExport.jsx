
import { Download, FileSpreadsheet, FileText } from 'lucide-react'
import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'

function ReportExport({ reportName, reportKey, data, reportData }) {
    const formatLabel = (value) =>
        String(value)
            .replace(/([a-z])([A-Z])/g, '$1 $2')
            .replace(/_/g, ' ')
            .replace(/\b\w/g, (letter) => letter.toUpperCase())

    const formatNumber = (value) => {
        if (value === null || value === undefined || value === '') return '—'

        if (typeof value === 'number') {
            return value.toLocaleString('en-US', {
                maximumFractionDigits: 2
            })
        }

        return String(value)
    }

    const formatPercentage = (value) =>
        `${(Number(value || 0) * 100).toFixed(2)}%`

    // CSV export.
    const escapeCSV = (value) => {
        const text = String(value ?? '')
        return `"${text.replace(/"/g, '""')}"`
    }

    const downloadCSV = () => {
        if (!data || data.length === 0) {
            window.alert('There is no data available to export.')
            return
        }

        const headers = [
            ...new Set(data.flatMap((item) => Object.keys(item)))
        ]

        const rows = data.map((item) =>
            headers.map((header) => escapeCSV(item[header])).join(',')
        )

        const csvContent = [
            headers.map(escapeCSV).join(','),
            ...rows
        ].join('\n')

        const blob = new Blob(
            ['\uFEFF' + csvContent],
            { type: 'text/csv;charset=utf-8;' }
        )

        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')

        link.href = url
        link.download = `${reportName.toLowerCase().replace(/\s+/g, '-')}-report.csv`

        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    }

    // PDF header.
    const addPDFHeader = (doc, title) => {
        const pageWidth = doc.internal.pageSize.getWidth()

        doc.setFillColor(59, 7, 100)
        doc.rect(0, 0, pageWidth, 35, 'F')

        doc.setTextColor(255, 255, 255)
        doc.setFont('helvetica', 'bold')
        doc.setFontSize(19)
        doc.text('FraudGuard', 14, 15)

        doc.setFont('helvetica', 'normal')
        doc.setFontSize(10)
        doc.text('Intelligent Fraud Detection', 14, 22)

        doc.setFont('helvetica', 'bold')
        doc.setFontSize(12)
        doc.text(title, 14, 30)

        doc.setTextColor(30, 41, 59)
        doc.setFontSize(9)
        doc.text(
            `Generated: ${new Date().toLocaleString()}`,
            pageWidth - 14,
            43,
            { align: 'right' }
        )
    }

    // PDF table builder.
    const addPDFTable = (doc, title, headers, rows, startY) => {
        const pageWidth = doc.internal.pageSize.getWidth()

        doc.setFont('helvetica', 'bold')
        doc.setFontSize(11)
        doc.setTextColor(59, 7, 100)
        doc.text(title, 14, startY)

        autoTable(doc, {
            startY: startY + 5,
            head: [headers],
            body: rows,
            theme: 'grid',
            margin: {
                left: 14,
                right: 14,
                bottom: 18
            },
            styles: {
                font: 'helvetica',
                fontSize: 8,
                cellPadding: 3,
                textColor: [30, 41, 59],
                lineColor: [226, 232, 240],
                lineWidth: 0.2,
                overflow: 'linebreak'
            },
            headStyles: {
                fillColor: [59, 7, 100],
                textColor: [255, 255, 255],
                fontStyle: 'bold'
            },
            alternateRowStyles: {
                fillColor: [248, 250, 252]
            },
            didDrawPage: () => {
                doc.setDrawColor(226, 232, 240)
                doc.line(
                    14,
                    doc.internal.pageSize.getHeight() - 13,
                    pageWidth - 14,
                    doc.internal.pageSize.getHeight() - 13
                )
            }
        })

        return doc.lastAutoTable.finalY + 12
    }

    // PDF footer and page numbering.
    const addPDFFooter = (doc) => {
        const pageCount = doc.internal.getNumberOfPages()

        for (let page = 1; page <= pageCount; page++) {
            doc.setPage(page)

            const pageWidth = doc.internal.pageSize.getWidth()
            const pageHeight = doc.internal.pageSize.getHeight()

            doc.setFont('helvetica', 'normal')
            doc.setFontSize(8)
            doc.setTextColor(100, 116, 139)

            doc.text(
                'FraudGuard | Confidential Report',
                14,
                pageHeight - 7
            )

            doc.text(
                `Page ${page} of ${pageCount}`,
                pageWidth - 14,
                pageHeight - 7,
                { align: 'right' }
            )
        }
    }

    // Generate and download the selected PDF report.
    const exportPDF = () => {
        if (!reportData) {
            window.alert('Report data is not available. Please try again.')
            return
        }

        const doc = new jsPDF({
            orientation: reportKey === 'transaction' ? 'landscape' : 'portrait',
            unit: 'mm',
            format: 'a4'
        })

        let currentY = 54

        addPDFHeader(doc, `${reportName} Report`)

        // 1. Fraud Summary.
        if (reportKey === 'fraud-summary') {
            const summary = reportData.summary || {}

            const rows = Object.entries(summary).map(([key, value]) => [
                formatLabel(key),
                formatNumber(value)
            ])

            if (rows.length === 0) {
                window.alert('No fraud summary information is available.')
                return
            }

            addPDFTable(
                doc,
                'Transaction and Fraud Summary',
                ['Metric', 'Value'],
                rows,
                currentY
            )
        }

        // 2. Transaction Register.
        else if (reportKey === 'transaction') {
            const transactions = reportData.transactions?.items || []

            if (transactions.length === 0) {
                window.alert('No transaction records are available.')
                return
            }

            const rows = transactions.map((transaction) => [
                formatNumber(transaction.id),
                formatNumber(transaction.step),
                transaction.transaction_type || '—',
                formatNumber(transaction.amount),
                transaction.origin_account || '—',
                transaction.destination_account || '—',
                transaction.prediction?.prediction || 'UNCLASSIFIED',
                transaction.prediction?.fraud_probability != null
                    ? formatPercentage(transaction.prediction.fraud_probability)
                    : '—'
            ])

            addPDFTable(
                doc,
                'Transaction Register',
                [
                    'ID',
                    'Step',
                    'Type',
                    'Amount',
                    'Origin Account',
                    'Destination Account',
                    'Classification',
                    'Fraud Probability'
                ],
                rows,
                currentY
            )
        }

        // 3. Risk Analysis.
        else if (reportKey === 'risk-analysis') {
            const trends = reportData.fraudTrends?.trends || []
            const distribution =
                reportData.riskDistribution?.risk_distribution || {}
            const fraudByType = reportData.fraudByType?.analytics || []
            const probability = reportData.fraudProbability || {}

            if (
                trends.length === 0 &&
                Object.keys(distribution).length === 0 &&
                fraudByType.length === 0 &&
                !probability.total_predictions
            ) {
                window.alert('No risk analysis information is available.')
                return
            }

            if (Object.keys(distribution).length > 0) {
                currentY = addPDFTable(
                    doc,
                    'Risk Distribution',
                    ['Risk Category', 'Transactions', 'Percentage'],
                    Object.entries(distribution).map(([category, item]) => [
                        formatLabel(category),
                        formatNumber(item.count),
                        `${formatNumber(item.percentage)}%`
                    ]),
                    currentY
                )
            }

            if (trends.length > 0) {
                currentY = addPDFTable(
                    doc,
                    'Fraud Trends by Transaction Period',
                    [
                        'Step',
                        'Total',
                        'Classified',
                        'Fraud',
                        'Legitimate',
                        'Unclassified',
                        'Fraud Rate'
                    ],
                    trends.map((item) => [
                        formatNumber(item.step),
                        formatNumber(item.total_transactions),
                        formatNumber(item.classified_transactions),
                        formatNumber(item.fraudulent_transactions),
                        formatNumber(item.legitimate_transactions),
                        formatNumber(item.unclassified_transactions),
                        `${formatNumber(item.fraud_rate)}%`
                    ]),
                    currentY
                )
            }

            if (fraudByType.length > 0) {
                currentY = addPDFTable(
                    doc,
                    'Fraud Analysis by Transaction Type',
                    [
                        'Transaction Type',
                        'Total',
                        'Fraud',
                        'Legitimate',
                        'Fraud Rate',
                        'Fraud Value'
                    ],
                    fraudByType.map((item) => [
                        item.transaction_type,
                        formatNumber(item.total_transactions),
                        formatNumber(item.fraudulent_transactions),
                        formatNumber(item.legitimate_transactions),
                        `${formatNumber(item.fraud_rate)}%`,
                        formatNumber(item.fraudulent_transaction_value)
                    ]),
                    currentY
                )
            }

            if (probability.probability_distribution) {
                currentY = addPDFTable(
                    doc,
                    'Fraud Probability Distribution',
                    ['Probability Range', 'Transactions'],
                    Object.entries(probability.probability_distribution).map(
                        ([range, count]) => [
                            formatLabel(range),
                            formatNumber(count)
                        ]
                    ),
                    currentY
                )
            }

            if (probability.total_predictions !== undefined) {
                addPDFTable(
                    doc,
                    'Fraud Probability Summary',
                    ['Metric', 'Value'],
                    [
                        ['Total Predictions', formatNumber(probability.total_predictions)],
                        ['Average Fraud Probability', formatPercentage(probability.average_fraud_probability)],
                        ['Highest Fraud Probability', formatPercentage(probability.highest_fraud_probability)],
                        ['Lowest Fraud Probability', formatPercentage(probability.lowest_fraud_probability)]
                    ],
                    currentY
                )
            }
        }

        // 4. Model Performance.
        else if (reportKey === 'model-performance') {
            currentY = addPDFTable(
                doc,
                'Model Configuration and Evaluation Metrics',
                ['Metric', 'Value'],
                [
                    ['Model Name', 'FraudGuard Random Forest Baseline'],
                    ['Algorithm', 'Random Forest Classifier'],
                    ['Classification Threshold', '50.00%'],
                    ['Number of Estimators', '100 Trees'],
                    ['Precision', '78.10%'],
                    ['Recall', '99.63%'],
                    ['F1-Score', '87.56%'],
                    ['ROC-AUC', '100.00%'],
                    ['PR-AUC', '98.46%']
                ],
                currentY
            )

            currentY = addPDFTable(
                doc,
                'Validation Confusion Matrix',
                ['Actual / Predicted', 'Legitimate', 'Fraud'],
                [
                    ['Actual Legitimate', '392,352 (TN)', '78 (FP)'],
                    ['Actual Fraud', '0 (FN)', '244 (TP)']
                ],
                currentY
            )

            doc.setFont('helvetica', 'italic')
            doc.setFontSize(8)
            doc.setTextColor(100, 116, 139)

            doc.text(
                'Note: Model evaluation metrics and the validation confusion matrix represent separate evaluation contexts.',
                14,
                currentY,
                { maxWidth: 180 }
            )
        }

        else {
            window.alert('The selected report type is not recognised.')
            return
        }

        addPDFFooter(doc)

        const fileName = `${reportName
            .toLowerCase()
            .replace(/\s+/g, '-')}-report.pdf`

        doc.save(fileName)
    }

    return (
        <div className="flex flex-wrap items-center gap-3">
            <button
                type="button"
                onClick={downloadCSV}
                className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--color-text-primary)] transition hover:bg-[var(--color-surface-secondary)]"
            >
                <FileSpreadsheet size={16} />
                Export CSV
                <Download size={14} />
            </button>

            <button
                type="button"
                onClick={exportPDF}
                className="flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
                <FileText size={16} />
                Export PDF
                <Download size={14} />
            </button>
        </div>
    )
}

export default ReportExport
