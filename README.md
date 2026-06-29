# 🛰️ Aero-Sentinel: Predictive Biomass & Airshed Forecasting Engine

> **Engineering Solutions for Climate Action and Environmental Sustainability**  
> Built for the **GREEN-TECH Hackathon & Ideation Challenge 2026** (Organized by SGSITS & Supported by MPCST, Bhopal).

![Hackathon Theme](https://img.shields.io/badge/Theme-Climate_Action-10B981?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Stack-React_|_FastAPI_|_Node-3178C6?style=for-the-badge)
![AI Engine](https://img.shields.io/badge/AI-Gemini_|_NVIDIA_NIM-8B5CF6?style=for-the-badge)

---

## ⚠️ The Problem: Reactive vs. Pre-emptive Action
In the state of Madhya Pradesh, specifically the Malwa region, agricultural stubble burning post-harvest leads to catastrophic drops in air quality. Currently, governmental action and resource deployment are entirely **reactive**—authorities only intervene *after* the fires have started and the pollution has spiked. 

## 💡 The Solution: AI-Powered Foresight
**Aero-Sentinel** shifts the paradigm from reaction to prevention. It is an AI predictive engine that forecasts the exact villages or tehsils with the highest probability of biomass burning *before* it happens. 

By analyzing historical data, soil moisture, wind patterns, and thermal anomalies, Aero-Sentinel generates a live probability heatmap, triggering automated alerts to local administration (SDMs/Tehsildars) for preemptive ground deployment.

---

## 🏗️ System Architecture & Workflow

Aero-Sentinel operates on a robust 4-layer architecture designed for speed, accuracy, and real-time action.

```mermaid
graph TD
    classDef frontend fill:#18181B,stroke:#3F3F46,stroke-width:1px,color:#fff;
    classDef backend fill:#18181B,stroke:#059669,stroke-width:1px,color:#fff;
    classDef ai fill:#18181B,stroke:#8B5CF6,stroke-width:1px,color:#fff;
    classDef action fill:#18181B,stroke:#EF4444,stroke-width:1px,color:#fff;

    A[Data Ingestion: NASA FIRMS & IMD APIs] -->|Raw JSON| B(FastAPI Processing Engine):::backend
    B -->|Structured Prompt| C{AI Agent: Gemini/Llama 3}:::ai
    C -->|Risk Probability 0-100%| B
    B -->|Plot Coordinates| D[React + Mapbox UI Heatmap]:::frontend
    B -->|If Risk > 80%| E[Node.js Trigger]:::action
    E -->|Twilio API| F((SMS/WhatsApp Alert to Admin)):::action
```

---

## 💻 Tech Stack & Engineering Details
Our stack is choosen for rapid prototyping, robust API handling, and a premium, minimalist UI/UX experience.

### 1. Presentation Layer (Frontend)
* **Framework:** React (Vite)
* **Styling:** Tailwind CSS (Dark-mode, minimalist commercial aesthetic)
* **Mapping:** Mapbox GL JS / Leaflet for interactive data visualization

### 2. Processing & AI Layer (Backend)
* **Framework:** Python (FastAPI) for high-performance asynchronous data crunching.
* **AI Integration:** Google AI Studio (Gemini) / NVIDIA NIM to act as the agentic risk assessor.

### 3. Action Layer (Microservice)
* **Runtime:** Node.js + Express
* **Communication:** Twilio API for automated SMS dispatch.

---

## ⚙️ Local Setup & Installation

### Prerequisites
* Node.js (v18+)
* Python (3.10+)
* API Keys: Mapbox, Twilio, Google AI Studio / NVIDIA NIM.

### Running the Backend (FastAPI)
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Running the Frontend (React)
```bash
cd frontend
npm install
npm run dev
```

### Running the Alert Microservice
```bash
cd microservice
npm install
node server.js
```

---

## 👨‍💻 Meet The Team

| Name | Role | Responsibilities |
| :--- | :--- | :--- |
| **Shivadutt Singh** | Main / Team Lead | AI System Architecture, Full-Stack Vibe-Coding, Prompt Engineering. |
| **Khushi Pancholi** | Product & UI | Presentation Design, Pitch Scripting, UI/UX conceptualization. |
| **Koushal Sankhala** | Data Ops | Data Scavenging (NASA/IMD APIs), Historical Data Parsing, Backend Support. |
| **Rudra Verma** | QA & Research | State Policy Research, Pre-emptive Action Logistics, Demo Testing. |

---
