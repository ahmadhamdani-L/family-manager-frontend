import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getFinanceSummary, getCategories, addTransaction, addCategory, setBudget, splitTransaction as apiSplit } from '../services/financeService'

export const useFinanceStore = defineStore('finances', () => {
    const summary = ref<any>(null)
    const categories = ref<any[]>([])
    const isLoading = ref(false)
    const error = ref<string | null>(null)

    async function fetchSummary(year?: number, month?: number) {
        isLoading.value = true
        error.value = null
        try {
            summary.value = await getFinanceSummary(year, month)
        } catch (err: any) {
            error.value = err.message || 'Failed to fetch summary'
        } finally {
            isLoading.value = false
        }
    }

    async function fetchCategories() {
        try {
            categories.value = await getCategories()
        } catch (err: any) {
            console.error(err)
        }
    }

    async function createTransaction(data: any) {
        try {
            const resp = await addTransaction(data)
            await fetchSummary(summary.value?.year, summary.value?.month)
            return resp
        } catch (err: any) {
            error.value = err.message || 'Failed to add transaction'
            throw err
        }
    }

    async function createCategory(data: any) {
        try {
            const cat = await addCategory(data)
            categories.value.push(cat)
        } catch (err: any) {
            error.value = err.message || 'Failed to add category'
            throw err
        }
    }

    async function updateBudget(data: any) {
        try {
            await setBudget(data)
            await fetchSummary(summary.value?.year, summary.value?.month)
        } catch (err: any) {
            error.value = err.message || 'Failed to update budget'
            throw err
        }
    }

    async function splitTransaction(id: string, splits: any[]) {
        try {
            await apiSplit(id, splits)
            await fetchSummary(summary.value?.year, summary.value?.month)
        } catch (err: any) {
            error.value = err.message || 'Failed to split transaction'
            throw err
        }
    }

    return { summary, categories, isLoading, error, fetchSummary, fetchCategories, createTransaction, createCategory, updateBudget, splitTransaction }
})
