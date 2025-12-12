// Live Weather Dashboard Backend
require("dotenv").config();
const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// ------------------------
// Geocoding using Nominatim
// ------------------------
async function geocodeCity(city) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
    city
  )}&limit=1`;

  const res = await fetch(url, {
    headers: { "User-Agent": "LiveWeatherDemo/1.0" },
  });

  const data = await res.json();
  if (!data || data.length === 0) throw new Error("City not found");

  return {
    lat: data[0].lat,
    lon: data[0].lon,
    display_name: data[0].display_name,
  };
}

// -------------------------------------
// Open-Meteo API (fixed for 2025 updates)
// -------------------------------------
async function fetchWeather(lat, lon) {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current_weather=true` +
    `&hourly=temperature_2m,relativehumidity_2m` +
    `&timezone=auto`;

  const res = await fetch(url);
  return await res.json();
}

// -------------------------
// Basic weather endpoint
// -------------------------
app.get("/api/weather", async (req, res) => {
  try {
    const city = req.query.city;
    if (!city) return res.status(400).json({ error: "city query required" });

    const geo = await geocodeCity(city);
    const weather = await fetchWeather(geo.lat, geo.lon);

    res.json({
      location: geo.display_name,
      latitude: geo.lat,
      longitude: geo.lon,
      current: weather.current_weather || null,
      hourly: weather.hourly || null,
      fetched_at: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------------
// SSE Streaming API
// -------------------------
app.get("/api/stream", async (req, res) => {
  const city = req.query.city;
  if (!city) return res.status(400).send("city query required");

  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
  });

  let stopped = false;
  req.on("close", () => (stopped = true));

  try {
    const geo = await geocodeCity(city);

    res.write(`event: meta\n`);
    res.write(
      `data: ${JSON.stringify({
        location: geo.display_name,
        lat: geo.lat,
        lon: geo.lon,
      })}\n\n`
    );

    while (!stopped) {
      try {
        const weather = await fetchWeather(geo.lat, geo.lon);

        const payload = {
          current: weather.current_weather || null,
          hourly: weather.hourly || null,
          ts: new Date().toISOString(),
        };

        res.write(`event: update\n`);
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      } catch (e) {
        res.write(`event: error\n`);
        res.write(`data: ${JSON.stringify({ message: e.message })}\n\n`);
      }

      await new Promise((r) => setTimeout(r, 10000));
    }
  } catch (err) {
    res.write(`event: error\n`);
    res.write(`data: ${JSON.stringify({ message: err.message })}\n\n`);
    res.end();
  }
});

// -------------------------
// Serve frontend
// -------------------------
app.use("/", express.static(path.join(__dirname, "frontend")));

app.listen(PORT, () =>
  console.log("Live Weather backend running on port", PORT)
);
