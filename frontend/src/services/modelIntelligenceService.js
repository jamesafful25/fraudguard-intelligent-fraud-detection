import api from './api'

// Retrieve feature importance from the saved FraudGuard model
export const getFeatureImportance = async() => {
    const response = await api.get(
        '/model-intelligence/feature-importance'
    )

    return response.data
}