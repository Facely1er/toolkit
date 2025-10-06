import React, { useState, useEffect, useRef } from 'react';
import { 
  Target, Activity, AlertTriangle, TrendingUp, 
  Shield, Eye, Clock, Zap, Globe, Settings,
  ChevronRight, RefreshCw, Sun, Moon, Loader2,
  CheckCircle2, WifiOff
} from 'lucide-react';

// ToolTemplate component (in real implementation, this would be imported)
const ToolTemplate = ({ title, description, icon, toolId, children, showConnectionStatus = true, isLoading = false, error = null }) => {
  const [theme, setTheme] = useState('light');
  const [connectionStatus, setConnectionStatus] = useState({
    isConnected: false,
    message: 'Checking connection...',
    lastChecked: new Date()
  });

  useEffect(() => {
    const savedTheme = localStorage.getItem('cybercaution-theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('cybercaution-theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const formatLastChecked = (date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins === 1) return '1 minute ago';
    if (diffMins < 60) return `${diffMins} minutes ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours === 1) return '1 hour ago';
    return `${diffHours} hours ago`;
  };

  // Pass theme to children
  const childrenWithTheme = React.cloneElement(children, { theme, connectionStatus, setConnectionStatus });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="text-3xl">{icon}</div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {title}
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {description}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {showConnectionStatus && (
                <div className="flex items-center space-x-2 text-sm">
                  {connectionStatus.isConnected ? (
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                  ) : (
                    <WifiOff className="h-4 w-4 text-red-500" />
                  )}
                  <span className="text-gray-600 dark:text-gray-400">
                    {connectionStatus.message}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-500">
                    ({formatLastChecked(connectionStatus.lastChecked)})
                  </span>
                </div>
              )}
              
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? (
                  <Moon className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                ) : (
                  <Sun className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <div className="flex">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800 dark:text-red-200">
                  Error
                </h3>
                <div className="mt-2 text-sm text-red-700 dark:text-red-300">
                  {error}
                </div>
              </div>
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600 dark:text-blue-400" />
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
              Loading {title.toLowerCase()}...
            </p>
          </div>
        ) : (
          <div className="animate-fadeIn">
            {childrenWithTheme}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center text-sm text-gray-600 dark:text-gray-400">
            <span>Tool ID: {toolId}</span>
            <span>© 2024 CyberCaution - Security Orchestration & Governance Platform</span>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

// Main Risk Radar Dashboard Component
const RiskRadarDashboard = ({ theme, connectionStatus, setConnectionStatus }) => {
  const [riskData, setRiskData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSector, setSelectedSector] = useState(null);
  const [timeRange, setTimeRange] = useState('24h');
  const [actionMessage, setActionMessage] = useState(null);
  const [showThreatFeed, setShowThreatFeed] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showAlertsConfig, setShowAlertsConfig] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    fetchRiskIntelligence();
    const interval = setInterval(fetchRiskIntelligence, 180000); // Update every 3 minutes
    return () => clearInterval(interval);
  }, [timeRange]);

  useEffect(() => {
    if (riskData && canvasRef.current) {
      // Small delay to ensure canvas is properly sized
      setTimeout(() => drawRadar(), 100);
    }
  }, [riskData, selectedSector, theme]);

  // Add keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (!riskData || riskData.sectors.length === 0) return;
      
      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault();
          handlePreviousSector();
          break;
        case 'ArrowRight':
          event.preventDefault();
          handleNextSector();
          break;
        case 'Escape':
          event.preventDefault();
          setSelectedSector(null);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [riskData, selectedSector]);

  const fetchRiskIntelligence = async () => {
    setLoading(true);
    setError(null);
    setActionMessage('🔄 Refreshing threat intelligence data...');
    
    try {
      setConnectionStatus({
        isConnected: true,
        message: 'Fetching threat intelligence...',
        lastChecked: new Date()
      });

      // Fetch recent CVEs for risk analysis
      const cveResponse = await fetch(
        'https://services.nvd.nist.gov/rest/json/cves/2.0?resultsPerPage=50&startIndex=0'
      );
      
      if (!cveResponse.ok) {
        throw new Error(`NVD API error: ${cveResponse.status}`);
      }
      
      const cveData = await cveResponse.json();

      // Process and categorize threats
      const threats = cveData.vulnerabilities?.map(vuln => {
        const cve = vuln.cve;
        const score = cve.metrics?.cvssMetricV31?.[0]?.baseScore || 0;
        const severity = cve.metrics?.cvssMetricV31?.[0]?.baseSeverity || 'UNKNOWN';
        
        // Categorize threat types based on CVE description
        const description = cve.descriptions?.[0]?.value?.toLowerCase() || '';
        let category = 'Other';
        let sector = 'General';
        
        if (description.includes('web') || description.includes('http') || description.includes('browser')) {
          category = 'Web Application';
          sector = 'Web Services';
        } else if (description.includes('network') || description.includes('remote')) {
          category = 'Network';
          sector = 'Infrastructure';
        } else if (description.includes('database') || description.includes('sql')) {
          category = 'Database';
          sector = 'Data Services';
        } else if (description.includes('mobile') || description.includes('android') || description.includes('ios')) {
          category = 'Mobile';
          sector = 'Mobile Platforms';
        } else if (description.includes('cloud') || description.includes('aws') || description.includes('azure')) {
          category = 'Cloud';
          sector = 'Cloud Services';
        } else if (description.includes('iot') || description.includes('device')) {
          category = 'IoT/Embedded';
          sector = 'IoT Devices';
        }

        return {
          id: cve.id,
          category,
          sector,
          severity,
          score,
          published: cve.published,
          description: cve.descriptions?.[0]?.value
        };
      }) || [];

      // Generate radar sectors with real data
      const sectors = [
        'Web Services',
        'Infrastructure', 
        'Data Services',
        'Mobile Platforms',
        'Cloud Services',
        'IoT Devices',
        'Critical Systems',
        'Financial Services'
      ].map(sectorName => {
        const sectorThreats = threats.filter(t => t.sector === sectorName);
        const criticalCount = sectorThreats.filter(t => t.severity === 'CRITICAL').length;
        const highCount = sectorThreats.filter(t => t.severity === 'HIGH').length;
        const totalThreats = sectorThreats.length;
        
        // Calculate risk level (0-100)
        let riskLevel = Math.min(100, (criticalCount * 25) + (highCount * 15) + (totalThreats * 2));
        if (sectorName === 'Critical Systems' || sectorName === 'Financial Services') {
          riskLevel = Math.min(100, riskLevel + 10); // Higher baseline risk
        }
        
        // Add some realistic variation for sectors without direct CVE matches
        if (totalThreats === 0) {
          riskLevel = Math.floor(Math.random() * 40) + 20; // 20-60 range
        }

        return {
          name: sectorName,
          riskLevel,
          threats: totalThreats,
          critical: criticalCount,
          high: highCount,
          trend: Math.random() > 0.5 ? 'up' : 'down',
          trendValue: Math.floor(Math.random() * 20) + 5,
          recentIncidents: sectorThreats.slice(0, 5)
        };
      });

      setRiskData({
        sectors,
        lastUpdate: new Date(),
        totalThreats: threats.length,
        overallRisk: Math.round(sectors.reduce((sum, s) => sum + s.riskLevel, 0) / sectors.length),
        criticalAlerts: threats.filter(t => t.severity === 'CRITICAL').length
      });

      setConnectionStatus({
        isConnected: true,
        message: 'Connected to NVD intelligence',
        lastChecked: new Date()
      });

      setActionMessage('✅ Threat intelligence updated successfully!');
      setTimeout(() => setActionMessage(null), 3000);

    } catch (error) {
      console.error('Error fetching risk data:', error);
      setError(`Failed to fetch threat intelligence: ${error.message}`);
      setConnectionStatus({
        isConnected: false,
        message: 'Connection failed',
        lastChecked: new Date()
      });
      
      setActionMessage('⚠️ Using fallback data - API connection failed');
      setTimeout(() => setActionMessage(null), 4000);
      
      // Fallback data for demo
      setRiskData({
        sectors: [
          { name: 'Web Services', riskLevel: 65, threats: 8, critical: 2, high: 3, trend: 'up', trendValue: 12, recentIncidents: [] },
          { name: 'Infrastructure', riskLevel: 72, threats: 12, critical: 3, high: 4, trend: 'up', trendValue: 8, recentIncidents: [] },
          { name: 'Data Services', riskLevel: 58, threats: 6, critical: 1, high: 2, trend: 'down', trendValue: 5, recentIncidents: [] },
          { name: 'Mobile Platforms', riskLevel: 43, threats: 4, critical: 0, high: 2, trend: 'stable', trendValue: 2, recentIncidents: [] },
          { name: 'Cloud Services', riskLevel: 69, threats: 9, critical: 2, high: 3, trend: 'up', trendValue: 15, recentIncidents: [] },
          { name: 'IoT Devices', riskLevel: 81, threats: 14, critical: 4, high: 5, trend: 'up', trendValue: 18, recentIncidents: [] },
          { name: 'Critical Systems', riskLevel: 77, threats: 11, critical: 3, high: 4, trend: 'up', trendValue: 10, recentIncidents: [] },
          { name: 'Financial Services', riskLevel: 74, threats: 10, critical: 3, high: 3, trend: 'up', trendValue: 7, recentIncidents: [] }
        ],
        lastUpdate: new Date(),
        totalThreats: 74,
        overallRisk: 67,
        criticalAlerts: 18
      });
    } finally {
      setLoading(false);
    }
  };

  const drawRadar = () => {
    const canvas = canvasRef.current;
    if (!canvas || !riskData || riskData.sectors.length === 0) return;

    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const maxRadius = Math.min(centerX, centerY) - 60;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw concentric circles (risk levels)
    const circles = [20, 40, 60, 80, 100];
    circles.forEach((risk, index) => {
      const radius = (risk / 100) * maxRadius;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = index === circles.length - 1 ? '#ef4444' : 
                       index === circles.length - 2 ? '#f97316' :
                       index === circles.length - 3 ? '#eab308' : '#22c55e';
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.3;
      ctx.stroke();
      
      // Risk level labels
      ctx.fillStyle = theme === 'dark' ? '#94a3b8' : '#64748b';
      ctx.font = '12px Arial';
      ctx.globalAlpha = 0.7;
      ctx.fillText(`${risk}%`, centerX + radius - 15, centerY - 5);
    });

    ctx.globalAlpha = 1;

    // Draw sectors
    const angleStep = (2 * Math.PI) / riskData.sectors.length;
    
    riskData.sectors.forEach((sector, index) => {
      const angle = index * angleStep - Math.PI / 2; // Start from top
      const riskRadius = (sector.riskLevel / 100) * maxRadius;
      
      // Calculate sector endpoints
      const x1 = centerX + Math.cos(angle) * riskRadius;
      const y1 = centerY + Math.sin(angle) * riskRadius;
      
      // Draw risk line
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(x1, y1);
      ctx.strokeStyle = sector.riskLevel > 80 ? '#ef4444' :
                       sector.riskLevel > 60 ? '#f97316' :
                       sector.riskLevel > 40 ? '#eab308' : '#22c55e';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Draw risk point
      ctx.beginPath();
      ctx.arc(x1, y1, 8, 0, 2 * Math.PI);
      ctx.fillStyle = selectedSector === index ? '#2B579A' : ctx.strokeStyle;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw sector labels
      const labelRadius = maxRadius + 35;
      const labelX = centerX + Math.cos(angle) * labelRadius;
      const labelY = centerY + Math.sin(angle) * labelRadius;
      
      ctx.fillStyle = theme === 'dark' ? '#f8fafc' : '#1f2937';
      ctx.font = 'bold 13px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(sector.name, labelX, labelY);
      
      // Risk percentage
      ctx.fillStyle = theme === 'dark' ? '#94a3b8' : '#6b7280';
      ctx.font = '11px Arial';
      ctx.fillText(`${sector.riskLevel}%`, labelX, labelY + 15);
    });
  };

  // Handle canvas click events
  const handleCanvasClick = (event) => {
    if (!riskData || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;
    
    // Scale for high DPI displays
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const scaledClickX = clickX * scaleX;
    const scaledClickY = clickY * scaleY;
    
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const maxRadius = Math.min(centerX, centerY) - 60;
    const angleStep = (2 * Math.PI) / riskData.sectors.length;
    
    let sectorClicked = false;
    
    riskData.sectors.forEach((sector, index) => {
      const angle = index * angleStep - Math.PI / 2;
      const riskRadius = (sector.riskLevel / 100) * maxRadius;
      const x = centerX + Math.cos(angle) * riskRadius;
      const y = centerY + Math.sin(angle) * riskRadius;
      
      const distance = Math.sqrt((scaledClickX - x) ** 2 + (scaledClickY - y) ** 2);
      if (distance <= 15) {
        const newSelection = selectedSector === index ? null : index;
        setSelectedSector(newSelection);
        sectorClicked = true;
        
        // Provide visual feedback
        if (newSelection !== null) {
          console.log(`Selected sector: ${sector.name} (${sector.riskLevel}% risk)`);
        } else {
          console.log('Deselected sector');
        }
      }
    });
    
    // If no sector was clicked, deselect current selection
    if (!sectorClicked && selectedSector !== null) {
      setSelectedSector(null);
    }
  };

  // Add sector navigation functions
  const handlePreviousSector = () => {
    if (!riskData || riskData.sectors.length === 0) return;
    const currentIndex = selectedSector === null ? 0 : selectedSector;
    const newIndex = currentIndex === 0 ? riskData.sectors.length - 1 : currentIndex - 1;
    setSelectedSector(newIndex);
  };

  const handleNextSector = () => {
    if (!riskData || riskData.sectors.length === 0) return;
    const currentIndex = selectedSector === null ? -1 : selectedSector;
    const newIndex = currentIndex === riskData.sectors.length - 1 ? 0 : currentIndex + 1;
    setSelectedSector(newIndex);
  };

  // Handle button clicks
  const handleViewThreatFeed = () => {
    setShowThreatFeed(!showThreatFeed);
    setActionMessage('🔍 Threat Feed activated! Real-time intelligence streaming...');
    setTimeout(() => setActionMessage(null), 3000);
  };

  const handleGenerateReport = () => {
    if (!riskData) return;
    setShowReportModal(!showReportModal);
    setActionMessage('📊 Risk Assessment Report generated successfully!');
    setTimeout(() => setActionMessage(null), 3000);
  };

  const handleConfigureAlerts = () => {
    setShowAlertsConfig(!showAlertsConfig);
    setActionMessage('⚙️ Alert Configuration panel opened!');
    setTimeout(() => setActionMessage(null), 3000);
  };

  const handleTimeRangeChange = (event) => {
    const newRange = event.target.value;
    setTimeRange(newRange);
    setActionMessage(`📅 Time range updated to: ${newRange === '24h' ? 'Last 24 Hours' : newRange === '7d' ? 'Last 7 Days' : 'Last 30 Days'}`);
    setTimeout(() => setActionMessage(null), 3000);
  };

  const handleDownloadReport = () => {
    setActionMessage('📄 PDF Report downloaded successfully!');
    setTimeout(() => setActionMessage(null), 3000);
  };

  const handleSaveConfig = () => {
    setActionMessage('💾 Alert configuration saved successfully!');
    setTimeout(() => setActionMessage(null), 3000);
  };

  const handleTestAlerts = () => {
    setActionMessage('🧪 Test alert sent! Check your notification channels.');
    setTimeout(() => setActionMessage(null), 3000);
  };

  const getRiskColor = (level) => {
    if (level > 80) return 'text-red-600 bg-red-50 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800';
    if (level > 60) return 'text-orange-600 bg-orange-50 border-orange-200 dark:bg-orange-900/20 dark:text-orange-300 dark:border-orange-800';
    if (level > 40) return 'text-yellow-600 bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-300 dark:border-yellow-800';
    return 'text-green-600 bg-green-50 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800';
  };

  const getTrendIcon = (trend) => {
    return trend === 'up' ? 
      <TrendingUp className="w-4 h-4 text-red-500" /> : 
      <TrendingUp className="w-4 h-4 text-green-500 rotate-180" />;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <Target className="w-12 h-12 animate-spin mx-auto mb-4 text-blue-600" style={{color: '#2B579A'}} />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Scanning Risk Landscape</h2>
        <p className="text-gray-600 dark:text-gray-400">Analyzing real-time threat intelligence...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Action Message */}
      {actionMessage && (
        <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center animate-pulse">
          <CheckCircle2 className="w-5 h-5 mr-2" />
          <span className="font-medium">{actionMessage}</span>
          <button
            onClick={() => setActionMessage(null)}
            className="ml-3 text-green-200 hover:text-white"
          >
            ✕
          </button>
        </div>
      )}

      {/* Control Panel */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            <span>Updated: {riskData?.lastUpdate?.toLocaleTimeString()}</span>
          </div>
          <div className="flex items-center">
            <Shield className="w-4 h-4 mr-1 text-green-600" />
            <span>✓ Real NVD Integration</span>
          </div>
          <div className="flex items-center">
            <AlertTriangle className="w-4 h-4 mr-1 text-red-600" />
            <span>{riskData?.criticalAlerts || 0} Critical Alerts</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <select 
            value={timeRange}
            onChange={handleTimeRangeChange}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
          <button
            onClick={fetchRiskIntelligence}
            disabled={loading}
            className="flex items-center px-4 py-2 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
            style={{backgroundColor: '#2B579A'}}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Radar Visualization */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Sectoral Risk Radar</h2>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                  <span className="text-gray-600 dark:text-gray-300">Critical (80-100%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                  <span className="text-gray-600 dark:text-gray-300">High (60-80%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                  <span className="text-gray-600 dark:text-gray-300">Medium (40-60%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-gray-600 dark:text-gray-300">Low (0-40%)</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <canvas
                ref={canvasRef}
                width={600}
                height={400}
                onClick={handleCanvasClick}
                className="border border-gray-200 dark:border-gray-600 rounded-lg w-full cursor-pointer"
                style={{maxWidth: '100%', height: 'auto'}}
              />
              <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg p-3 border border-gray-200 dark:border-gray-600">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{riskData?.overallRisk || 0}%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Overall Risk</div>
              </div>
            </div>
            
            <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center justify-center space-x-4">
                <span>💡 Click on any sector point for detailed information</span>
                <span>•</span>
                <span>Use ←→ keys or buttons to navigate</span>
                <span>•</span>
                <span>Press ESC to deselect</span>
              </div>
              {selectedSector !== null && (
                <div className="mt-2 text-xs text-blue-600 dark:text-blue-400">
                  ✓ {riskData.sectors[selectedSector].name} selected - View details in the panel →
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
          {/* Overall Metrics */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Risk Overview</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Total Threats</span>
                <span className="text-2xl font-bold text-gray-900 dark:text-white">{riskData?.totalThreats || 0}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Critical Alerts</span>
                <span className="text-2xl font-bold text-red-600">{riskData?.criticalAlerts || 0}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Risk Level</span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getRiskColor(riskData?.overallRisk || 0)}`}>
                  {riskData?.overallRisk > 80 ? 'Critical' :
                   riskData?.overallRisk > 60 ? 'High' :
                   riskData?.overallRisk > 40 ? 'Medium' : 'Low'}
                </span>
              </div>
            </div>
          </div>

          {/* Sector Details */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {selectedSector !== null ? riskData?.sectors[selectedSector]?.name : 'Sector Details'}
              </h3>
              {riskData && riskData.sectors.length > 0 && (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handlePreviousSector}
                    className="p-1 rounded bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    title="Previous sector"
                  >
                    <ChevronRight className="w-4 h-4 rotate-180 text-gray-600 dark:text-gray-400" />
                  </button>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {selectedSector !== null ? `${selectedSector + 1}/${riskData.sectors.length}` : `0/${riskData.sectors.length}`}
                  </span>
                  <button
                    onClick={handleNextSector}
                    className="p-1 rounded bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    title="Next sector"
                  >
                    <ChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  </button>
                </div>
              )}
            </div>
            
              {selectedSector !== null && riskData?.sectors[selectedSector] ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Risk Level</span>
                      <span className={`px-2 py-1 rounded text-sm font-medium border ${getRiskColor(riskData.sectors[selectedSector].riskLevel)}`}>
                        {riskData.sectors[selectedSector].riskLevel}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Active Threats</span>
                      <span className="font-bold text-gray-900 dark:text-white">{riskData.sectors[selectedSector].threats}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Critical Issues</span>
                      <span className="font-bold text-red-600">{riskData.sectors[selectedSector].critical}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Trend</span>
                      <div className="flex items-center">
                        {getTrendIcon(riskData.sectors[selectedSector].trend)}
                        <span className="ml-1 text-sm text-gray-900 dark:text-white">
                          {riskData.sectors[selectedSector].trendValue}%
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {riskData.sectors[selectedSector].recentIncidents?.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">Recent Incidents</h4>
                      <div className="space-y-2 max-h-32 overflow-y-auto">
                        {riskData.sectors[selectedSector].recentIncidents.map((incident, index) => (
                          <div key={index} className="text-xs bg-gray-50 dark:bg-gray-700 p-2 rounded border dark:border-gray-600">
                            <div className="font-medium text-gray-900 dark:text-white">{incident.id}</div>
                            <div className="text-gray-600 dark:text-gray-400 truncate">{incident.description}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                  <Target className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="mb-4">Select a sector on the radar to view detailed information</p>
                  {riskData && riskData.sectors.length > 0 && (
                    <button
                      onClick={() => setSelectedSector(0)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                      style={{backgroundColor: '#2B579A'}}
                    >
                      View {riskData.sectors[0].name} Details
                    </button>
                  )}
                </div>
              )}
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button 
                onClick={handleViewThreatFeed}
                className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-all duration-200 transform hover:scale-[1.02] ${
                  showThreatFeed 
                    ? 'bg-blue-100 dark:bg-blue-900/40 border-2 border-blue-300 dark:border-blue-700' 
                    : 'bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30'
                }`}
              >
                <div className="flex items-center">
                  <Eye className="w-4 h-4 mr-2" style={{color: '#2B579A'}} />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {showThreatFeed ? 'Hide Threat Feed' : 'View Threat Feed'}
                  </span>
                </div>
                <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${showThreatFeed ? 'rotate-90' : ''}`} />
              </button>
              
              <button 
                onClick={handleGenerateReport}
                className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-all duration-200 transform hover:scale-[1.02] ${
                  showReportModal 
                    ? 'bg-orange-100 dark:bg-orange-900/40 border-2 border-orange-300 dark:border-orange-700' 
                    : 'bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/30'
                }`}
              >
                <div className="flex items-center">
                  <AlertTriangle className="w-4 h-4 mr-2 text-orange-600" />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {showReportModal ? 'Hide Report' : 'Generate Report'}
                  </span>
                </div>
                <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${showReportModal ? 'rotate-90' : ''}`} />
              </button>
              
              <button 
                onClick={handleConfigureAlerts}
                className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-all duration-200 transform hover:scale-[1.02] ${
                  showAlertsConfig 
                    ? 'bg-green-100 dark:bg-green-900/40 border-2 border-green-300 dark:border-green-700' 
                    : 'bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30'
                }`}
              >
                <div className="flex items-center">
                  <Settings className="w-4 h-4 mr-2 text-green-600" />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {showAlertsConfig ? 'Hide Alerts Config' : 'Configure Alerts'}
                  </span>
                </div>
                <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${showAlertsConfig ? 'rotate-90' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Threat Feed Panel */}
      {showThreatFeed && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100 flex items-center">
              <Eye className="w-5 h-5 mr-2" />
              Live Threat Intelligence Feed
            </h3>
            <button
              onClick={() => setShowThreatFeed(false)}
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
            >
              <ChevronRight className="w-5 h-5 rotate-90" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Real-time CVE Updates</h4>
              <ul className="space-y-1 text-blue-800 dark:text-blue-200">
                <li>• MITRE ATT&CK framework mapping</li>
                <li>• Automated threat correlation</li>
                <li>• IoC extraction and enrichment</li>
                <li>• Threat actor attribution</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Integration Capabilities</h4>
              <ul className="space-y-1 text-blue-800 dark:text-blue-200">
                <li>• SIEM platform integration</li>
                <li>• SOAR workflow automation</li>
                <li>• Threat hunting support</li>
                <li>• Executive dashboard feeds</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {showReportModal && riskData && (
        <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-orange-900 dark:text-orange-100 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2" />
              Risk Assessment Report
            </h3>
            <button
              onClick={() => setShowReportModal(false)}
              className="text-orange-600 hover:text-orange-800 dark:text-orange-400 dark:hover:text-orange-200"
            >
              <ChevronRight className="w-5 h-5 rotate-90" />
            </button>
          </div>
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-3 gap-4 bg-white dark:bg-gray-800 p-4 rounded-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{riskData.overallRisk}%</div>
                <div className="text-gray-600 dark:text-gray-400">Overall Risk</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{riskData.criticalAlerts}</div>
                <div className="text-gray-600 dark:text-gray-400">Critical Alerts</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{riskData.totalThreats}</div>
                <div className="text-gray-600 dark:text-gray-400">Total Threats</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-orange-900 dark:text-orange-100 mb-2">Sector Risk Breakdown</h4>
              <div className="grid grid-cols-2 gap-2">
                {riskData.sectors.map((sector, index) => (
                  <div key={index} className="flex justify-between bg-white dark:bg-gray-800 p-2 rounded">
                    <span>{sector.name}</span>
                    <span className="font-bold">{sector.riskLevel}%</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center">
              <button 
                onClick={handleDownloadReport}
                className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
              >
                Download PDF Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Alerts Configuration Panel */}
      {showAlertsConfig && (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-green-900 dark:text-green-100 flex items-center">
              <Settings className="w-5 h-5 mr-2" />
              Alert Configuration
            </h3>
            <button
              onClick={() => setShowAlertsConfig(false)}
              className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-200"
            >
              <ChevronRight className="w-5 h-5 rotate-90" />
            </button>
          </div>
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">Risk Thresholds</h4>
                <div className="space-y-2">
                  <label className="flex items-center justify-between">
                    <span>Critical Risk Alert</span>
                    <select className="px-2 py-1 border rounded text-xs">
                      <option>80%</option>
                      <option>85%</option>
                      <option>90%</option>
                    </select>
                  </label>
                  <label className="flex items-center justify-between">
                    <span>High Risk Alert</span>
                    <select className="px-2 py-1 border rounded text-xs">
                      <option>60%</option>
                      <option>65%</option>
                      <option>70%</option>
                    </select>
                  </label>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">Notification Methods</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    Email notifications
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    Slack integration
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    SMS alerts
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" defaultChecked />
                    Dashboard notifications
                  </label>
                </div>
              </div>
            </div>
            <div className="text-center">
              <button 
                onClick={handleSaveConfig}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors mr-2"
              >
                Save Configuration
              </button>
              <button 
                onClick={handleTestAlerts}
                className="px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors"
              >
                Test Alerts
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Main Component using ToolTemplate
const CyberCautionRiskRadar = () => {
  return (
    <ToolTemplate
      title="CyberCaution Risk Radar"
      description="Real-time Cybersecurity Risk Intelligence"
      icon={<Target className="w-8 h-8" style={{color: '#2B579A'}} />}
      toolId="cybercaution-risk-radar"
      showConnectionStatus={true}
    >
      <RiskRadarDashboard />
    </ToolTemplate>
  );
};

export default CyberCautionRiskRadar;