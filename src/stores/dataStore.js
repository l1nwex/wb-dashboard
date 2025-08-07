import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useDataStore = defineStore('data', () => {
  // Состояния для каждой страницы
  const incomes = ref({ data: [], total: 0, filters: { supplierArticle: '', date: '' }, page: 1 })
  const orders = ref({ data: [], total: 0, filters: { supplierArticle: '', date: '' }, page: 1 })
  const sales = ref({ data: [], total: 0, filters: { supplierArticle: '', date: '' }, page: 1 })
  const stocks = ref({ data: [], total: 0, filters: { supplierArticle: '', warehouseName: '' }, page: 1 })

  // Методы для обновления
  function setData(type, payload) {
    if (type === 'incomes') Object.assign(incomes.value, payload)
    if (type === 'orders') Object.assign(orders.value, payload)
    if (type === 'sales') Object.assign(sales.value, payload)
    if (type === 'stocks') Object.assign(stocks.value, payload)
  }

  return { incomes, orders, sales, stocks, setData }
})
