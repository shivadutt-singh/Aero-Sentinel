const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Helper function: Reverse Geocoding (Coordinates se City/State ka naam nikalna)
async function getLocationName(lat, lng) {
    try {
        const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`;
        const res = await axios.get(url);
        return res.data.locality || res.data.principalSubdivision || res.data.city || "Indian Region";
    } catch (e) {
        return "Unknown Indian Region";
    }
}

// 🌍 NAYA ROUTE: PURE INDIA KA REAL DATA
app.get('/api/telemetry/india', async (req, res) => {
    try {
        console.log("Fetching Live NASA FIRMS Data for South Asia...");
        // NASA FIRMS Live 24-hour VIIRS Data
        const firmsUrl = 'https://firms.modaps.eosdis.nasa.gov/data/active_fire/suomi-npp-viirs-c2/csv/SUOMI_VIIRS_C2_South_Asia_24h.csv';
        const response = await axios.get(firmsUrl);
        const lines = response.data.split('\n');

        let allFires = [];
        
        // CSV Parse karna (Row 1 se end tak)
        for(let i = 1; i < lines.length; i++) {
            if(!lines[i]) continue;
            const cols = lines[i].split(',');
            const lat = parseFloat(cols[0]);
            const lng = parseFloat(cols[1]);
            const confidence = cols[8]; // 'n'(nominal), 'l'(low), 'h'(high)
            const frp = parseFloat(cols[11]); // Fire Radiative Power (Intensity)

            // India ka Bounding Box (Lat: ~8.4 to 37.6, Lng: ~68.7 to 97.2)
            if (lat >= 8.4 && lat <= 37.6 && lng >= 68.7 && lng <= 97.2) {
                allFires.push({ lat, lng, confidence, frp });
            }
        }

        // Sabse intense aag (Highest FRP) ko upar laao aur Top 6 uthao (API limits bachane ke liye)
        allFires.sort((a, b) => b.frp - a.frp);
        const topFires = allFires.slice(0, 6);
        
        console.log(`Found ${allFires.length} total fires in India. Processing top ${topFires.length}...`);

        const finalData = [];

        // Har fire spot ke liye real weather aur city name nikalna
        for(const fire of topFires) {
            // 1. Weather API
            const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${fire.lat}&longitude=${fire.lng}&current_weather=true`;
            let weather = { temp_c: 35.0, wind_kph: 10.0 };
            try {
                const wRes = await axios.get(weatherUrl);
                weather.temp_c = wRes.data.current_weather.temperature;
                weather.wind_kph = wRes.data.current_weather.windspeed;
            } catch(e) { console.log("Weather fallback used."); }

            // 2. City Name API
            const locationName = await getLocationName(fire.lat, fire.lng);

            finalData.push({
                City: locationName,
                Coordinates: `${fire.lat.toFixed(4)}, ${fire.lng.toFixed(4)}`,
                Live_Weather: weather,
                NASA_FIRMS_Data: {
                    thermal_spots: 1, // Real satellite active spot
                    intensity_frp: fire.frp,
                    confidence: fire.confidence === 'h' ? 'High' : 'Nominal',
                    satellite: 'NASA VIIRS SNPP'
                }
            });
        }

        res.json(finalData);

    } catch (error) {
        console.error("Microservice Error:", error);
        res.status(500).json({ error: "Failed to compile India telemetry data" });
    }
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Node.js Telemetry Microservice running on http://localhost:${PORT}`);
});