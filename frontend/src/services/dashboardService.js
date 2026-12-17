import api from './api'

// Retrieve dashboard KPI statistics
export const getDashboardStatistics = async() => {
    const response = await api.get('/dashboard/statistics')
    return response.data
}

// Retrieve transaction trends grouped by dataset step
export const getTransactionTrends = async() => {
    const response = await api.get('/dashboard/transaction-trends')
    return response.data
}

// Retrieve fraud trends grouped by dataset step
export const getFraudTrends = async() => {
    const response = await api.get('/risk-analytics/fraud-trends')
    return response.data
}

// Retrieve risk distribution statistics
export const getRiskDistribution = async() => {
    const response = await api.get('/risk-analytics/risk-distribution')
    return response.data
}

// Retrieve transaction value analysis by transaction type
export const getTransactionValueAnalysis = async() => {
    const response = await api.get('/risk-analytics/amounts-by-type')
    return response.data
}

// Retrieve fraud analysis grouped by transaction type
export const getFraudByTransactionType = async() => {
    const response = await api.get('/risk-analytics/fraud-by-type')
    return response.data
}

// Retrieve fraud probability analysis
export const getFraudProbabilityAnalysis = async() => {
    const response = await api.get('/risk-analytics/fraud-probability')
    return response.data
}

// Retrieve recent fraudulent transactions
export const getRecentFraudAlerts = async() => {
    const response = await api.get('/transactions/', {
        params: {
            page: 1,
            page_size: 10,
            fraud_status: 'FRAUD'
        }
    })

    return response.data
}

// Retrieve fraudulent transactions with pagination and filters
export const getFraudMonitoringTransactions = async({
    page = 1,
    page_size = 10,
    transaction_id,
    transaction_type,
    start_date,
    end_date
} = {}) => {
    const response = await api.get('/transactions/', {
        params: {
            page,
            page_size,
            fraud_status: 'FRAUD',
            transaction_id,
            transaction_type,
            start_date,
            end_date
        }
    })

    return response.data
}

// Retrieve overall fraud monitoring statistics
export const getFraudMonitoringStatistics = async({
    transaction_id,
    transaction_type,
    start_date,
    end_date
} = {}) => {
    const response = await api.get('/transactions/fraud-statistics', {
        params: {
            fraud_status: 'FRAUD',
            transaction_id,
            transaction_type,
            start_date,
            end_date
        }
    })

    return response.data
}

// Retrieve all transactions with optional filters and pagination
export const getTransactions = async({
    page = 1,
    page_size = 10,
    transaction_id,
    fraud_status,
    transaction_type,
    start_date,
    end_date
} = {}) => {
    const response = await api.get('/transactions/', {
        params: {
            page,
            page_size,
            transaction_id,
            fraud_status,
            transaction_type,
            start_date,
            end_date
        }
    })

    return response.data
}

// Retrieve transaction classification statistics using optional filters
export const getTransactionStatistics = async({
    transaction_id,
    fraud_status,
    transaction_type,
    start_date,
    end_date
} = {}) => {
    const response = await api.get('/transactions/statistics', {
        params: {
            transaction_id,
            fraud_status,
            transaction_type,
            start_date,
            end_date
        }
    })

    return response.data
}