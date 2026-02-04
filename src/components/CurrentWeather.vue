<template>
  <div class="card">
    <h2>{{ data.city }}, {{ data.country }}</h2>
    <p>🌡 <strong>{{ data.temperature }}°C</strong></p>
    <p>{{ data.condition }}</p>

    <div class="grid">
      <span>💧 {{ data.humidity }}%</span>
      <span>💨 {{ data.wind_speed }} km/h</span>
    </div>

    <small>Updated: {{ data.last_updated }}</small>
  </div>
</template>


<script setup>
defineProps({
  data: Object
})
</script>

<style>
.card {
  background: #100c0c;
  color: #ffffff; 
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
  margin-bottom: 20px;
}

.grid {
  display: flex;
  justify-content: space-around;
  margin: 15px 0;
}

.card h2 {
  margin-bottom: 8px;
}

.card small {
  color: #6b7280;
}

</style>
