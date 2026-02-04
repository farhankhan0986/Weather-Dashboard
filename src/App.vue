<template>
  <div class="app">
    <h1 class="title">
      <img
        src="https://www.gstatic.com/weather/conditions/v1/svg/mostly_sunny_light.svg"
        alt="Weather icon"
        class="title-icon"
      />
      Weather Dashboard
    </h1>

    <div class="search-box">
      <SearchBar @search="handleSearch" />
      <button
        v-if="weather"
        class="refresh-btn"
        @click="fetchWeather"
        :disabled="loading"
      >
        Refresh
      </button>
    </div>

    <Loader v-if="loading" />
    <p v-if="error" class="error">{{ error }}</p>

    <CurrentWeather v-if="weather" :data="weather" />
    <Forecast v-if="forecast.length" :data="forecast" />
  </div>
</template>

<script setup>
import { ref } from "vue";
import SearchBar from "./components/SearchBar.vue";
import CurrentWeather from "./components/CurrentWeather.vue";
import Forecast from "./components/Forecast.vue";
import { getCurrentWeather, getForecast } from "./services/weatherService";
import Loader from "./components/Loader.vue";

const loading = ref(false);
const error = ref(null);
const weather = ref(null);
const forecast = ref([]);
const lastCity = ref("");

const fetchWeather = async () => {
  loading.value = true;
  error.value = null;

  try {
    const [weatherData, forecastData] = await Promise.all([
      getCurrentWeather(),
      getForecast(),
    ]);

    weather.value = weatherData;
    forecast.value = forecastData;
  } catch (err) {
    error.value = "Something went wrong. Please try again.";
    weather.value = null;
    forecast.value = [];
  } finally {
    loading.value = false;
  }
};

const handleSearch = async (city) => {
  lastCity.value = city;
  await fetchWeather();
};
</script>

<style scoped>
body {
  background: #0f172a;
  color: #e5e7eb;
}

.app {
  max-width: 700px;
  margin: 40px auto;
  padding: 20px;
  font-family: "Segoe UI", system-ui, sans-serif;
  text-align: center;
}

.title {
  margin-bottom: 20px;
}

.search-box {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 20px;
}

.refresh-btn {
  padding: 4px 14px;
  border: none;
  border-radius: 6px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

.refresh-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.status {
  margin: 10px 0;
}

.error {
  color: #dc2626;
  margin: 10px 0;
}

.title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.title-icon {
  width: 50px;
  height: 50px;
}

</style>
