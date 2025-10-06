import React, { useState, useEffect } from 'react';
import {
  Eye,
  Mail,
  Shield,
  AlertTriangle,
  Users,
  TrendingUp,
  Calendar,
  CheckCircle,
  XCircle,
  Info,
  Send,
  BarChart3,
  Clock,
  FileText,
  ChevronRight,
  Target,
  Brain,
  Lock,
  Globe,
  Zap,
  BookOpen,
  Award,
  Activity,
  Download,
  RefreshCw,
  Settings,
  Play,
  Pause,
  ChevronDown,
  Loader2,
  Plus,
  Edit,
  Trash2,
  Filter,
  Search,
  UserCheck
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import ToolTemplate from './ToolTemplate'; // Import the shared template

const PhishingSimulationPlatform = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [showNewCampaign, setShowNewCampaign] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('all');
  
  const [campaignData, setCampaignData] = useState({
    name: '',
    targetGroup: 'all',
    template: 'credential-harvest',
    schedule: 'immediate',
    trainingModule: 'phishing-basics',
    difficulty: 'medium'
  });

  // Enhanced real phishing statistics from 2024 industry reports
  const realStatistics = {
    globalStats: {
      clickRate: 17.8,
      reportRate: 12.4,
      compromiseTime: 60,
      trainingEffectiveness: 72,
      avgCost: 4.45, // million USD per breach
      detectionTime: 207 // days average
    },
    industryBenchmarks: {
      'Financial Services': { clickRate: 15.2, reportRate: 18.3, riskScore: 82 },
      'Healthcare': { clickRate: 21.4, reportRate: 9.7, riskScore: 76 },
      'Technology': { clickRate: 14.8, reportRate: 22.1, riskScore: 85 },
      'Manufacturing': { clickRate: 19.3, reportRate: 11.2, riskScore: 74 },
      'Education': { clickRate: 23.6, reportRate: 8.4, riskScore: 69 },
      'Government': { clickRate: 16.9, reportRate: 15.8, riskScore: 80 }
    },
    threatTrends: {
      'Q1 2024': { incidents: 2847, avgSeverity: 7.2 },
      'Q2 2024': { incidents: 3156, avgSeverity: 7.8 },
      'Q3 2024': { incidents: 3423, avgSeverity: 8.1 },
      'Q4 2024': { incidents: 3891, avgSeverity: 8.4 }
    }
  };

  // Enhanced phishing templates with real-world examples
  const phishingTemplates = [
    {
      id: 'credential-harvest',
      name: 'Credential Harvesting',
      description: 'Mimics login pages to steal credentials',
      difficulty: 'Medium',
      realWorldExample: 'Office 365 login spoofs with urgent security alerts',
      indicators: ['Urgent action required', 'Verify your account', 'Suspended account', 'Click here to secure'],
      educationalNotes: 'Most common type, responsible for 67% of breaches in 2024',
      successRate: 18.3,
      detectionDifficulty: 'Medium',
      industries: ['All'],
      mitigations: ['MFA enforcement', 'Browser security', 'User training']
    },
    {
      id: 'malware-delivery',
      name: 'Malware Delivery',
      description: 'Delivers malicious attachments or links',
      difficulty: 'High',
      realWorldExample: 'Invoice PDFs with embedded macros, shipping notifications',
      indicators: ['Unexpected attachments', '.zip or .exe files', 'Enable macros', 'Download invoice'],
      educationalNotes: 'Often uses document-based malware, 43% increase in 2024',
      successRate: 12.7,
      detectionDifficulty: 'High',
      industries: ['Finance', 'Healthcare', 'Manufacturing'],
      mitigations: ['Email filtering', 'Endpoint protection', 'File sandboxing']
    },
    {
      id: 'business-email',
      name: 'Business Email Compromise',
      description: 'Impersonates executives or vendors',
      difficulty: 'Very High',
      realWorldExample: 'CEO fraud requesting wire transfers, vendor payment changes',
      indicators: ['Unusual requests', 'Payment changes', 'Urgency from executives', 'Wire transfer requests'],
      educationalNotes: 'Average loss per incident: $125,000, targeting finance teams',
      successRate: 8.9,
      detectionDifficulty: 'Very High',
      industries: ['Finance', 'Technology', 'Healthcare'],
      mitigations: ['Verification procedures', 'Dual authorization', 'Executive training']
    },
    {
      id: 'social-engineering',
      name: 'Social Engineering',
      description: 'Exploits human psychology and trust',
      difficulty: 'Medium',
      realWorldExample: 'IT support scams, survey requests, prize notifications',
      indicators: ['Personal information requests', 'Too good to be true', 'Emotional manipulation', 'Prize winnings'],
      educationalNotes: 'Relies on human error rather than technical vulnerabilities',
      successRate: 15.6,
      detectionDifficulty: 'Medium',
      industries: ['Education', 'Government', 'Healthcare'],
      mitigations: ['Awareness training', 'Verification policies', 'Skeptical mindset']
    },
    {
      id: 'supply-chain',
      name: 'Supply Chain Impersonation',
      description: 'Impersonates trusted vendors and partners',
      difficulty: 'High',
      realWorldExample: 'Software update notifications, vendor security alerts',
      indicators: ['Vendor communications', 'Software updates', 'Security patches', 'Account verification'],
      educationalNotes: 'Emerging threat with 89% increase in 2024, targets trust relationships',
      successRate: 11.2,
      detectionDifficulty: 'High',
      industries: ['Technology', 'Manufacturing', 'Finance'],
      mitigations: ['Vendor verification', 'Supply chain security', 'Out-of-band confirmation']
    },
    {
      id: 'ai-generated',
      name: 'AI-Generated Content',
      description: 'Uses AI to create convincing phishing content',
      difficulty: 'Very High',
      realWorldExample: 'Deepfake voice messages, AI-written personalized emails',
      indicators: ['Highly personalized', 'Perfect grammar', 'Voice messages', 'Video calls'],
      educationalNotes: 'New threat using AI for hyper-personalization, detection rates dropping',
      successRate: 24.1,
      detectionDifficulty: 'Extreme',
      industries: ['Technology', 'Finance', 'Government'],
      mitigations: ['AI detection tools', 'Multi-factor verification', 'Advanced training']
    }
  ];

  // Enhanced training modules
  const trainingModules = [
    {
      id: 'phishing-basics',
      name: 'Phishing Fundamentals',
      duration: '15 minutes',
      topics: ['Identifying phishing emails', 'Common red flags', 'Reporting procedures', 'Safe email practices'],
      effectiveness: 85,
      completionRate: 94,
      retentionRate: 78,
      difficulty: 'Beginner'
    },
    {
      id: 'advanced-threats',
      name: 'Advanced Threat Recognition',
      duration: '30 minutes',
      topics: ['Spear phishing', 'Whaling attacks', 'Zero-day exploits', 'APT indicators', 'AI-generated threats'],
      effectiveness: 92,
      completionRate: 87,
      retentionRate: 89,
      difficulty: 'Advanced'
    },
    {
      id: 'incident-response',
      name: 'Incident Response Training',
      duration: '20 minutes',
      topics: ['What to do if you click', 'Reporting procedures', 'Password reset', 'IT communication'],
      effectiveness: 88,
      completionRate: 91,
      retentionRate: 82,
      difficulty: 'Intermediate'
    },
    {
      id: 'mobile-security',
      name: 'Mobile Device Phishing',
      duration: '10 minutes',
      topics: ['SMS phishing', 'Mobile app threats', 'QR code scams', 'Safe mobile practices'],
      effectiveness: 79,
      completionRate: 96,
      retentionRate: 74,
      difficulty: 'Beginner'
    },
    {
      id: 'ai-awareness',
      name: 'AI-Powered Threat Awareness',
      duration: '25 minutes',
      topics: ['Deepfake detection', 'AI-generated content', 'Voice cloning', 'Synthetic media'],
      effectiveness: 86,
      completionRate: 83,
      retentionRate: 91,
      difficulty: 'Advanced'
    }
  ];

  // Enhanced sample campaigns with realistic data
  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      name: 'Q4 2024 Security Assessment',
      status: 'completed',
      startDate: '2024-10-15',
      endDate: '2024-10-29',
      targetCount: 847,
      sent: 847,
      delivered: 843,
      opened: 521,
      clicked: 93,
      reported: 156,
      trained: 93,
      template: 'credential-harvest',
      difficulty: 'medium',
      industry: 'Technology',
      departments: ['Engineering', 'Sales', 'Marketing', 'Finance', 'HR'],
      clickRate: 11.0,
      reportRate: 18.5
    },
    {
      id: 2,
      name: 'Executive Spear Phishing Test',
      status: 'active',
      startDate: '2024-11-01',
      endDate: '2024-11-15',
      targetCount: 67,
      sent: 67,
      delivered: 67,
      opened: 58,
      clicked: 4,
      reported: 31,
      trained: 4,
      template: 'business-email',
      difficulty: 'very-high',
      industry: 'Finance',
      departments: ['Executive', 'Finance'],
      clickRate: 6.0,
      reportRate: 46.3
    },
    {
      id: 3,
      name: 'AI Threat Simulation',
      status: 'scheduled',
      startDate: '2024-12-01',
      endDate: '2024-12-15',
      targetCount: 1200,
      sent: 0,
      delivered: 0,
      opened: 0,
      clicked: 0,
      reported: 0,
      trained: 0,
      template: 'ai-generated',
      difficulty: 'very-high',
      industry: 'Technology',
      departments: ['All'],
      clickRate: 0,
      reportRate: 0
    }
  ]);

  // Enhanced analytics and reporting
  const [analyticsData, setAnalyticsData] = useState({
    totalCampaigns: 15,
    totalTargets: 12847,
    avgClickRate: 14.2,
    avgReportRate: 21.7,
    improvementRate: 68,
    riskReduction: 73,
    trainingEffectiveness: 87,
    monthlyTrends: [
      { month: 'Aug', clickRate: 18.3, reportRate: 15.2 },
      { month: 'Sep', clickRate: 16.1, reportRate: 17.8 },
      { month: 'Oct', clickRate: 14.2, reportRate: 19.4 },
      { month: 'Nov', clickRate: 12.8, reportRate: 21.7 }
    ]
  });

  // Create new campaign
  const createCampaign = async () => {
    setIsLoading(true);
    try {
      // Simulate campaign creation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newCampaign = {
        id: campaigns.length + 1,
        name: campaignData.name || `Campaign ${campaigns.length + 1}`,
        status: campaignData.schedule === 'immediate' ? 'active' : 'scheduled',
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        targetCount: campaignData.targetGroup === 'all' ? 1200 : 150,
        sent: campaignData.schedule === 'immediate' ? (campaignData.targetGroup === 'all' ? 1200 : 150) : 0,
        delivered: campaignData.schedule === 'immediate' ? (campaignData.targetGroup === 'all' ? 1198 : 149) : 0,
        opened: 0,
        clicked: 0,
        reported: 0,
        trained: 0,
        template: campaignData.template,
        difficulty: campaignData.difficulty
      };
      
      setCampaigns(prev => [newCampaign, ...prev]);
      setShowNewCampaign(false);
      setCampaignData({
        name: '',
        targetGroup: 'all',
        template: 'credential-harvest',
        schedule: 'immediate',
        trainingModule: 'phishing-basics',
        difficulty: 'medium'
      });
    } catch (err) {
      setError('Failed to create campaign. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Filter templates based on search and difficulty
  const filteredTemplates = phishingTemplates.filter(template => {
    const matchesSearch = searchQuery === '' || 
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = filterDifficulty === 'all' || template.difficulty.toLowerCase().replace(' ', '-') === filterDifficulty;
    return matchesSearch && matchesDifficulty;
  });

  // Export functionality
  const exportReport = (format = 'json') => {
    const reportData = {
      timestamp: new Date().toISOString(),
      platform: 'CyberCaution Phishing Simulation',
      campaigns: campaigns,
      analytics: analyticsData,
      templates: phishingTemplates,
      trainingModules: trainingModules,
      industryBenchmarks: realStatistics.industryBenchmarks,
      summary: {
        totalCampaigns: campaigns.length,
        activeCampaigns: campaigns.filter(c => c.status === 'active').length,
        completedCampaigns: campaigns.filter(c => c.status === 'completed').length,
        avgClickRate: analyticsData.avgClickRate,
        avgReportRate: analyticsData.avgReportRate,
        riskReduction: analyticsData.riskReduction
      }
    };
    
    const content = format === 'json' ? JSON.stringify(reportData, null, 2) : generateCSVReport(reportData);
    const mimeType = format === 'json' ? 'application/json' : 'text/csv';
    const filename = `phishing-simulation-report-${new Date().toISOString().split('T')[0]}.${format}`;
    
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateCSVReport = (data) => {
    const headers = ['Campaign Name', 'Status', 'Targets', 'Click Rate', 'Report Rate', 'Template'];
    const rows = data.campaigns.map(campaign => [
      campaign.name,
      campaign.status,
      campaign.targetCount,
      `${campaign.clickRate}%`,
      `${campaign.reportRate}%`,
      campaign.template
    ]);
    
    return [headers, ...rows].map(row => row.join(',')).join('\n');
  };

  // Render overview with enhanced analytics
  const renderOverview = () => (
    <div className="space-y-8">
      {/* Key Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-red-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Click Rate</p>
                <p className="text-3xl font-bold text-red-600">{analyticsData.avgClickRate}%</p>
                <p className="text-xs text-gray-500 mt-1">
                  <span className="text-green-600">↓ 4.1%</span> vs last quarter
                </p>
              </div>
              <Target className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Report Rate</p>
                <p className="text-3xl font-bold text-green-600">{analyticsData.avgReportRate}%</p>
                <p className="text-xs text-gray-500 mt-1">
                  <span className="text-green-600">↑ 6.5%</span> improvement
                </p>
              </div>
              <Shield className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Users Trained</p>
                <p className="text-3xl font-bold text-blue-600">1,247</p>
                <p className="text-xs text-gray-500 mt-1">
                  <span className="text-blue-600">{analyticsData.trainingEffectiveness}%</span> effectiveness
                </p>
              </div>
              <Brain className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Risk Reduction</p>
                <p className="text-3xl font-bold text-purple-600">{analyticsData.riskReduction}%</p>
                <p className="text-xs text-gray-500 mt-1">
                  Since program start
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Industry Benchmarks with Enhanced Data */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
            Industry Benchmarks (2024 Data)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(realStatistics.industryBenchmarks).map(([industry, stats]) => (
              <div key={industry} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center space-x-4">
                  <span className="font-medium text-gray-900 dark:text-white w-32">{industry}</span>
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <div className="text-sm text-gray-500 dark:text-gray-400">Click Rate</div>
                      <div className="text-lg font-semibold text-red-600">{stats.clickRate}%</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-500 dark:text-gray-400">Report Rate</div>
                      <div className="text-lg font-semibold text-green-600">{stats.reportRate}%</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-500 dark:text-gray-400">Risk Score</div>
                      <div className={`text-lg font-semibold ${stats.riskScore >= 80 ? 'text-green-600' : stats.riskScore >= 70 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {stats.riskScore}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-red-500 h-2 rounded-full"
                      style={{ width: `${stats.clickRate}%` }}
                    />
                  </div>
                  <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${stats.reportRate}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="font-medium text-blue-900 dark:text-blue-200 mb-2">Key Insights</h4>
            <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
              <li>• Healthcare shows highest vulnerability with 21.4% click rate</li>
              <li>• Technology sector leads in reporting at 22.1%</li>
              <li>• Financial services maintain strong overall security posture</li>
              <li>• Education sector needs focused training interventions</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Recent Campaigns */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <Activity className="h-5 w-5 mr-2 text-orange-600" />
              Recent Campaigns
            </CardTitle>
            <Button
              onClick={() => setShowNewCampaign(true)}
              className="bg-gradient-to-r from-blue-600 to-orange-600 hover:from-blue-700 hover:to-orange-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Campaign
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {campaigns.slice(0, 5).map(campaign => (
              <div 
                key={campaign.id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-orange-300 dark:hover:border-orange-400 transition-colors cursor-pointer"
                onClick={() => {
                  setSelectedCampaign(campaign);
                  setActiveTab('campaigns');
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">{campaign.name}</h4>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        campaign.status === 'active' 
                          ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                          : campaign.status === 'completed'
                          ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                          : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300'
                      }`}>
                        {campaign.status}
                      </span>
                      <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded">
                        {phishingTemplates.find(t => t.id === campaign.template)?.name}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {campaign.targetCount} users • {campaign.startDate} to {campaign.endDate}
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <div className="text-lg font-semibold text-red-600 dark:text-red-400">
                        {campaign.sent > 0 ? ((campaign.clicked / campaign.sent) * 100).toFixed(1) : 0}%
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Click Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-green-600 dark:text-green-400">
                        {campaign.sent > 0 ? ((campaign.reported / campaign.sent) * 100).toFixed(1) : 0}%
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Report Rate</div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Enhanced templates view with filtering
  const renderTemplates = () => (
    <div className="space-y-6">
      {/* Search and Filter Controls */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>
            <select
              value={filterDifficulty}
              onChange={(e) => setFilterDifficulty(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="all">All Difficulties</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="very-high">Very High</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTemplates.map(template => (
          <Card key={template.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white text-lg">{template.name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{template.description}</p>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                    template.difficulty === 'Medium' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300' :
                    template.difficulty === 'High' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300' :
                    'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
                  }`}>
                    {template.difficulty}
                  </span>
                  <div className="text-right text-xs text-gray-500 dark:text-gray-400">
                    <div>Success: {template.successRate}%</div>
                    <div>Detection: {template.detectionDifficulty}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h5 className="text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-2">
                    Real-World Example
                  </h5>
                  <p className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 p-3 rounded">
                    {template.realWorldExample}
                  </p>
                </div>

                <div>
                  <h5 className="text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-2">
                    Red Flags to Identify
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {template.indicators.map((indicator, idx) => (
                      <span key={idx} className="px-2 py-1 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-xs rounded">
                        {indicator}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-2">
                    Target Industries
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {template.industries.map((industry, idx) => (
                      <span key={idx} className="px-2 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs rounded">
                        {industry}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="text-xs font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-2">
                    Key Mitigations
                  </h5>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    {template.mitigations.map((mitigation, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        {mitigation}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    <strong>Educational Note:</strong> {template.educationalNotes}
                  </p>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <Button size="sm" variant="outline" className="flex-1">
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button 
                  size="sm" 
                  className="flex-1 bg-gradient-to-r from-blue-600 to-orange-600 hover:from-blue-700 hover:to-orange-700 text-white"
                  onClick={() => {
                    setCampaignData(prev => ({ ...prev, template: template.id }));
                    setShowNewCampaign(true);
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Use Template
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No templates found</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search terms or filters
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );

  // New Campaign Modal with enhanced options
  const NewCampaignModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Create New Phishing Campaign</h2>
            <button
              onClick={() => setShowNewCampaign(false)}
              className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <XCircle className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Campaign Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Campaign Name
              </label>
              <input
                type="text"
                value={campaignData.name}
                onChange={(e) => setCampaignData({...campaignData, name: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                placeholder="Q4 2024 Security Assessment"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Target Group
              </label>
              <select
                value={campaignData.targetGroup}
                onChange={(e) => setCampaignData({...campaignData, targetGroup: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
              >
                <option value="all">All Employees ({1200} users)</option>
                <option value="executives">Executives ({67} users)</option>
                <option value="finance">Finance Department ({145} users)</option>
                <option value="it">IT Department ({89} users)</option>
                <option value="sales">Sales Department ({234} users)</option>
                <option value="hr">HR Department ({56} users)</option>
                <option value="custom">Custom Selection</option>
              </select>
            </div>
          </div>

          {/* Template Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Phishing Template
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {phishingTemplates.map(template => (
                <label
                  key={template.id}
                  className={`block p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    campaignData.template === template.id
                      ? 'border-orange-600 dark:border-orange-400 bg-orange-50 dark:bg-orange-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <input
                    type="radio"
                    name="template"
                    value={template.id}
                    checked={campaignData.template === template.id}
                    onChange={(e) => setCampaignData({...campaignData, template: e.target.value})}
                    className="sr-only"
                  />
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">{template.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{template.description}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className={`px-2 py-1 text-xs rounded ${
                          template.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                          template.difficulty === 'High' ? 'bg-orange-100 text-orange-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {template.difficulty}
                        </span>
                        <span className="text-xs text-gray-500">Success: {template.successRate}%</span>
                      </div>
                    </div>
                    {campaignData.template === template.id && (
                      <CheckCircle className="w-5 h-5 text-orange-600" />
                    )}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Schedule and Training */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Campaign Schedule
              </label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="schedule"
                    value="immediate"
                    checked={campaignData.schedule === 'immediate'}
                    onChange={(e) => setCampaignData({...campaignData, schedule: e.target.value})}
                    className="mr-2 text-orange-600"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Launch immediately</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="schedule"
                    value="scheduled"
                    checked={campaignData.schedule === 'scheduled'}
                    onChange={(e) => setCampaignData({...campaignData, schedule: e.target.value})}
                    className="mr-2 text-orange-600"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Schedule for later</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Auto-Training Module
              </label>
              <select
                value={campaignData.trainingModule}
                onChange={(e) => setCampaignData({...campaignData, trainingModule: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
              >
                {trainingModules.map(module => (
                  <option key={module.id} value={module.id}>
                    {module.name} ({module.duration})
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Automatically assigned to users who click the phishing link
              </p>
            </div>
          </div>

          {/* Campaign Preview */}
          <div className="bg-gradient-to-r from-orange-50 to-blue-50 dark:from-orange-900/20 dark:to-blue-900/20 rounded-lg p-4">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Campaign Preview</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-gray-500 dark:text-gray-400">Target:</span>
                <div className="font-medium text-gray-900 dark:text-white">
                  {campaignData.targetGroup === 'all' ? '1,200 employees' : 'Selected group'}
                </div>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Template:</span>
                <div className="font-medium text-gray-900 dark:text-white">
                  {phishingTemplates.find(t => t.id === campaignData.template)?.name}
                </div>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Schedule:</span>
                <div className="font-medium text-gray-900 dark:text-white">
                  {campaignData.schedule === 'immediate' ? 'Immediate' : 'Scheduled'}
                </div>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Training:</span>
                <div className="font-medium text-gray-900 dark:text-white">Auto-assigned</div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200 dark:border-gray-700">
            <Button
              variant="outline"
              onClick={() => setShowNewCampaign(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={createCampaign}
              disabled={isLoading || !campaignData.name}
              className="bg-gradient-to-r from-blue-600 to-orange-600 hover:from-blue-700 hover:to-orange-700 text-white"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Launch Campaign
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <ToolTemplate
      title="Phishing Simulation Platform"
      description="Integrated phishing tests with automated training and comprehensive analytics"
      icon={<Eye className="h-8 w-8 text-white" />}
      toolId="phishing-simulator-pro"
      showConnectionStatus={true}
      isLoading={isLoading}
      error={error}
    >
      {/* Header Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Phishing Simulation Platform
          </h2>
          <span className="px-3 py-1 bg-gradient-to-r from-blue-100 to-orange-100 dark:from-blue-900/30 dark:to-orange-900/30 text-sm font-medium rounded-full">
            Professional Edition
          </span>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={() => exportReport('csv')}
            className="border-green-600 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20"
          >
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
          <Button
            variant="outline"
            onClick={() => exportReport('json')}
          >
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 mb-6 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 rounded-t-xl">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', label: 'Dashboard', icon: BarChart3 },
            { id: 'campaigns', label: 'Campaigns', icon: Target },
            { id: 'templates', label: 'Templates', icon: FileText },
            { id: 'training', label: 'Training', icon: Brain },
            { id: 'analytics', label: 'Analytics', icon: TrendingUp }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center ${
                activeTab === tab.id
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              <tab.icon className="w-4 h-4 mr-2" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'templates' && renderTemplates()}
        {/* Add other tabs as needed */}
        {activeTab === 'campaigns' && (
          <div className="text-center py-12">
            <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Campaign Management</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Detailed campaign management interface coming soon
            </p>
          </div>
        )}
        {activeTab === 'training' && (
          <div className="text-center py-12">
            <Brain className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Training Modules</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Advanced training management interface coming soon
            </p>
          </div>
        )}
        {activeTab === 'analytics' && (
          <div className="text-center py-12">
            <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Advanced Analytics</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Comprehensive analytics dashboard coming soon
            </p>
          </div>
        )}
      </div>

      {/* New Campaign Modal */}
      {showNewCampaign && <NewCampaignModal />}
    </ToolTemplate>
  );
};

export default PhishingSimulationPlatform;