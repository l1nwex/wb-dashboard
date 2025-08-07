<template>
  <div>
    <h2>Incomes</h2>
    <el-form :inline="true" @submit.prevent>
      <el-form-item label="Supplier Article">
        <el-input v-model="state.filters.supplierArticle" placeholder="Supplier Article" />
      </el-form-item>
      <el-form-item label="Date">
        <el-date-picker v-model="state.filters.date" type="date" placeholder="Date" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="fetchData">Фильтровать</el-button>
        <el-button @click="resetFilters">Сбросить</el-button>
      </el-form-item>
    </el-form>
    <el-table :data="state.data" style="width: 100%; margin-top: 20px">
      <el-table-column prop="date" label="Date" />
      <el-table-column prop="supplierArticle" label="Supplier Article" />
      <el-table-column prop="quantity" label="Quantity" />
      <el-table-column prop="totalPrice" label="Total Price" />
    </el-table>
    <el-pagination
      style="margin-top: 20px"
      background
      layout="prev, pager, next"
      :total="state.total"
      :page-size="pageSize"
      v-model:current-page="state.page"
      @current-change="fetchData"
    />
    <canvas ref="chartRef" style="max-width: 600px; margin-top: 40px"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { getIncomes } from '../api'
import Chart from 'chart.js/auto'
import { useDataStore } from '../stores/dataStore'

const store = useDataStore()
const state = store.incomes
const pageSize = 20
const chartRef = ref(null)
let chartInstance = null

const fetchData = async () => {
  const params = {
    page: state.page,
    limit: pageSize,
    ...state.filters,
  }
  if (state.filters.date) {
    params.date = state.filters.date instanceof Date
      ? state.filters.date.toISOString().slice(0, 10)
      : state.filters.date
  }
  const res = await getIncomes(params)
  store.setData('incomes', {
    data: res.data.data || [],
    total: res.data.total || 0,
  })
  renderChart()
}

const resetFilters = () => {
  store.setData('incomes', { filters: { supplierArticle: '', date: '' }, page: 1 })
  fetchData()
}

const renderChart = () => {
  if (!chartRef.value) return
  if (chartInstance) chartInstance.destroy()
  const chartData = {
    labels: state.data.map(item => item.date),
    datasets: [
      {
        label: 'Quantity',
        data: state.data.map(item => item.quantity),
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
      },
    ],
  }
  chartInstance = new Chart(chartRef.value, {
    type: 'bar',
    data: chartData,
    options: {
      responsive: true,
      plugins: { legend: { display: true } },
    },
  })
}

onMounted(fetchData)
watch(() => state.page, fetchData)
</script>
