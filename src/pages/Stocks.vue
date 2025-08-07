<template>
  <div>
    <h2>Stocks</h2>
    <el-form :inline="true" @submit.prevent>
      <el-form-item label="Supplier Article">
        <el-input v-model="state.filters.supplierArticle" placeholder="Supplier Article" />
      </el-form-item>
      <el-form-item label="Warehouse">
        <el-input v-model="state.filters.warehouseName" placeholder="Warehouse" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="fetchData">Фильтровать</el-button>
        <el-button @click="resetFilters">Сбросить</el-button>
      </el-form-item>
    </el-form>
    <el-table :data="state.data" style="width: 100%; margin-top: 20px">
      <el-table-column prop="lastChangeDate" label="Last Change" />
      <el-table-column prop="supplierArticle" label="Supplier Article" />
      <el-table-column prop="warehouseName" label="Warehouse" />
      <el-table-column prop="quantity" label="Quantity" />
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
import { getStocks } from '../api'
import Chart from 'chart.js/auto'
import { useDataStore } from '../stores/dataStore'

const store = useDataStore()
const state = store.stocks
const pageSize = 20
const chartRef = ref(null)
let chartInstance = null

const fetchData = async () => {
  const params = {
    page: state.page,
    limit: pageSize,
    ...state.filters,
  }
  const res = await getStocks(params)
  store.setData('stocks', {
    data: res.data.data || [],
    total: res.data.total || 0,
  })
  renderChart()
}

const resetFilters = () => {
  store.setData('stocks', { filters: { supplierArticle: '', warehouseName: '' }, page: 1 })
  fetchData()
}

const renderChart = () => {
  if (!chartRef.value) return
  if (chartInstance) chartInstance.destroy()
  const chartData = {
    labels: state.data.map(item => item.warehouseName),
    datasets: [
      {
        label: 'Quantity',
        data: state.data.map(item => item.quantity),
        backgroundColor: 'rgba(255, 206, 86, 0.5)',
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
