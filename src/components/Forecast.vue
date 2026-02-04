<template>
  <div class="forecast">
    <h3>5-Day Forecast</h3>

    <div class="forecast-grid">
      <div class="forecast-card" v-for="day in data" :key="day.date">
        <p class="date">{{ day.date }}</p>
        <p class="temp">{{ day.min }}° / {{ day.max }}°</p>
        <p>{{ day.condition }}</p>
      </div>
    </div>
  </div>
</template>


<script setup>
defineProps({
  data: Array
})
</script>

<style>
.forecast-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
}

.forecast-card {
  background: #100c0c;
  color: #f6f8fc; 
  padding: 12px;
  border-radius: 10px;
  box-shadow: 0 6px 14px rgba(0,0,0,0.15);
}

.date {
  font-weight: 600;
  color: #f3f5f7;
}

.temp {
  color: #2563eb;
}
</style>