import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import { toast } from "sonner";
import RiskMap from "@/components/RiskMap";
import { 
  PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from "recharts";
import { 
  AlertTriangle, CheckCircle2, TrendingUp, TrendingDown, 
  MapPin, Activity, Users, FileText 
} from "lucide-react";

// Enhanced mock data with more details
const mockData = [
  { location: "Connaught Place", region: "Central Delhi", riskScore: 85, defect: "Pothole", contractor: "ABC Infra Ltd", status: "Pending", date: "2025-10-28" },
  { location: "Nehru Place", region: "South Delhi", riskScore: 72, defect: "Road Crack", contractor: "XYZ Construction", status: "In Progress", date: "2025-10-27" },
  { location: "Dwarka Sector 10", region: "West Delhi", riskScore: 68, defect: "Surface Damage", contractor: "ABC Infra Ltd", status: "Pending", date: "2025-10-26" },
  { location: "Rohini Sector 15", region: "North Delhi", riskScore: 45, defect: "Edge Deterioration", contractor: "PQR Builders", status: "Completed", date: "2025-10-25" },
  { location: "Vasant Kunj", region: "South Delhi", riskScore: 38, defect: "Minor Crack", contractor: "XYZ Construction", status: "In Progress", date: "2025-10-29" },
  { location: "Karol Bagh", region: "Central Delhi", riskScore: 78, defect: "Pothole", contractor: "PQR Builders", status: "Pending", date: "2025-10-30" },
  { location: "Saket", region: "South Delhi", riskScore: 32, defect: "Minor Crack", contractor: "ABC Infra Ltd", status: "Completed", date: "2025-10-24" },
  { location: "Punjabi Bagh", region: "West Delhi", riskScore: 55, defect: "Surface Damage", contractor: "XYZ Construction", status: "In Progress", date: "2025-10-28" },
];

// Year-wise accident trends with causes
const accidentTrendData = [
  { 
    year: "2020", 
    total: 245,
    drinkDrive: 68, 
    roadIssues: 92, 
    overspeeding: 45, 
    weatherConditions: 25,
    mechanicalFailure: 15
  },
  { 
    year: "2021", 
    total: 268,
    drinkDrive: 75, 
    roadIssues: 98, 
    overspeeding: 52, 
    weatherConditions: 28,
    mechanicalFailure: 15
  },
  { 
    year: "2022", 
    total: 289,
    drinkDrive: 82, 
    roadIssues: 105, 
    overspeeding: 58, 
    weatherConditions: 30,
    mechanicalFailure: 14
  },
  { 
    year: "2023", 
    total: 312,
    drinkDrive: 88, 
    roadIssues: 118, 
    overspeeding: 62, 
    weatherConditions: 32,
    mechanicalFailure: 12
  },
  { 
    year: "2024", 
    total: 298,
    drinkDrive: 78, 
    roadIssues: 125, 
    overspeeding: 55, 
    weatherConditions: 28,
    mechanicalFailure: 12
  },
  { 
    year: "2025", 
    total: 275,
    drinkDrive: 65, 
    roadIssues: 132, 
    overspeeding: 48, 
    weatherConditions: 22,
    mechanicalFailure: 8
  },
];

const COLORS = {
  high: "#ef4444",
  medium: "#f97316",
  low: "#22c55e",
};

const Dashboard = () => {
  const [filterType, setFilterType] = useState<"all" | "region" | "defect" | "contractor">("all");
  const [filterValue, setFilterValue] = useState<string>("all");

  // Calculate statistics
  const stats = useMemo(() => {
    const total = mockData.length;
    const high = mockData.filter(d => d.riskScore > 70).length;
    const medium = mockData.filter(d => d.riskScore > 40 && d.riskScore <= 70).length;
    const low = mockData.filter(d => d.riskScore <= 40).length;
    const pending = mockData.filter(d => d.status === "Pending").length;
    const inProgress = mockData.filter(d => d.status === "In Progress").length;
    const completed = mockData.filter(d => d.status === "Completed").length;
    
    return { total, high, medium, low, pending, inProgress, completed };
  }, []);

  // Pie chart data
  const riskDistribution = [
    { name: "High Risk", value: stats.high, color: COLORS.high },
    { name: "Medium Risk", value: stats.medium, color: COLORS.medium },
    { name: "Low Risk", value: stats.low, color: COLORS.low },
  ];

  // Bar chart data (detections per region)
  const regionData = useMemo(() => {
    const regions = Array.from(new Set(mockData.map(d => d.region)));
    return regions.map(region => {
      const regionItems = mockData.filter(d => d.region === region);
      return {
        region,
        total: regionItems.length,
        high: regionItems.filter(d => d.riskScore > 70).length,
        medium: regionItems.filter(d => d.riskScore > 40 && d.riskScore <= 70).length,
        low: regionItems.filter(d => d.riskScore <= 40).length,
      };
    });
  }, []);

  // Filtered data based on selection
  const filteredData = useMemo(() => {
    if (filterType === "all" || filterValue === "all") return mockData;
    
    switch (filterType) {
      case "region":
        return mockData.filter(d => d.region === filterValue);
      case "defect":
        return mockData.filter(d => d.defect === filterValue);
      case "contractor":
        return mockData.filter(d => d.contractor === filterValue);
      default:
        return mockData;
    }
  }, [filterType, filterValue]);

  // Get unique values for filters
  const regions = Array.from(new Set(mockData.map(d => d.region)));
  const defects = Array.from(new Set(mockData.map(d => d.defect)));
  const contractors = Array.from(new Set(mockData.map(d => d.contractor)));

  // Calculate insights
  const insights = useMemo(() => {
    const lastYearData = accidentTrendData[accidentTrendData.length - 2];
    const currentYearData = accidentTrendData[accidentTrendData.length - 1];
    
    const totalChange = ((currentYearData.total - lastYearData.total) / lastYearData.total * 100).toFixed(1);
    const roadIssuesChange = ((currentYearData.roadIssues - lastYearData.roadIssues) / lastYearData.roadIssues * 100).toFixed(1);
    const drinkDriveChange = ((currentYearData.drinkDrive - lastYearData.drinkDrive) / lastYearData.drinkDrive * 100).toFixed(1);
    
    return { 
      totalChange: parseFloat(totalChange),
      roadIssuesChange: parseFloat(roadIssuesChange),
      drinkDriveChange: parseFloat(drinkDriveChange),
      highRiskGrowth: 0 // keeping for compatibility
    };
  }, [stats]);

  const handleGenerateReport = () => {
    toast.success("Predictive maintenance report generated successfully!");
  };

  return (
    <div className="pt-24 pb-12 container mx-auto px-4 max-w-[1600px]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="gradient-text">RoadSense Analytics Dashboard</span>
          </h1>
          <p className="text-muted-foreground">
            Real-time monitoring and predictive maintenance insights
          </p>
        </div>

        {/* Quick Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="card-glow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Detections</p>
                    <p className="text-3xl font-bold text-primary">{stats.total}</p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Activity className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="card-glow border-l-4 border-l-destructive">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">High Risk</p>
                    <p className="text-3xl font-bold text-destructive">{stats.high}</p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center">
                    <AlertTriangle className="h-6 w-6 text-destructive" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="card-glow border-l-4 border-l-yellow-500">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Medium Risk</p>
                    <p className="text-3xl font-bold text-yellow-500">{stats.medium}</p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-yellow-500/10 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-yellow-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="card-glow border-l-4 border-l-green-500">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Low Risk</p>
                    <p className="text-3xl font-bold text-green-500">{stats.low}</p>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-green-500/10 flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6 text-green-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Insights Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <Card className="bg-primary/5 border-primary/20 card-glow">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg">AI-Powered Insights</h3>
                  <p className="text-sm text-muted-foreground">
                    📊 Total accidents {insights.totalChange >= 0 ? 'increased' : 'decreased'} by <span className={`font-bold ${insights.totalChange >= 0 ? 'text-destructive' : 'text-green-500'}`}>{Math.abs(insights.totalChange)}%</span> this year.
                    {" "}🚗 Road infrastructure issues {insights.roadIssuesChange >= 0 ? 'increased' : 'decreased'} by <span className={`font-bold ${insights.roadIssuesChange >= 0 ? 'text-destructive' : 'text-green-500'}`}>{Math.abs(insights.roadIssuesChange)}%</span>.
                    {" "}🍺 Drink & drive cases {insights.drinkDriveChange >= 0 ? 'increased' : 'decreased'} by <span className={`font-bold ${insights.drinkDriveChange >= 0 ? 'text-destructive' : 'text-green-500'}`}>{Math.abs(insights.drinkDriveChange)}%</span>.
                    {" "}🔧 Currently {stats.pending} pending repairs and {stats.inProgress} in progress.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Map and Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Risk Zone Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="card-glow h-full">
              <CardHeader>
                <CardTitle>Risk Zone Map</CardTitle>
                <CardDescription>Geospatial visualization of high-risk areas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[400px] rounded-lg overflow-hidden border border-border">
                  <RiskMap />
                </div>
                <div className="flex gap-4 mt-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#ef4444]"></div>
                    <span>High Risk (70+)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#f97316]"></div>
                    <span>Medium (40-70)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#22c55e]"></div>
                    <span>Low (&lt;40)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Risk Distribution Pie Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Card className="card-glow h-full">
              <CardHeader>
                <CardTitle>Risk Distribution</CardTitle>
                <CardDescription>Breakdown of defect severity levels</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <PieChart>
                    <Pie
                      data={riskDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={120}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {riskDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Regional Distribution Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Card className="card-glow">
              <CardHeader>
                <CardTitle>Detections by Region</CardTitle>
                <CardDescription>Risk distribution across Delhi NCR</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={regionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="region" angle={-15} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="high" stackId="a" fill={COLORS.high} name="High Risk" />
                    <Bar dataKey="medium" stackId="a" fill={COLORS.medium} name="Medium Risk" />
                    <Bar dataKey="low" stackId="a" fill={COLORS.low} name="Low Risk" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Accident Trends by Cause - Line Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <Card className="card-glow">
              <CardHeader>
                <CardTitle>Accident Trends by Cause</CardTitle>
                <CardDescription>Year-wise analysis of accident reasons (2020-2025)</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={accidentTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="roadIssues" 
                      stroke="#ef4444" 
                      strokeWidth={3}
                      name="Road Issues" 
                      dot={{ fill: '#ef4444', r: 5 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="drinkDrive" 
                      stroke="#8b5cf6" 
                      strokeWidth={2}
                      name="Drink & Drive" 
                      dot={{ fill: '#8b5cf6', r: 4 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="overspeeding" 
                      stroke="#f59e0b" 
                      strokeWidth={2}
                      name="Overspeeding" 
                      dot={{ fill: '#f59e0b', r: 4 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="weatherConditions" 
                      stroke="#06b6d4" 
                      strokeWidth={2}
                      name="Weather" 
                      dot={{ fill: '#06b6d4', r: 4 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="mechanicalFailure" 
                      stroke="#84cc16" 
                      strokeWidth={2}
                      name="Mechanical Failure" 
                      dot={{ fill: '#84cc16', r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Infrastructure Monitoring Table with Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          <Card className="card-glow">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <CardTitle>Infrastructure Monitoring</CardTitle>
                  <CardDescription>Detected defects and maintenance status</CardDescription>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Select value={filterType} onValueChange={(value: any) => {
                    setFilterType(value);
                    setFilterValue("all");
                  }}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Filter by..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Data</SelectItem>
                      <SelectItem value="region">By Region</SelectItem>
                      <SelectItem value="defect">By Defect</SelectItem>
                      <SelectItem value="contractor">By Contractor</SelectItem>
                    </SelectContent>
                  </Select>

                  {filterType !== "all" && (
                    <Select value={filterValue} onValueChange={setFilterValue}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        {filterType === "region" && regions.map(r => (
                          <SelectItem key={r} value={r}>{r}</SelectItem>
                        ))}
                        {filterType === "defect" && defects.map(d => (
                          <SelectItem key={d} value={d}>{d}</SelectItem>
                        ))}
                        {filterType === "contractor" && contractors.map(c => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Location</TableHead>
                      <TableHead>Region</TableHead>
                      <TableHead>Risk Score</TableHead>
                      <TableHead>Defect Type</TableHead>
                      <TableHead>Contractor</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredData.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{row.location}</TableCell>
                        <TableCell className="text-muted-foreground">{row.region}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span
                              className={`font-bold text-lg ${
                                row.riskScore > 70
                                  ? "text-destructive"
                                  : row.riskScore > 40
                                  ? "text-yellow-500"
                                  : "text-green-500"
                              }`}
                            >
                              {row.riskScore}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>{row.defect}</TableCell>
                        <TableCell className="text-muted-foreground">{row.contractor}</TableCell>
                        <TableCell>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              row.status === "Completed"
                                ? "bg-green-500/20 text-green-500"
                                : row.status === "In Progress"
                                ? "bg-yellow-500/20 text-yellow-500"
                                : "bg-destructive/20 text-destructive"
                            }`}
                          >
                            {row.status}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-6 flex gap-3">
                <Button variant="hero" onClick={handleGenerateReport} className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Generate Maintenance Report
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Assign Contractors
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
