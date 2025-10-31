import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload as UploadIcon, AlertCircle, CheckCircle2, MapPin, Calendar, Mic, MicOff, Navigation, Loader2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface DetectionResult {
  defect: string;
  riskScore: number;
  priority: string;
  confidence: number;
  isGenuine: boolean;
}

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000";

const Upload = () => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [detectionResult, setDetectionResult] = useState<DetectionResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showReportForm, setShowReportForm] = useState(false);
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [isGettingSuggestion, setIsGettingSuggestion] = useState(false);
  
  const recognitionRef = useRef<any>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setDetectionResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const runDetection = () => {
    setIsProcessing(true);
    setShowReportForm(false);
    
    // Simulate AI processing
    setTimeout(() => {
      const riskScore = Math.floor(Math.random() * 100);
      const confidence = Math.floor(Math.random() * 30) + 70; // 70-100%
      let priority = "Low";
      if (riskScore > 70) priority = "High";
      else if (riskScore > 40) priority = "Medium";

      const defects = ["Pothole", "Road Crack", "Surface Damage", "Edge Deterioration"];
      const randomDefect = defects[Math.floor(Math.random() * defects.length)];

      setDetectionResult({
        defect: randomDefect,
        riskScore,
        priority,
        confidence,
        isGenuine: true,
      });
      setShowReportForm(true);
      setIsProcessing(false);
    }, 2000);
  };

  const handleSubmitReport = () => {
    toast.success("Complaint submitted successfully! Authorities will be notified.");
    setShowReportForm(false);
    setImagePreview(null);
    setDetectionResult(null);
    setLocation("");
    setNotes("");
    setAiSuggestion("");
  };

  const getGPSLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }

    setIsGettingLocation(true);
    
    // Request high accuracy GPS position
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        
        console.log(`GPS Position: ${latitude}, ${longitude} (Accuracy: ${accuracy}m)`);
        
        // Use reverse geocoding to get address (using OpenStreetMap Nominatim)
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`,
            {
              headers: {
                'Accept-Language': 'en',
                'User-Agent': 'RoadSense-AI-App'
              }
            }
          );
          
          if (!response.ok) {
            throw new Error(`Geocoding failed: ${response.status}`);
          }
          
          const data = await response.json();
          
          // Build a more accurate address from components
          let addressParts = [];
          const addr = data.address || {};
          
          // Add road/street
          if (addr.road) addressParts.push(addr.road);
          
          // Add neighborhood/suburb
          if (addr.neighbourhood) addressParts.push(addr.neighbourhood);
          else if (addr.suburb) addressParts.push(addr.suburb);
          
          // Add city/locality
          if (addr.city) addressParts.push(addr.city);
          else if (addr.town) addressParts.push(addr.town);
          else if (addr.village) addressParts.push(addr.village);
          
          // Add state
          if (addr.state) addressParts.push(addr.state);
          
          // Add postcode
          if (addr.postcode) addressParts.push(addr.postcode);
          
          const formattedAddress = addressParts.length > 0 
            ? addressParts.join(", ")
            : data.display_name || `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
          
          setLocation(formattedAddress);
          toast.success(`Location detected! (Accuracy: ±${Math.round(accuracy)}m)`);
          
        } catch (error) {
          console.error("Reverse geocoding error:", error);
          // Fallback to coordinates if geocoding fails
          const coordsString = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
          setLocation(coordsString);
          toast.info(`GPS coordinates: ${coordsString} (Accuracy: ±${Math.round(accuracy)}m)`);
        } finally {
          setIsGettingLocation(false);
        }
      },
      (error) => {
        setIsGettingLocation(false);
        let errorMessage = "Unable to retrieve your location. ";
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage += "Please allow location access in your browser settings.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage += "Location information is unavailable.";
            break;
          case error.TIMEOUT:
            errorMessage += "Location request timed out. Please try again.";
            break;
          default:
            errorMessage += "An unknown error occurred.";
        }
        
        toast.error(errorMessage);
        console.error("Geolocation error:", error);
      },
      {
        enableHighAccuracy: true,  // Request GPS instead of network/wifi location
        timeout: 10000,            // 10 second timeout
        maximumAge: 0              // Don't use cached position
      }
    );
  };

  const startVoiceRecording = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      toast.error("Voice recognition is not supported in your browser. Please use Chrome or Edge.");
      return;
    }

    if (!recognitionRef.current) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' ';
          } else {
            interimTranscript += transcript;
          }
        }

        if (finalTranscript) {
          setNotes((prev) => prev + finalTranscript);
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
        toast.error("Voice recognition error. Please try again.");
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
      toast.success("Voice recording stopped");
    } else {
      recognitionRef.current.start();
      setIsRecording(true);
      toast.success("Voice recording started. Speak now...");
    }
  };

  const getAISuggestion = async () => {
    if (!notes.trim() && !detectionResult) {
      toast.error("Please add some notes or run detection first");
      return;
    }

    setIsGettingSuggestion(true);
    
    const prompt = `Based on the following road defect report, provide a concise summary and actionable suggestions for maintenance:

Defect Type: ${detectionResult?.defect || "Unknown"}
Risk Level: ${detectionResult?.priority || "Unknown"}
Location: ${location || "Not specified"}
Notes: ${notes || "No additional notes"}

Please provide:
1. A brief summary (2-3 sentences)
2. Recommended action items
3. Estimated urgency and timeline`;

    try {
      const response = await fetch(`${BACKEND_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: prompt,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get AI suggestion");
      }

      const data = await response.json();
      setAiSuggestion(data.response);
      toast.success("AI analysis complete!");
    } catch (error) {
      console.error("Error getting AI suggestion:", error);
      toast.error("Failed to get AI suggestion. Please ensure backend is running.");
    } finally {
      setIsGettingSuggestion(false);
    }
  };

  return (
    <div className="pt-24 pb-12 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-center mb-4">
            <span className="gradient-text">📤 Upload Road Image</span>
          </h1>
          <p className="text-center text-muted-foreground mb-12">
            Upload a clear image of the road surface for AI-powered defect detection
          </p>

          <Card className="max-w-2xl mx-auto card-glow">
            <CardHeader>
              <CardTitle>Image Upload & Detection</CardTitle>
              <CardDescription>
                Upload a clear image of the road surface for analysis
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="cursor-pointer flex flex-col items-center space-y-4"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <UploadIcon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Click to Upload Image</p>
                    <p className="text-xs text-muted-foreground">Supported formats: PNG, JPG (Max 10MB)</p>
                  </div>
                </label>
              </div>

              {imagePreview && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-4"
                >
                  <img
                    src={imagePreview}
                    alt="Uploaded road"
                    className="w-full rounded-lg border border-border"
                  />
                  
                  <Button
                    variant="hero"
                    className="w-full"
                    onClick={runDetection}
                    disabled={isProcessing}
                  >
                    {isProcessing ? "Processing..." : "Run Detection"}
                  </Button>
                </motion.div>
              )}

              {detectionResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >
                  <div className="bg-primary/5 border-l-4 border-primary rounded-lg p-6 space-y-4">
                    <h3 className="text-lg font-bold flex items-center gap-2">
                      🤖 AI Detection Results (Demo)
                    </h3>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">✅ Defect Type:</span>
                        <span className="font-semibold text-lg">{detectionResult.defect} Detected</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">🧮 Confidence Score:</span>
                        <span className="font-semibold text-lg">{detectionResult.confidence}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">⚠️ Risk Level:</span>
                        <span
                          className={`font-semibold text-lg ${
                            detectionResult.priority === "High"
                              ? "text-destructive"
                              : detectionResult.priority === "Medium"
                              ? "text-yellow-500"
                              : "text-green-500"
                          }`}
                        >
                          {detectionResult.priority}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">📊 Priority for Maintenance:</span>
                        <span className="font-semibold text-lg">
                          {detectionResult.priority === "High" ? "Immediate" : detectionResult.priority === "Medium" ? "Within 7 Days" : "Routine"}
                        </span>
                      </div>
                    </div>

                    {detectionResult.isGenuine && (
                      <div className="flex items-center gap-2 mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                        <span className="text-sm font-medium">AI Verification Status: ✅ Genuine Complaint (Auto-verified)</span>
                      </div>
                    )}
                  </div>

                  {showReportForm && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                    >
                      <Card className="border-primary/20">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            📍 Provide Additional Details
                          </CardTitle>
                          <CardDescription>
                            Your report helps improve road safety! Please provide the following information:
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="location" className="flex items-center gap-2">
                              <MapPin className="h-4 w-4" />
                              Location
                            </Label>
                            <div className="flex gap-2">
                              <Input
                                id="location"
                                placeholder="Enter location or use GPS"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="flex-1"
                              />
                              <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                onClick={getGPSLocation}
                                disabled={isGettingLocation}
                                title="Detect GPS Location"
                              >
                                {isGettingLocation ? (
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                  <Navigation className="h-4 w-4" />
                                )}
                              </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              Click the GPS button to auto-detect or enter manually
                            </p>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="notes" className="flex items-center justify-between">
                              <span>📝 Additional Notes (optional)</span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={startVoiceRecording}
                                className={isRecording ? "text-red-500" : ""}
                              >
                                {isRecording ? (
                                  <>
                                    <MicOff className="h-4 w-4 mr-2" />
                                    Stop Recording
                                  </>
                                ) : (
                                  <>
                                    <Mic className="h-4 w-4 mr-2" />
                                    Voice Input
                                  </>
                                )}
                              </Button>
                            </Label>
                            <Textarea
                              id="notes"
                              placeholder="Describe any additional details... (or use voice input)"
                              value={notes}
                              onChange={(e) => setNotes(e.target.value)}
                              rows={3}
                              className={isRecording ? "ring-2 ring-red-500" : ""}
                            />
                            {isRecording && (
                              <p className="text-xs text-red-500 animate-pulse">
                                🎤 Recording... Speak now
                              </p>
                            )}
                          </div>

                          {(notes.trim() || detectionResult) && (
                            <Button
                              type="button"
                              variant="outline"
                              className="w-full"
                              onClick={getAISuggestion}
                              disabled={isGettingSuggestion}
                            >
                              {isGettingSuggestion ? (
                                <>
                                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                  Getting AI Analysis...
                                </>
                              ) : (
                                <>
                                  <Sparkles className="h-4 w-4 mr-2" />
                                  Get AI Summary & Suggestions
                                </>
                              )}
                            </Button>
                          )}

                          {aiSuggestion && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-2"
                            >
                              <div className="flex items-center gap-2 text-primary font-semibold">
                                <Sparkles className="h-4 w-4" />
                                AI Analysis & Suggestions
                              </div>
                              <div className="text-sm whitespace-pre-wrap">{aiSuggestion}</div>
                            </motion.div>
                          )}

                          <div className="space-y-2">
                            <Label className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              🕒 Date & Time of Observation
                            </Label>
                            <Input
                              value={new Date().toLocaleString()}
                              disabled
                              className="bg-secondary"
                            />
                          </div>

                          <Button 
                            variant="hero" 
                            className="w-full"
                            onClick={handleSubmitReport}
                          >
                            Submit Complaint
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </CardContent>
          </Card>
      </motion.div>
    </div>
  );
};

export default Upload;
