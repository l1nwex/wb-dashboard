import axios from 'axios'

const API_URL = 'http://109.73.206.144:6969'
const API_KEY = 'E6kUTYrYwZq2tN4QEtyzsbEBk3ie'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Authorization': API_KEY,
    'Content-Type': 'application/json',
  },
})

export const getIncomes = (params) => api.get('/incomes', { params })
export const getOrders = (params) => api.get('/orders', { params })
export const getSales = (params) => api.get('/sales', { params })
export const getStocks = (params) => api.get('/stocks', { params })

export default api
