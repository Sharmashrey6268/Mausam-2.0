# 🌤 Aether Weather

A modern, premium weather application with glassmorphism design, real-time data, and dynamic weather animations.

---

##  Features

-  **City Search** with live autocomplete suggestions
-  **Geolocation** – detect your current location automatically
-  **Current Weather** – temperature, feels like, humidity, wind, pressure, visibility, sunrise/sunset
-  **5-Day Forecast** – daily cards with min/max temps and conditions
-  **Country + State Selector** – browse weather by region
-  **Dynamic Backgrounds** – animated rain/snow/thunder based on weather
-  **°C / °F Toggle** – switch units instantly
-  **Loading Skeletons** – smooth skeleton UI while fetching

---

##  Design Palette

| Token | Hex | Use |
|---|---|---|
| `night` | `#0F172A` | Background |
| `lavender` | `#8B5CF6` | Primary accent |
| `peach` | `#FDBA74` | Secondary accent |
| `frost` | `#F8FAFC` | Text / foreground |

---

##  Quick Start

### 1. Clone / Download the project

```bash
cd weather-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Get your free API key

1. Go to [openweathermap.org](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to **API Keys** in your account dashboard
4. Copy your API key

### 4. Configure environment

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Then edit `.env`:

```
VITE_WEATHER_API_KEY=your_actual_api_key_here
```

> ⚠️ The free tier includes current weather + 5-day forecast — all features are supported.

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 🏗 Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
weather-app/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Top navigation bar with unit toggle
│   │   ├── SearchBar.jsx       # Search with autocomplete suggestions
│   │   ├── WeatherCard.jsx     # Main current weather display
│   │   ├── ForecastCard.jsx    # Individual forecast day card
│   │   ├── Loader.jsx          # Skeleton loading UI
│   │   ├── ErrorMessage.jsx    # Error display with retry
│   │   ├── LocationSelector.jsx # Country/state dropdown
│   │   └── WeatherBackground.jsx # Dynamic animated backgrounds
│   ├── pages/
│   │   └── Home.jsx            # Main page layout & state management
│   ├── services/
│   │   ├── weatherApi.js       # Axios API service
│   │   └── locationData.js     # Countries, states, capitals data
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles + Tailwind
├── tailwind.config.js          # Custom theme config
├── vite.config.js
└── .env                        # Your API key (create this)
```

---

## 🛠 Tech Stack

- **React 18** + **Vite** – fast HMR development
- **Tailwind CSS** – utility-first with custom design tokens
- **Axios** – HTTP client with clean service abstraction
- **Lucide React** – consistent icon system
- **OpenWeatherMap API** – free weather data

---

##  API Endpoints Used

| Feature | Endpoint |
|---|---|
| Current Weather | `GET /data/2.5/weather` |
| 5-Day Forecast | `GET /data/2.5/forecast` |
| City Autocomplete | `GET /geo/1.0/direct` |
| Coords → Weather | `GET /data/2.5/weather?lat=&lon=` |

---

##  Notes

- API key activation may take **5–10 minutes** after creating it
- The free tier allows **60 calls/minute** — more than enough for personal use
- City suggestions require the **Geocoding API** (included free with any account)
