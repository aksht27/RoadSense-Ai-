# Upload Page - New Features Documentation

## Overview
The Upload page now includes advanced features for location detection, voice input, and AI-powered analysis.

## New Features

### 1. GPS Location Detection
**Button**: GPS icon (Navigation button) next to the location input field

**How it works**:
- Click the GPS button to automatically detect your current location
- Uses browser's Geolocation API
- Performs reverse geocoding to convert coordinates to a readable address
- Falls back to showing coordinates if address lookup fails
- Shows loading spinner while detecting

**Browser Requirements**:
- Must allow location permissions when prompted
- Works on HTTPS or localhost

**Fallback**: If GPS fails or is denied, users can manually type the location

---

### 2. Voice Input for Additional Notes
**Button**: Microphone button above the "Additional Notes" text area

**How it works**:
- Click "Voice Input" to start recording
- Speak your notes (speech-to-text conversion happens in real-time)
- Click "Stop Recording" when finished
- Transcribed text automatically fills the notes field
- Can be combined with typed text

**Features**:
- Continuous recognition (keeps listening until stopped)
- Real-time interim results
- Visual feedback (red ring around text area, pulsing indicator)
- Supports multiple languages (default: English US)

**Browser Requirements**:
- **Chrome/Edge**: Full support (uses Web Speech API)
- **Firefox**: Limited support
- **Safari**: Limited support
- Shows error message if not supported

**Note**: Voice recognition requires an internet connection as it uses cloud-based speech recognition.

---

### 3. AI Summary & Suggestions (Gemini API)
**Button**: "Get AI Summary & Suggestions" (appears after adding notes or running detection)

**How it works**:
- Analyzes the defect report including:
  - Defect type and risk level
  - Location
  - User notes
- Sends data to Gemini API via backend
- Returns:
  1. Brief summary (2-3 sentences)
  2. Recommended action items
  3. Estimated urgency and timeline

**Features**:
- Only appears when notes or detection results exist
- Shows loading state while processing
- Displays results in a highlighted card
- Uses the same backend `/api/chat` endpoint

**Requirements**:
- Backend server must be running on port 8000
- Gemini API key configured in `backend/.env`

---

## Technical Implementation

### Frontend Components Added

**New imports**:
```tsx
import { Mic, MicOff, Navigation, Loader2, Sparkles } from "lucide-react";
```

**New state variables**:
```tsx
const [isRecording, setIsRecording] = useState(false);
const [isGettingLocation, setIsGettingLocation] = useState(false);
const [aiSuggestion, setAiSuggestion] = useState("");
const [isGettingSuggestion, setIsGettingSuggestion] = useState(false);
const recognitionRef = useRef<any>(null);
```

### APIs Used

1. **Geolocation API** (Browser native)
   - `navigator.geolocation.getCurrentPosition()`
   
2. **OpenStreetMap Nominatim** (Reverse geocoding)
   - Free, no API key required
   - Endpoint: `https://nominatim.openstreetmap.org/reverse`

3. **Web Speech API** (Browser native)
   - `window.SpeechRecognition` or `window.webkitSpeechRecognition`
   - Chrome/Edge only for full support

4. **Gemini API** (via backend)
   - Endpoint: `POST ${BACKEND_URL}/api/chat`
   - Uses existing chat endpoint with specialized prompt

---

## User Flow

1. **Upload Image** → User selects road image
2. **Run Detection** → AI detects defect type and risk
3. **Fill Report Form**:
   - **Location**: Click GPS button OR type manually
   - **Notes**: Type OR click mic button to speak
   - **AI Analysis**: Click "Get AI Summary & Suggestions" for recommendations
4. **Submit** → Complaint sent to authorities

---

## Error Handling

### GPS Location Errors
- Browser doesn't support geolocation
- User denies permission
- Timeout/network issues
→ **Fallback**: Manual text input always available

### Voice Input Errors
- Browser doesn't support speech recognition
- Microphone permission denied
- Network issues (cloud-based recognition)
→ **Fallback**: Manual text input always available

### AI Analysis Errors
- Backend not running
- API timeout
- Gemini API rate limit/error
→ **User message**: "Failed to get AI suggestion. Please ensure backend is running."

---

## Testing Checklist

- [ ] GPS location detection works on HTTPS/localhost
- [ ] GPS fallback to coordinates if address lookup fails
- [ ] Voice recording starts/stops correctly
- [ ] Voice transcription appears in text area
- [ ] AI analysis button appears when appropriate
- [ ] AI summary displays correctly
- [ ] All features work independently (GPS without voice, etc.)
- [ ] Error messages display for unsupported features
- [ ] Form submission includes all data

---

## Browser Compatibility

| Feature | Chrome/Edge | Firefox | Safari |
|---------|-------------|---------|--------|
| GPS Location | ✅ Full | ✅ Full | ✅ Full |
| Voice Input | ✅ Full | ⚠️ Limited | ⚠️ Limited |
| AI Analysis | ✅ Full | ✅ Full | ✅ Full |

**Recommendation**: Use Chrome or Edge for best experience with voice input.
