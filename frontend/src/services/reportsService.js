import {
    getDashboardStatistics,
    getFraudTrends,
    getRiskDistribution,
    getTransactionValueAnalysis,
    getFraudByTransactionType,
    getFraudProbabilityAnalysis,
    getTransactions
} from './dashboardService'

// Retrieve every transaction page for a complete report
const getAllReportTransactions = async() => {
    const pageSize = 100

    const firstPage = await getTransactions({
        page: 1,
        page_size: pageSize
    })

    let allTransactions = [...(firstPage.items || [])]

    const totalPages = firstPage.total_pages || 1

    for (let page = 2; page <= totalPages; page++) {
        const response = await getTransactions({
            page,
            page_size: pageSize
        })

        allTransactions = [
            ...allTransactions,
            ...(response.items || [])
        ]
    }

    return {
        items: allTransactions,
        total: firstPage.total,
        pages_retrieved: totalPages
    }
}

// Retrieve all information required by the Reports page
export const getReportsData = async() => {
    const [
        summary,
        transactions,
        fraudTrends,
        riskDistribution,
        transactionValues,
        fraudByType,
        fraudProbability
    ] = await Promise.all([
        getDashboardStatistics(),
        getAllReportTransactions(),
        getFraudTrends(),
        getRiskDistribution(),
        getTransactionValueAnalysis(),
        getFraudByTransactionType(),
        getFraudProbabilityAnalysis()
    ])

    return {
        summary,
        transactions,
        fraudTrends,
        riskDistribution,
        transactionValues,
        fraudByType,
        fraudProbability
    }
}