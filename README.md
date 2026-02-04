# 🌤 Weather Dashboard (Vue.js)

A simple and clean **Vue 3 Weather Dashboard** that allows users to search for a city and view current weather details along with a 5-day forecast.  
Built as part of an internship assignment using mock APIs.

---

## 🚀 Tech Stack

- **Vue 3** (Composition API)
- **Vite**
- **JavaScript**
- **Vitest** (Unit & Component Testing)
- **Plain CSS** (No UI libraries)

---

## ✨ Features

- City search input
- Current weather details:
  - City & Country
  - Temperature (°C)
  - Weather condition
  - Humidity
  - Wind speed
  - Last updated time
- 5-day weather forecast
- Refresh weather data without page reload
- Loading spinner and error handling
- Clean, responsive, card-based UI
- Unit and component tests

---

## 🔌 APIs Used (Mock)

> The provided APIs return **static mock data** and do not accept dynamic city parameters.

- **Current Weather**  
  `GET https://api.jsonbin.io/v3/b/6981949143b1c97be9616e06`

- **5-Day Forecast**  
  `GET https://api.jsonbin.io/v3/b/698194e3d0ea881f409cdb34`

- **Error Response (for testing)**  
  `GET https://api.jsonbin.io/v3/b/69819517ae596e708f0d49ff`

---

## 🧠 Note on City Search

The city input is used to demonstrate **UI interaction and state management**.  
Since the APIs are mock endpoints, the response data always represents the same city.

---

## ▶️ Running the Project

```bash
npm install
npm run dev
```

Open:

```
http://localhost:5173
```

---

## 🧪 Running Tests

```bash
npm run test
```

Includes:

- Unit test (utility/helper function)
- Component test (loading UI state)

---

## 📁 Project Structure

```
src/
 ├─ components/
 │   ├─ SearchBar.vue
 │   ├─ CurrentWeather.vue
 │   ├─ Forecast.vue
 │   └─ Loader.vue
 ├─ services/
 │   └─ weatherService.js
 ├─ utils/
 │   └─ formatters.js
 ├─ tests/
 │   ├─ formatters.spec.js
 │   └─ App.spec.js
 ├─ App.vue
 └─ main.js
```

---

## 📌 Assignment Requirements Covered

✔ Vue.js application  
✔ Current weather & 5-day forecast  
✔ Refresh without page reload  
✔ State management  
✔ Error & loading handling  
✔ Unit & component tests  
✔ Clean UI and readable code  

---

## 👤 Author

**Farhan Abid**
