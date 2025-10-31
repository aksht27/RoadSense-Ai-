# 🛣️ RoadSense AI Hub

> **AI-powered smart city platform for road infrastructure monitoring, defect detection, and predictive maintenance**

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue.svg)](https://www.typescriptlang.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115.5-green.svg)](https://fastapi.tiangolo.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

RoadSense AI Hub is a comprehensive platform that leverages artificial intelligence to monitor road infrastructure, detect defects in real-time, and provide predictive maintenance insights. Built with modern technologies and powered by Google Gemini 2.0 Flash AI.

---

## ✨ Features

### 🤖 AI-Powered Chatbot
- Intelligent conversational interface powered by **Google Gemini 2.0 Flash**
- Get instant answers about road infrastructure, maintenance strategies, and smart city technology
- Context-aware responses tailored to road management queries

### 📊 Advanced Analytics Dashboard
- **Real-time statistics**: Total detections, high/medium/low risk counts
- **Interactive visualizations**: Pie charts, bar charts, and trend line graphs
- **Year-wise accident trends**: Track accident causes (drink & drive, road issues, overspeeding, weather, mechanical failure)
- **Dynamic filtering**: Filter by region, defect type, or contractor
- **AI-generated insights**: Automated trend analysis and recommendations

### 🗺️ Interactive Risk Mapping
- **Leaflet-based geospatial visualization** of high-risk zones
- **Dual-layer mapping**:
  - Color-coded risk zones (red/orange/green circles)
  - Accident report markers with severity indicators
- Popup information for each location
- Real-time defect location tracking across Delhi NCR

### 📸 Smart Image Upload & Analysis
- Upload road surface images for AI-powered defect detection
- **Automated classification**: Potholes, cracks, surface damage, edge deterioration
- Risk scoring (0-100) with confidence levels
- Priority recommendations (High/Medium/Low)
- Instant AI verification status

### 📍 Advanced Location Detection
- **High-accuracy GPS positioning** using browser Geolocation API
- Smart reverse geocoding with structured address formatting
- Accuracy indicators (±meters)
- Fallback to manual entry if needed

### 🎤 Voice Input Capability
- **Hands-free note-taking** using Web Speech API
- Real-time speech-to-text conversion
- Continuous recording mode
- Visual recording indicators
- Supports Chrome/Edge browsers

### 🚨 Emergency Contact Integration
- Quick access to emergency services (Police: 100, Ambulance: 102, Fire: 101, National Emergency: 112)
- One-click calling functionality
- Integrated on home page for immediate access

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| **Vite** | 5.4.19 | Lightning-fast build tool and dev server |
| **React** | 18.3.1 | Modern UI framework |
| **TypeScript** | 5.8.3 | Type-safe JavaScript |
| **Tailwind CSS** | 3.4.17 | Utility-first styling framework |
| **shadcn/ui** | Latest | Beautiful, accessible component library |
| **React Leaflet** | 4.2.0 | Interactive maps (React 18 compatible) |
| **Recharts** | 2.15.4 | Powerful charting library |
| **Framer Motion** | 12.23.24 | Smooth animations |
| **Lucide React** | Latest | Modern icon library |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| **FastAPI** | 0.115.5 | High-performance Python web framework |
| **Uvicorn** | 0.32.1 | Lightning-fast ASGI server |
| **httpx** | 0.27.2 | Async HTTP client for API calls |
| **Pydantic** | 2.10.5 | Data validation with Python type hints |
| **Google Gemini 2.0 Flash** | Latest | Advanced AI model for intelligent responses |

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 16+ and npm
- **Python** 3.8+
- **pip** (Python package manager)
- Modern web browser (Chrome/Edge recommended for full features)

### Installation & Setup

#### 1️⃣ Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/roadsense-ai-hub.git
cd roadsense-ai-hub
```

#### 2️⃣ Frontend Setup
```bash
# Install dependencies (use --legacy-peer-deps for React 18 compatibility)
npm install --legacy-peer-deps

# Start development server
npm run dev
```
✅ Frontend will be available at **http://localhost:8080**

#### 3️⃣ Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Start backend server (choose one method)
# Method 1: Direct Python
python main.py

# Method 2: Using uvicorn (recommended)
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```
✅ Backend API will be available at **http://localhost:8000**

#### 4️⃣ Access the Application
Open your browser and visit **http://localhost:8080**

Navigate through:
- 🏠 **Home** - Overview and emergency contacts
- 📊 **Dashboard** - Analytics and risk mapping
- 🤖 **Chatbot** - AI assistant
- 📸 **Upload** - Image analysis and reporting
- ℹ️ **About** - Project information

---

## 📁 Project Structure

```
roadsense-ai-hub/
├── 📂 src/                          # Frontend source code
│   ├── 📂 components/               # Reusable React components
│   │   ├── 📂 ui/                   # shadcn/ui components (40+ components)
│   │   ├── Navbar.tsx               # Navigation bar with routing
│   │   ├── Footer.tsx               # Footer with links
│   │   ├── HeroSection.tsx          # Landing page hero
│   │   ├── FeatureCard.tsx          # Feature display cards
│   │   └── RiskMap.tsx              # Leaflet map with risk zones & accidents
│   ├── 📂 pages/                    # Page components (routes)
│   │   ├── Index.tsx                # Home/landing page
│   │   ├── Dashboard.tsx            # Analytics dashboard (charts, stats, filters)
│   │   ├── Chatbot.tsx              # AI chat interface
│   │   ├── Upload.tsx               # Image upload & analysis
│   │   ├── About.tsx                # About page
│   │   └── NotFound.tsx             # 404 page
│   ├── 📂 hooks/                    # Custom React hooks
│   │   ├── use-mobile.tsx           # Mobile detection hook
│   │   └── use-toast.ts             # Toast notification hook
│   ├── 📂 lib/                      # Utility functions
│   │   └── utils.ts                 # Helper functions (cn, etc.)
│   ├── 📂 types/                    # TypeScript definitions
│   │   └── speech.d.ts              # Web Speech API types
│   ├── App.tsx                      # Main app component with routing
│   ├── main.tsx                     # Application entry point
│   └── index.css                    # Global styles & Tailwind imports
├── 📂 backend/                      # FastAPI backend
│   ├── main.py                      # API server & Gemini integration
│   ├── requirements.txt             # Python dependencies
│   ├── .env                         # Environment variables (API keys)
│   └── README.md                    # Backend documentation
├── 📂 public/                       # Static assets
│   ├── favicon.svg                  # Custom RoadSense icon
│   ├── robots.txt                   # SEO configuration
│   └── assets/                      # Images & media
├── 📂 dist/                         # Production build output (auto-generated)
├── package.json                     # Frontend dependencies & scripts
├── tsconfig.json                    # TypeScript configuration
├── vite.config.ts                   # Vite build configuration
├── tailwind.config.ts               # Tailwind CSS configuration
├── components.json                  # shadcn/ui configuration
└── README.md                        # This file
```

---

## ⚙️ Configuration

### Environment Variables

#### Frontend (Optional)
Create `.env` in the **root directory**:
```env
VITE_BACKEND_URL=http://localhost:8000
```

#### Backend (Required)
Edit `backend/.env`:
```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY_HERE
```

> **Note**: Get your Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

---

## 🌐 API Documentation

### Endpoints

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| `GET` | `/` | API information & available endpoints | - |
| `GET` | `/health` | Health check status | - |
| `POST` | `/api/chat` | Send message to Gemini AI | `{ "message": "string" }` |

### Interactive API Docs
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Example API Usage
```bash
# Health check
curl http://localhost:8000/health

# Chat with AI
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What causes potholes?"}'
```

---

## 💻 Development

### Frontend Commands
```bash
npm run dev       # Start dev server (port 8080)
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

### Backend Commands
```bash
cd backend
python main.py                          # Direct Python execution
uvicorn main:app --reload --port 8000  # With auto-reload
uvicorn main:app --host 0.0.0.0        # Expose to network
```

---

## 🐛 Troubleshooting

### ❌ Dashboard Map Not Loading
**Symptoms**: Blank map or missing marker icons

**Solutions**:
1. Clear browser cache and hard reload (`Ctrl+Shift+R`)
2. Verify `react-leaflet` version is `4.2.0` (React 18 compatible)
3. Check console for errors: `F12 → Console`
4. Ensure Leaflet CSS is loaded in `index.html`

---

### ❌ Chatbot Not Responding
**Symptoms**: "Failed to send message" error

**Solutions**:
1. ✅ Ensure backend is running: http://localhost:8000/health
2. Check backend terminal for error logs
3. Verify CORS settings in `backend/main.py` include your frontend URL
4. Test API directly: http://localhost:8000/docs
5. Confirm Gemini API key is set in `backend/.env`

---

### ❌ Port Already in Use
**Symptoms**: `EADDRINUSE` error

**Solutions**:
```bash
# Frontend - Kill process on port 8080
# Windows PowerShell:
Get-Process -Id (Get-NetTCPConnection -LocalPort 8080).OwningProcess | Stop-Process

# Linux/Mac:
lsof -ti:8080 | xargs kill

# Backend - Use different port
uvicorn main:app --reload --port 8001
```

---

### ❌ GPS Location Not Working
**Symptoms**: "Location unavailable" error

**Solutions**:
1. Ensure using HTTPS or localhost (required for Geolocation API)
2. Allow location permissions in browser
3. Check browser console for geolocation errors
4. Verify GPS is enabled on device
5. Try different browser (Chrome/Edge recommended)

---

### ❌ Voice Input Not Working
**Symptoms**: Microphone button doesn't work

**Solutions**:
1. Use **Chrome** or **Edge** browser (Web Speech API requirement)
2. Allow microphone permissions
3. Ensure stable internet connection (cloud-based recognition)
4. Check browser console for speech recognition errors

---

### ❌ npm Install Fails
**Symptoms**: Peer dependency conflicts

**Solutions**:
```bash
# Use legacy peer deps flag
npm install --legacy-peer-deps

# Or force install
npm install --force

# Clear cache if needed
npm cache clean --force
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

---

## 🚢 Deployment

### Frontend Deployment

#### Vercel (Recommended)
```bash
npm run build
vercel --prod
```

#### Netlify
```bash
npm run build
# Upload `dist` folder to Netlify
```

#### Manual Hosting
```bash
npm run build
# Upload contents of `dist/` folder to your web server
```

### Backend Deployment

#### Railway / Render / Fly.io
1. Connect your GitHub repository
2. Set `GEMINI_API_KEY` environment variable
3. Deploy with auto-detected Python buildpack

#### Docker Deployment
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY backend/ .
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Build & Run:
```bash
docker build -t roadsense-backend .
docker run -p 8000:8000 -e GEMINI_API_KEY=your_key roadsense-backend
```

---

## 📊 Key Features Explained

### Dashboard Analytics
- **4 Stat Cards**: Total detections, high/medium/low risk counts
- **Pie Chart**: Risk distribution visualization
- **Bar Chart**: Regional breakdown (Central/South/West/North Delhi)
- **Line Chart**: 6-year accident trends by cause (2020-2025)
- **AI Insights**: Automated trend analysis with growth percentages
- **Dynamic Filters**: Filter data by region, defect type, or contractor

### Risk Map
- **Risk Zones**: Color-coded circles (red = high, orange = medium, green = low)
- **Accident Markers**: Teardrop-shaped pins with severity indicators
- **Interactive Popups**: Click markers for detailed information
- **Legend**: Visual guide for map symbols

### Upload & Analysis
- **Image Upload**: Drag-and-drop or click to upload
- **AI Detection**: Simulated defect classification with confidence scores
- **GPS Detection**: High-accuracy location with reverse geocoding
- **Voice Notes**: Hands-free note-taking via speech recognition
- **AI Suggestions**: Get maintenance recommendations from Gemini AI

---

## 🤝 Contributing

We welcome contributions! Here's how:

1. **Fork** the repository
2. **Create** a feature branch
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit** your changes
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push** to your branch
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open** a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Write meaningful commit messages
- Test frontend + backend integration
- Update documentation if needed
- Maintain code consistency

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

**RoadSense AI Team**
- AI Integration & Backend Development
- Frontend Development & UI/UX Design
- Data Visualization & Analytics
- Infrastructure & DevOps

---

## 🙏 Acknowledgments

- **Google Gemini AI** - Advanced language model powering the chatbot
- **shadcn/ui** - Beautiful component library
- **OpenStreetMap** - Free geocoding services
- **Recharts** - Elegant charting library
- **React Leaflet** - Interactive mapping solution

---

## 📞 Support

### Need Help?
- 📖 Check the [Troubleshooting](#-troubleshooting) section
- 🐛 [Open an issue](https://github.com/YOUR_USERNAME/roadsense-ai-hub/issues) on GitHub
- 📧 Contact: support@roadsense.ai
- 📚 Backend API Docs: http://localhost:8000/docs

---

## 🗺️ Roadmap

### Upcoming Features
- [ ] Real-time notifications for high-priority defects
- [ ] Mobile app (React Native)
- [ ] Machine learning model for actual image classification
- [ ] Integration with government road maintenance systems
- [ ] Historical data analytics (5+ years)
- [ ] Multi-city support beyond Delhi NCR
- [ ] Contractor performance tracking
- [ ] Citizen reporting mobile app
- [ ] Automated report generation (PDF/Excel)
- [ ] WebSocket for real-time updates

---

## 📸 Screenshots

### Dashboard
![Dashboard with charts and analytics]

### Risk Map
![Interactive map with risk zones and accident markers]

### Upload & Analysis
![Image upload with AI detection and voice input]

### AI Chatbot
![Conversational interface with Gemini AI]

---

<div align="center">

**Made with ❤️ for smarter, safer roads**

⭐ Star this repo if you find it useful!

[Report Bug](https://github.com/YOUR_USERNAME/roadsense-ai-hub/issues) · [Request Feature](https://github.com/YOUR_USERNAME/roadsense-ai-hub/issues)

</div>
