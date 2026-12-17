import api from './api'

// Submit transaction details for fraud assessment
export const assessTransaction = async(transactionData) => {

    const response = await api.post('/predict/', transactionData)

    return response.data
}