import api from './api'

export const getFinanceSummary = async (year?: number, month?: number) => {
    const params: any = {}
    if (year) params.year = year
    if (month) params.month = month
    const response = await api.get('/finances/summary', { params })
    return response.data
}

export const addTransaction = async (data: { category_id: string, amount: number, transaction_date: string, description?: string }) => {
    const response = await api.post('/finances/transactions', data)
    return response.data
}

export const getCategories = async () => {
    const response = await api.get('/finances/categories')
    return response.data.data
}

export const addCategory = async (data: { name: string, type: 'income' | 'expense' }) => {
    const response = await api.post('/finances/categories', data)
    return response.data
}

export const setBudget = async (data: { month: number, year: number, amount: number }) => {
    const response = await api.post('/finances/budgets', data)
    return response.data
}

export const splitTransaction = async (id: string, splits: any[]) => {
    const response = await api.post(`/finances/transactions/${id}/split`, { splits })
    return response.data
}
