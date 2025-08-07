<script setup>
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <el-container style="min-height: 100vh">
    <el-aside width="200px">
      <el-menu :default-active="$route.path" router>
        <el-menu-item index="/incomes">Incomes</el-menu-item>
        <el-menu-item index="/orders">Orders</el-menu-item>
        <el-menu-item index="/sales">Sales</el-menu-item>
        <el-menu-item index="/stocks">Stocks</el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header>WB API Dashboard</el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
