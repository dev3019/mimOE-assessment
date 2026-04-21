# mimOE Local AI Agent

## What This Is

A Node.js script that integrates with a locally running AI model via mimOE Studio.

```bash
node agent.js
```

Requires Node 18+.

## How It Works

1. The script fetches today's weather data for Burnaby from Open-Meteo (free, no API key needed)
2. That data is passed to the locally running AI model via the mimOE inference endpoint
3. The model is asked to answer a plain English question using that data

## What I Tried

### Attempt 1 — Tool Calling
The standard way to build an AI agent is to give the model a list of tools it can call, and let it decide when to use them. I defined a weather-fetching tool and let the model decide when to trigger it.

The model ignored the tool and started generating unrelated responses.

### Attempt 2 — Asking the Model to Return JSON
I asked the model to always respond in a specific JSON format so the output could be reliably parsed.

The model didn't follow the format and returned long explanations instead.

### Attempt 3 — Passing the Data Directly
I stopped relying on the model for data fetching or formatting. I fetched the weather myself, put the numbers directly into the prompt, and just asked the model to answer in plain English.

The model responded with generic steps on "how to check the weather" rather than using the data I gave it.

## Where It Landed

The script successfully connects to the mimOE endpoint, fetches live weather data, and sends it to the model — that part works. The model however didn't respond in a useful way across any of the approaches I tried.

I noticed the model seems to go off on its own regardless of the instructions given to it. Maybe SmolLM2 isn't the right fit for this kind of task — it's possible it's better suited for something other than question answering or following specific instructions. I wasn't able to test with a different model due to system limitations, so I can't say for sure if that would have made a difference.