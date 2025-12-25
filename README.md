## Overview
This project demonstrates a backend API that integrates a local LLM with Google Maps API
to provide location-based recommendations.
- A locally hosted LLM (via Ollama) for intent extraction
- Google Maps Places API for location search
- Secure API key handling and usage limits
- Fallback logic to ensure service availability

## Tech Stack
- Node.js (Express)
- Ollama (Llama3)
- Google Maps Places API
- Axios
- dotenv

## Architecture
User Query -> LLM Intent Extraction -> Google Maps Search - Map Link Output

## How It Works
1. User submits a natural language query
2. Local LLM extracts intent and location
3. Backend queries Google Maps API
4. Returns structured location results

## Setup
1. Install Node.js and Ollama
2. Pull model: ollama pull llama3
3. Create Google Maps API key
4. Add key to .env
5. Run server: node src/server.js
6. npm install

## Assumptions
LLM is used only for intent extraction to reduce hallucination risk
and ensure deterministic behavior in API calls.