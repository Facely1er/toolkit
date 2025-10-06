import React, { useState, useEffect } from 'react';
import ToolTemplate from './ToolTemplate';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Alert, AlertDescription } from '../../components/ui/Alert';
import { 
  Shield, TrendingUp, AlertTriangle, CheckCircle, 
  RefreshCw, Download, Search, Filter, BarChart3,
  Globe, Lock, Activity, Users, Clock, ExternalLink
} from 'lucide-react';

// Example of a new tool following CyberCaution patterns
const SecurityScorecard = () => {
  // State management
  const [vendors, setVendors] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastScan, setLastScan] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Security metrics state
  const [securityMetrics, setSecurityMetrics] = useState({
    overallScore: 0,
    domainSecurity: 0,
    networkSecurity: 0,
    applicationSecurity: 0,
    dataProtection: 0
  });

  // Simulate loading vendor data
  useEffect(() => {
    loadVendorScores();
  }, []);

  const loadVendorScores = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      setTimeout(() => {
        setVendors([
          {
            id: 1,
            name: 'TechCorp Solutions',
            domain: 'techcorp.com',
            overallScore: 85,
            lastScanned: '2025-01-15',
            riskFactors: ['Outdated SSL Certificate', 'Open Ports Detected'],
            improvements: ['SSL Certificate Updated', 'Security Headers Implemented']
          },
          {
            id: 2,
            name: 'DataFlow Analytics',
            domain: 'dataflow.io',
            overallScore: 72,
            lastScanned: '2025-01-14',
            riskFactors: ['Missing SPF Record', 'Weak Password Policy'],
            improvements: ['2FA Enabled', 'HTTPS Enforced']
          }
        ]);
        setIsLoading(false);
        setLastScan(new Date().toISOString());
      }, 1000);
    } catch (err) {
      setError('Failed to load vendor security scores');
      setIsLoading(false);
    }
  };

  const scanVendor = async (vendor) => {
    setSelectedVendor(vendor);
    setIsLoading(true);
    
    try {
      // Simulate security scan
      setTimeout(() => {
        setSecurityMetrics({
          overallScore: vendor.overallScore,
          domainSecurity: Math.floor(Math.random() * 30) + 70,
          networkSecurity: Math.floor(Math.random() * 30) + 70,
          applicationSecurity: Math.floor(Math.random() * 30) + 70,
          dataProtection: Math.floor(Math.random() * 30) + 70
        });
        setIsLoading(false);
      }, 2000);
    } catch (err) {
      setError('Failed to scan vendor');
      setIsLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Strong';
    if (score >= 60) return 'Moderate';
    return 'Weak';
  };

  // Progress bar component
  const ProgressBar = ({ value, label }) => (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-600 dark:text-gray-400">{label}</span>
        <span className={`font-medium ${getScoreColor(value)}`}>{value}%</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div 
          className={`h-2 rounded-full transition-all duration-500 ${
            value >= 80 ? 'bg-green-500' : value >= 60 ? 'bg-yellow-500' : 'bg-red-500'
          }`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );

  // Main dashboard view
  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Vendors Monitored</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{vendors.length}</p>
              </div>
              <Shield className="h-6 w-6 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Average Score</p>
                <p className="text-2xl font-bold text-green-600">
                  {vendors.length > 0 
                    ? Math.round(vendors.reduce((sum, v) => sum + v.overallScore, 0) / vendors.length)
                    : 0}%
                </p>
              </div>
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Risk Factors</p>
                <p className="text-2xl font-bold text-red-600">
                  {vendors.reduce((sum, v) => sum + v.riskFactors.length, 0)}
                </p>
              </div>
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Last Scan</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {lastScan ? new Date(lastScan).toLocaleDateString() : 'Never'}
                </p>
              </div>
              <Clock className="h-6 w-6 text-gray-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-white">Security Monitoring</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-4">
            <button
              onClick={loadVendorScores}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh Scores
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              <Download className="h-4 w-4" />
              Export Report
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search vendors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>

          {/* Vendor List */}
          <div className="space-y-3">
            {vendors
              .filter(v => v.name.toLowerCase().includes(searchTerm.toLowerCase()))
              .map(vendor => (
                <div 
                  key={vendor.id}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => scanVendor(vendor)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{vendor.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{vendor.domain}</p>
                    </div>
                    <div className="text-right">
                      <div className={`text-2xl font-bold ${getScoreColor(vendor.overallScore)}`}>
                        {vendor.overallScore}%
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {getScoreLabel(vendor.overallScore)}
                      </div>
                    </div>
                  </div>
                  
                  {vendor.riskFactors.length > 0 && (
                    <div className="mt-2 flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                      <span className="text-sm text-red-600">
                        {vendor.riskFactors.length} risk factors detected
                      </span>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Vendor detail view
  const renderVendorDetail = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedVendor.name}</h2>
          <p className="text-gray-600 dark:text-gray-400">{selectedVendor.domain}</p>
        </div>
        <button
          onClick={() => setSelectedVendor(null)}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          Back to Dashboard
        </button>
      </div>

      {/* Security Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Security Assessment Results
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="text-center mb-6">
              <div className={`text-5xl font-bold ${getScoreColor(securityMetrics.overallScore)}`}>
                {securityMetrics.overallScore}%
              </div>
              <div className="text-lg text-gray-600 dark:text-gray-400">
                Overall Security Score
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ProgressBar value={securityMetrics.domainSecurity} label="Domain Security" />
              <ProgressBar value={securityMetrics.networkSecurity} label="Network Security" />
              <ProgressBar value={securityMetrics.applicationSecurity} label="Application Security" />
              <ProgressBar value={securityMetrics.dataProtection} label="Data Protection" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Risk Factors */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            Identified Risk Factors
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {selectedVendor.riskFactors.map((risk, index) => (
              <Alert key={index} variant="warning">
                <AlertDescription>{risk}</AlertDescription>
              </Alert>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Improvements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            Recent Improvements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {selectedVendor.improvements.map((improvement, index) => (
              <Alert key={index} variant="success">
                <AlertDescription>{improvement}</AlertDescription>
              </Alert>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Main render
  return (
    <ToolTemplate
      title="Security Scorecard"
      description="Real-time vendor security monitoring and assessment"
      icon={<Shield className="h-8 w-8 text-blue-600" />}
      toolId="security-scorecard-001"
      showConnectionStatus={true}
      isLoading={isLoading}
      error={error}
    >
      {selectedVendor ? renderVendorDetail() : renderDashboard()}
    </ToolTemplate>
  );
};

export default SecurityScorecard;