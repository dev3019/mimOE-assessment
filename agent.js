const BASE_URL = "http://<LINK-LOCAL IP>/mimik-ai/openai/v1"; // replace link local ip with ip from your dashboard
const MODEL = "smollm-360m";

async function getWeatherData() {
    const weather = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=49.2488&longitude=-122.9805` +
      `&daily=precipitation_probability_max,temperature_2m_min,temperature_2m_max&timezone=America/Vancouver&forecast_days=1`
    ).then(r => r.json());
  
    const d = weather.daily;
    return {
      rain_chance: d.precipitation_probability_max[0],
      temp_min: d.temperature_2m_min[0],
      temp_max: d.temperature_2m_max[0],
    };
  }
  
  async function chat(messages) {
    const res = await fetch(`${BASE_URL}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer 1234" },
      body: JSON.stringify({ model: MODEL, messages, temperature: 0.2 }),
    });
  
    if (!res.ok) throw new Error(`mimOE error ${res.status}: ${await res.text()}`);
    return (await res.json()).choices[0].message.content;
  }
  
  async function runAgent(userInput) {
    console.log(`\nUser: ${userInput}\n`);
  
    const data = await getWeatherData();
  
    const answer = await chat([
      {
        role: "system",
        content: `You are a weather assistant for Burnaby, BC. 
  Today's weather: high ${data.temp_max}°C, low ${data.temp_min}°C, ${data.rain_chance}% chance of rain.
  Answer the user's question using only this data. Be brief.`,
      },
      { role: "user", content: userInput },
    ]);
  
    console.log(`Agent: ${answer}`);
  }
  
  runAgent("What is the weather going to be like today?");