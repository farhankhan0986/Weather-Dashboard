<template>
  <input
    v-model="city"
    class="input"
    placeholder="Enter city name"
  />
    <button @click="submit">Search</button>
</template>


<script setup>
import { ref } from "vue"

const city = ref("")
const emit = defineEmits(["search"])

const submit = () => {
  if (!city.value.trim()) return
  emit("search", city.value)
}
</script>

<style>
.input {
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ccc;
  min-width: 200px;
}
</style>