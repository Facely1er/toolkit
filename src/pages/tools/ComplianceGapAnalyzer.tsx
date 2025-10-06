import React, { useState, useEffect, useCallback } from 'react';
import { 
  Shield, 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  FileText, 
  Target, 
  BarChart3, 
  TrendingUp, 
  Download, 
  RefreshCw, 
  Filter, 
  Search, 
  Award, 
  Calendar, 
  Users, 
  Building,
  Settings,
  Info,
  Play,
  Eye,
  Edit,
  Trash2,
  Plus,
  BookOpen,
  Globe,
  Database,
  Lock,
  Server,
  Network,
  Brain
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import ToolTemplate from './ToolTemplate'; // Import the shared template

const ComplianceGapAnalyzer = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [complianceData, setComplianceData] = useState({});
  const [selectedFramework, setSelectedFramework] = useState('nist_csf');
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [gapAnalysis, setGapAnalysis] = useState([]);
  const [loading, setLoading] = useState(false);
  const [overallScore, setOverallScore] = useState(0);
  const [trends, setTrends] = useState([]);
  const [assessmentHistory, setAssessmentHistory] = useState([]);
  const [activeAssessment, setActiveAssessment] = useState(null);
  const [showNewAssessment, setShowNewAssessment] = useState(false);
  const [error, setError] = useState(null);

  // Enhanced compliance frameworks with real standards and current versions
  const frameworks = {
    'nist_csf': {
      name: 'NIST Cybersecurity Framework',
      version: '2.0',
      releaseDate: '2024-02-26',
      domains: ['Govern', 'Identify', 'Protect', 'Detect', 'Respond', 'Recover'],
      totalControls: 108,
      description: 'Comprehensive cybersecurity risk management framework',
      industry: 'All Industries',
      complexity: 'Advanced',
      maturityLevels: ['Partial', 'Risk Informed', 'Repeatable', 'Adaptive'],
      regulatoryMapping: ['SOX', 'FISMA', 'HIPAA'],
      icon: Shield
    },
    'iso_27001': {
      name: 'ISO/IEC 27001:2022',
      version: '2022',
      releaseDate: '2022-10-25',
      domains: ['Information Security Policies', 'Organization of Information Security', 'Human Resource Security', 'Asset Management', 'Access Control', 'Cryptography', 'Physical Security', 'Operations Security', 'Communications Security', 'System Acquisition', 'Supplier Relationships', 'Information Security Incident Management', 'Business Continuity', 'Compliance'],
      totalControls: 93,
      description: 'International standard for information security management systems',
      industry: 'Global Standard',
      complexity: 'Expert',
      maturityLevels: ['Basic', 'Managed', 'Defined', 'Quantitatively Managed', 'Optimizing'],
      regulatoryMapping: ['GDPR', 'NIS2', 'EU AI Act'],
      icon: Globe
    },
    'soc2': {
      name: 'SOC 2 Type II',
      version: '2017',
      releaseDate: '2017-05-01',
      domains: ['Security', 'Availability', 'Processing Integrity', 'Confidentiality', 'Privacy'],
      totalControls: 64,
      description: 'Trust services criteria for service organizations',
      industry: 'Service Providers',
      complexity: 'Intermediate',
      maturityLevels: ['Informal', 'Planned', 'Well-Defined', 'Quantitatively Controlled', 'Continuously Improving'],
      regulatoryMapping: ['HIPAA', 'PCI DSS', 'GLBA'],
      icon: Building
    },
    'pci_dss': {
      name: 'PCI DSS',
      version: '4.0.1',
      releaseDate: '2024-04-30',
      domains: ['Build and Maintain Secure Network', 'Protect Cardholder Data', 'Maintain Vulnerability Management Program', 'Implement Strong Access Control Measures', 'Regularly Monitor and Test Networks', 'Maintain Information Security Policy'],
      totalControls: 362,
      description: 'Payment card industry data security standard',
      industry: 'Payment Processing',
      complexity: 'Expert',
      maturityLevels: ['Level 1', 'Level 2', 'Level 3', 'Level 4'],
      regulatoryMapping: ['GDPR', 'CCPA', 'SOX'],
      icon: Lock
    },
    'hipaa': {
      name: 'HIPAA Security Rule',
      version: '2013',
      releaseDate: '2013-01-25',
      domains: ['Administrative Safeguards', 'Physical Safeguards', 'Technical Safeguards'],
      totalControls: 18,
      description: 'Healthcare information privacy and security requirements',
      industry: 'Healthcare',
      complexity: 'Intermediate',
      maturityLevels: ['Basic', 'Standard', 'Comprehensive', 'Advanced'],
      regulatoryMapping: ['HITECH', 'FDA 21 CFR Part 11', 'State Privacy Laws'],
      icon: Users
    },
    'gdpr': {
      name: 'GDPR',
      version: '2018',
      releaseDate: '2018-05-25',
      domains: ['Lawfulness of Processing', 'Data Subject Rights', 'Data Protection by Design', 'Data Breach Notification', 'Data Protection Impact Assessment', 'Data Protection Officer'],
      totalControls: 99,
      description: 'European Union general data protection regulation',
      industry: 'Data Processing',
      complexity: 'Advanced',
      maturityLevels: ['Baseline', 'Established', 'Managed', 'Quantitatively Managed', 'Optimizing'],
      regulatoryMapping: ['CCPA', 'LGPD', 'PIPEDA'],
      icon: Database
    },
    'nist_800_53': {
      name: 'NIST SP 800-53',
      version: 'Rev 5',
      releaseDate: '2020-09-23',
      domains: ['Access Control', 'Awareness and Training', 'Audit and Accountability', 'Assessment, Authorization, and Monitoring', 'Configuration Management', 'Contingency Planning', 'Identification and Authentication', 'Incident Response', 'Maintenance', 'Media Protection', 'Physical and Environmental Protection', 'Planning', 'Program Management', 'Personnel Security', 'PII Processing and Transparency', 'Risk Assessment', 'System and Services Acquisition', 'System and Communications Protection', 'System and Information Integrity', 'Supply Chain Risk Management'],
      totalControls: 946,
      description: 'Security controls for federal information systems',
      industry: 'Government/Federal',
      complexity: 'Expert',
      maturityLevels: ['Low', 'Moderate', 'High'],
      regulatoryMapping: ['FISMA', 'FIPS 199', 'FIPS 200'],
      icon: Server
    },
    'cis_controls': {
      name: 'CIS Controls',
      version: 'v8',
      releaseDate: '2021-05-18',
      domains: ['Inventory and Control of Enterprise Assets', 'Inventory and Control of Software Assets', 'Data Protection', 'Secure Configuration of Enterprise Assets and Software', 'Account Management', 'Access Control Management', 'Continuous Vulnerability Management', 'Audit Log Management', 'Email and Web Browser Protections', 'Malware Defenses', 'Data Recovery', 'Network Infrastructure Management', 'Network Monitoring and Defense', 'Security Awareness and Skills Training', 'Service Provider Management', 'Application Software Security', 'Incident Response Management', 'Penetration Testing'],
      totalControls: 153,
      description: 'Prioritized set of actions for cyber defense',
      industry: 'All Industries',
      complexity: 'Intermediate',
      maturityLevels: ['Implementation Group 1', 'Implementation Group 2', 'Implementation Group 3'],
      regulatoryMapping: ['NIST CSF', 'ISO 27001', 'COBIT'],
      icon: Network
    }
  };

  // Control implementation status with enhanced scoring
  const implementationStatus = {
    'fully_implemented': { label: 'Fully Implemented', color: '#22c55e', textColor: 'text-green-700 dark:text-green-300', score: 100, priority: 1 },
    'partially_implemented': { label: 'Partially Implemented', color: '#f59e0b', textColor: 'text-yellow-700 dark:text-yellow-300', score: 60, priority: 2 },
    'planned': { label: 'Planned', color: '#3b82f6', textColor: 'text-blue-700 dark:text-blue-300', score: 30, priority: 3 },
    'not_implemented': { label: 'Not Implemented', color: '#ef4444', textColor: 'text-red-700 dark:text-red-300', score: 0, priority: 4 },
    'not_applicable': { label: 'Not Applicable', color: '#6b7280', textColor: 'text-gray-700 dark:text-gray-300', score: 100, priority: 0 }
  };

  // Enhanced priority levels with business impact
  const priorityLevels = {
    'critical': { label: 'Critical', color: '#dc2626', weight: 4, businessImpact: 'Severe', timeframe: 'Immediate' },
    'high': { label: 'High', color: '#ea580c', weight: 3, businessImpact: 'High', timeframe: '30 days' },
    'medium': { label: 'Medium', color: '#d97706', weight: 2, businessImpact: 'Medium', timeframe: '90 days' },
    'low': { label: 'Low', color: '#16a34a', weight: 1, businessImpact: 'Low', timeframe: '180 days' }
  };

  // Generate realistic compliance data with enhanced metrics
  const generateComplianceData = useCallback(() => {
    const framework = frameworks[selectedFramework];
    const compliance = {};
    let totalScore = 0;
    let totalWeight = 0;
    
    framework.domains.forEach((domain, domainIndex) => {
      const controlCount = Math.floor(framework.totalControls / framework.domains.length);
      const controls = [];
      
      // Simulate realistic compliance patterns by domain
      const domainMaturity = {
        'Govern': 0.75, 'Identify': 0.68, 'Protect': 0.72, 'Detect': 0.65, 'Respond': 0.58, 'Recover': 0.52,
        'Information Security Policies': 0.82, 'Access Control': 0.78, 'Asset Management': 0.71,
        'Security': 0.76, 'Availability': 0.69, 'Processing Integrity': 0.73,
        'Administrative Safeguards': 0.79, 'Physical Safeguards': 0.84, 'Technical Safeguards': 0.67
      };
      
      const maturity = domainMaturity[domain] || 0.7;
      
      for (let i = 1; i <= controlCount; i++) {
        const controlId = `${domain.replace(/\s+/g, '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase()}-${i.toString().padStart(3, '0')}`;
        
        // Realistic status distribution based on maturity
        let status;
        const rand = Math.random();
        if (rand < maturity * 0.6) status = 'fully_implemented';
        else if (rand < maturity * 0.8) status = 'partially_implemented';
        else if (rand < maturity * 0.95) status = 'planned';
        else status = 'not_implemented';
        
        // Apply not applicable for some controls (5-10%)
        if (Math.random() < 0.07) status = 'not_applicable';
        
        const priorities = Object.keys(priorityLevels);
        const priorityWeights = [0.15, 0.25, 0.35, 0.25]; // Critical, High, Medium, Low
        let priority = 'low';
        const priorityRand = Math.random();
        if (priorityRand < 0.15) priority = 'critical';
        else if (priorityRand < 0.40) priority = 'high';
        else if (priorityRand < 0.75) priority = 'medium';
        
        // Adjust priority based on implementation status
        if (status === 'not_implemented') {
          priority = Math.random() < 0.6 ? 'high' : 'critical';
        }
        
        controls.push({
          id: controlId,
          title: generateControlTitle(domain, i),
          description: generateControlDescription(domain, i),
          status: status,
          priority: priority,
          lastAssessed: new Date(Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000),
          nextReview: new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1000),
          owner: generateOwner(),
          evidenceCount: Math.floor(Math.random() * 15) + 1,
          remediationEffort: Math.floor(Math.random() * 45) + 5,
          costEstimate: generateCostEstimate(priority),
          riskLevel: calculateRiskLevel(status, priority),
          complianceScore: implementationStatus[status].score,
          tags: generateTags(domain),
          relatedControls: generateRelatedControls(controlId, framework.name)
        });
      }
      
      // Calculate domain metrics
      const domainScore = calculateDomainScore(controls);
      totalScore += domainScore * framework.domains.length;
      totalWeight += framework.domains.length;
      
      compliance[domain] = {
        controls: controls,
        domainScore: domainScore,
        totalControls: controls.length,
        implementedControls: controls.filter(c => c.status === 'fully_implemented').length,
        gapCount: controls.filter(c => c.status === 'not_implemented').length,
        partialCount: controls.filter(c => c.status === 'partially_implemented').length,
        plannedCount: controls.filter(c => c.status === 'planned').length,
        riskScore: calculateDomainRisk(controls),
        maturityLevel: calculateMaturityLevel(controls, framework),
        lastUpdated: new Date()
      };
    });
    
    const avgScore = totalWeight > 0 ? Math.round(totalScore / totalWeight) : 0;
    setOverallScore(avgScore);
    
    return compliance;
  }, [selectedFramework]);

  // Enhanced control title generation
  const generateControlTitle = (domain, index) => {
    const titleMaps = {
      'Govern': [
        'Governance Strategy', 'Risk Management Policy', 'Organizational Structure', 'Risk Appetite Definition',
        'Board Oversight', 'Executive Responsibility', 'Cybersecurity Strategy', 'Resource Allocation'
      ],
      'Identify': [
        'Asset Management', 'Business Environment', 'Risk Assessment', 'Risk Management Strategy',
        'Supply Chain Risk', 'Vulnerability Identification', 'Asset Inventory', 'Data Classification'
      ],
      'Protect': [
        'Identity Management', 'Awareness Training', 'Data Security', 'Information Protection',
        'Maintenance', 'Protective Technology', 'Access Control', 'Security Architecture'
      ],
      'Security': [
        'Access Controls', 'Security Monitoring', 'Incident Management', 'Vulnerability Management',
        'Security Architecture', 'Data Protection', 'Network Security', 'Endpoint Security'
      ],
      'Administrative Safeguards': [
        'Security Officer', 'Workforce Training', 'Information Access Management', 'Security Awareness',
        'Contingency Plan', 'Incident Procedures', 'Access Control Policies', 'Risk Assessment'
      ]
    };
    
    const titles = titleMaps[domain] || [`${domain} Control`];
    const baseTitle = titles[index % titles.length] || `${domain} Control`;
    return `${baseTitle} ${Math.floor(index / titles.length) + 1}`.trim();
  };

  const generateControlDescription = (domain, index) => {
    const descriptions = {
      'governance': 'Establish and maintain governance processes to ensure cybersecurity risk management aligns with organizational objectives.',
      'technical': 'Implement technical controls to protect systems and data from cybersecurity threats.',
      'operational': 'Define operational procedures and processes to maintain security posture.',
      'physical': 'Implement physical security measures to protect facilities and equipment.'
    };
    
    const type = Math.random() < 0.3 ? 'governance' : Math.random() < 0.6 ? 'technical' : Math.random() < 0.8 ? 'operational' : 'physical';
    return descriptions[type];
  };

  const generateOwner = () => {
    const owners = [
      'CISO Office', 'IT Security Team', 'Network Operations', 'Compliance Team', 
      'Risk Management', 'Legal Department', 'IT Operations', 'Human Resources',
      'Physical Security', 'Data Protection Office', 'Internal Audit', 'Executive Team'
    ];
    return owners[Math.floor(Math.random() * owners.length)];
  };

  const generateCostEstimate = (priority) => {
    const baseCosts = {
      'critical': [50000, 250000],
      'high': [25000, 100000],
      'medium': [10000, 50000],
      'low': [2500, 25000]
    };
    
    const range = baseCosts[priority] || [5000, 15000];
    return Math.floor(Math.random() * (range[1] - range[0]) + range[0]);
  };

  const generateTags = (domain) => {
    const tagPool = {
      'governance': ['Policy', 'Procedure', 'Documentation', 'Training'],
      'technical': ['Configuration', 'Monitoring', 'Detection', 'Response'],
      'operational': ['Process', 'Maintenance', 'Testing', 'Review']
    };
    
    const domainTags = domain.toLowerCase().includes('govern') ? tagPool.governance :
                     domain.toLowerCase().includes('protect') || domain.toLowerCase().includes('detect') ? tagPool.technical :
                     tagPool.operational;
    
    return domainTags.slice(0, Math.floor(Math.random() * 3) + 1);
  };

  const generateRelatedControls = (controlId, frameworkName) => {
    // Simulate control relationships
    const count = Math.floor(Math.random() * 4);
    return Array.from({ length: count }, (_, i) => `${frameworkName.substring(0, 4).toUpperCase()}-REL-${i + 1}`);
  };

  const calculateDomainScore = (controls) => {
    if (controls.length === 0) return 0;
    
    // Weighted scoring based on priority
    let totalScore = 0;
    let totalWeight = 0;
    
    controls.forEach(control => {
      if (control.status !== 'not_applicable') {
        const weight = priorityLevels[control.priority]?.weight || 1;
        totalScore += implementationStatus[control.status].score * weight;
        totalWeight += weight;
      }
    });
    
    return totalWeight > 0 ? Math.round(totalScore / totalWeight) : 0;
  };

  const calculateDomainRisk = (controls) => {
    const criticalGaps = controls.filter(c => c.status === 'not_implemented' && c.priority === 'critical').length;
    const highGaps = controls.filter(c => c.status === 'not_implemented' && c.priority === 'high').length;
    
    if (criticalGaps > 0) return 'Critical';
    if (highGaps > 2) return 'High';
    if (controls.filter(c => c.status === 'not_implemented').length > 5) return 'Medium';
    return 'Low';
  };

  const calculateMaturityLevel = (controls, framework) => {
    const implementationRate = controls.filter(c => c.status === 'fully_implemented').length / controls.length;
    const levels = framework.maturityLevels;
    
    if (implementationRate >= 0.9) return levels[levels.length - 1];
    if (implementationRate >= 0.7) return levels[Math.max(0, levels.length - 2)];
    if (implementationRate >= 0.5) return levels[Math.max(0, levels.length - 3)];
    return levels[0];
  };

  const calculateRiskLevel = (status, priority) => {
    if (status === 'not_implemented') {
      if (priority === 'critical') return 'Critical';
      if (priority === 'high') return 'High';
      return 'Medium';
    }
    if (status === 'partially_implemented' && priority === 'critical') return 'High';
    return 'Low';
  };

  // Process enhanced gap analysis
  const processGapAnalysis = (complianceData) => {
    const gaps = [];
    
    Object.entries(complianceData).forEach(([domain, data]) => {
      data.controls.forEach(control => {
        if (control.status !== 'fully_implemented' && control.status !== 'not_applicable') {
          gaps.push({
            ...control,
            domain: domain,
            framework: selectedFramework,
            frameworkName: frameworks[selectedFramework].name,
            gapType: control.status === 'not_implemented' ? 'missing' : 'incomplete',
            businessImpact: priorityLevels[control.priority]?.businessImpact || 'Unknown',
            timeframe: priorityLevels[control.priority]?.timeframe || 'TBD',
            complianceRisk: calculateComplianceRisk(control.priority, selectedFramework),
            estimatedCost: control.costEstimate,
            urgencyScore: calculateUrgencyScore(control)
          });
        }
      });
    });
    
    // Enhanced sorting by urgency score
    gaps.sort((a, b) => b.urgencyScore - a.urgencyScore);
    
    return gaps;
  };

  const calculateComplianceRisk = (priority, framework) => {
    const riskMap = {
      'critical': 'Major Non-compliance - Audit Finding Likely',
      'high': 'Significant Deficiency - Regulatory Concern',
      'medium': 'Control Weakness - Requires Attention',
      'low': 'Minor Gap - Monitoring Required'
    };
    
    return riskMap[priority] || 'Assessment Required';
  };

  const calculateUrgencyScore = (control) => {
    const priorityScores = { critical: 10, high: 7, medium: 4, low: 2 };
    const statusScores = { not_implemented: 10, partially_implemented: 6, planned: 3 };
    
    return (priorityScores[control.priority] || 0) + (statusScores[control.status] || 0);
  };

  // Generate trend data with realistic patterns
  const generateTrendData = () => {
    const months = 12;
    const trends = [];
    let baseScore = Math.max(30, overallScore - 25);
    
    for (let i = months - 1; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      
      // Simulate improvement over time with occasional setbacks
      const variation = Math.random() * 8 - 4; // -4 to +4
      const improvement = Math.max(0, 2 - i * 0.3); // Gradual improvement
      baseScore = Math.min(100, Math.max(0, baseScore + improvement + variation));
      
      trends.push({
        month: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        score: Math.round(baseScore),
        gaps: Math.max(5, Math.floor((100 - baseScore) / 3) + Math.floor(Math.random() * 10)),
        implemented: Math.floor(baseScore / 5) + Math.floor(Math.random() * 8),
        assessments: Math.floor(Math.random() * 5) + 1
      });
    }
    
    return trends;
  };

  // Load compliance data with enhanced error handling
  const loadComplianceData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const compliance = generateComplianceData();
      setComplianceData(compliance);
      
      const gaps = processGapAnalysis(compliance);
      setGapAnalysis(gaps);
      
      const trendData = generateTrendData();
      setTrends(trendData);
      
      // Simulate assessment history
      setAssessmentHistory([
        {
          id: 1,
          framework: selectedFramework,
          date: new Date().toISOString(),
          score: overallScore,
          gaps: gaps.length,
          status: 'completed'
        }
      ]);
      
    } catch (err) {
      setError('Failed to load compliance data. Please check your connection and try again.');
      console.error('Error loading compliance data:', err);
    } finally {
      setLoading(false);
    }
  }, [generateComplianceData, overallScore]);

  // Initialize data on component mount and framework change
  useEffect(() => {
    loadComplianceData();
  }, [loadComplianceData, selectedFramework]);

  // Enhanced export functionality
  const exportReport = (format = 'json') => {
    const reportData = {
      metadata: {
        timestamp: new Date().toISOString(),
        framework: frameworks[selectedFramework],
        assessmentId: `COMP-${Date.now()}`,
        version: '2.0',
        generatedBy: 'CyberCaution Compliance Gap Analyzer'
      },
      executiveSummary: {
        overallScore: overallScore,
        totalControls: frameworks[selectedFramework].totalControls,
        implementedControls: Object.values(complianceData).reduce((sum, domain) => sum + domain.implementedControls, 0),
        totalGaps: gapAnalysis.length,
        criticalGaps: gapAnalysis.filter(gap => gap.priority === 'critical').length,
        estimatedCost: gapAnalysis.reduce((sum, gap) => sum + gap.estimatedCost, 0),
        riskLevel: overallScore >= 80 ? 'Low' : overallScore >= 60 ? 'Medium' : overallScore >= 40 ? 'High' : 'Critical'
      },
      detailedResults: {
        complianceData: complianceData,
        gapAnalysis: gapAnalysis,
        trends: trends,
        assessmentHistory: assessmentHistory
      },
      recommendations: gapAnalysis.slice(0, 10).map(gap => ({
        priority: gap.priority,
        control: gap.title,
        remediation: `Implement ${gap.title} according to ${frameworks[selectedFramework].name} requirements`,
        timeframe: gap.timeframe,
        cost: gap.estimatedCost
      }))
    };
    
    let content, mimeType, filename;
    
    if (format === 'json') {
      content = JSON.stringify(reportData, null, 2);
      mimeType = 'application/json';
      filename = `compliance-gap-analysis-${selectedFramework}-${new Date().toISOString().split('T')[0]}.json`;
    } else if (format === 'csv') {
      content = generateCSVReport(reportData);
      mimeType = 'text/csv';
      filename = `compliance-gaps-${selectedFramework}-${new Date().toISOString().split('T')[0]}.csv`;
    }
    
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateCSVReport = (data) => {
    const headers = [
      'Control ID', 'Title', 'Domain', 'Status', 'Priority', 'Risk Level', 
      'Owner', 'Cost Estimate', 'Timeframe', 'Business Impact'
    ];
    
    const rows = data.detailedResults.gapAnalysis.map(gap => [
      gap.id,
      gap.title,
      gap.domain,
      gap.status,
      gap.priority,
      gap.riskLevel,
      gap.owner,
      gap.estimatedCost,
      gap.timeframe,
      gap.businessImpact
    ]);
    
    return [headers, ...rows].map(row => row.join(',')).join('\n');
  };

  // Filter gaps by domain and other criteria
  const filteredGaps = gapAnalysis.filter(gap => {
    if (selectedDomain !== 'all' && gap.domain !== selectedDomain) return false;
    return true;
  });

  // Enhanced overview rendering
  const renderOverview = () => {
    // Extract the icon component before using it in JSX
    const FrameworkIcon = frameworks[selectedFramework].icon;
    
    return (
      <div className="space-y-8">
        {/* Framework Info Card */}
        <Card className="border-l-4 border-l-blue-600">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-r from-blue-600 to-orange-600 p-3 rounded-lg">
                  <FrameworkIcon className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {frameworks[selectedFramework].name}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    {frameworks[selectedFramework].description}
                  </p>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                    <span>Version {frameworks[selectedFramework].version}</span>
                    <span>•</span>
                    <span>Released {frameworks[selectedFramework].releaseDate}</span>
                    <span>•</span>
                    <span>{frameworks[selectedFramework].complexity} Level</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">{overallScore}%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Overall Compliance</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Industry Average: 68%
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-green-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Implemented</p>
                  <p className="text-3xl font-bold text-green-600">
                    {Object.values(complianceData).reduce((sum, domain) => sum + domain.implementedControls, 0)}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    of {frameworks[selectedFramework].totalControls} controls
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-red-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Critical Gaps</p>
                  <p className="text-3xl font-bold text-red-600">
                    {gapAnalysis.filter(gap => gap.priority === 'critical').length}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Require immediate attention
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-yellow-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Gaps</p>
                  <p className="text-3xl font-bold text-yellow-600">{gapAnalysis.length}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Remediation required
                  </p>
                </div>
                <XCircle className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Est. Cost</p>
                  <p className="text-3xl font-bold text-purple-600">
                    ${(gapAnalysis.reduce((sum, gap) => sum + gap.estimatedCost, 0) / 1000000).toFixed(1)}M
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Total remediation cost
                  </p>
                </div>
                <Target className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Compliance Maturity Radar Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
                Domain Compliance Scores
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={Object.entries(complianceData).map(([domain, data]) => ({
                  domain: domain.length > 15 ? domain.substring(0, 15) + '...' : domain,
                  score: data.domainScore,
                  gaps: data.gapCount,
                  implemented: data.implementedControls
                }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="domain" 
                    stroke="#9ca3af" 
                    angle={-45}
                    textAnchor="end"
                    height={100}
                    fontSize={12}
                  />
                  <YAxis stroke="#9ca3af" domain={[0, 100]} />
                  <Tooltip 
                    formatter={(value, name) => [
                      name === 'score' ? `${value}%` : value,
                      name === 'score' ? 'Compliance Score' : name === 'gaps' ? 'Gap Count' : 'Implemented'
                    ]}
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="score" fill="#3b82f6" name="Compliance Score %" />
                  <Bar dataKey="gaps" fill="#ef4444" name="Gap Count" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="h-5 w-5 mr-2 text-orange-600" />
                Implementation Status Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={Object.entries(implementationStatus).map(([status, config]) => {
                      const count = Object.values(complianceData).reduce((total, domain) => {
                        return total + domain.controls.filter(control => control.status === status).length;
                      }, 0);
                      
                      return {
                        name: config.label,
                        value: count,
                        color: config.color
                      };
                    }).filter(item => item.value > 0)}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                  >
                    {Object.entries(implementationStatus).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry[1].color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Compliance Trends */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
              Compliance Trends (12 Months)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={trends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1f2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="score" stroke="#22c55e" strokeWidth={3} name="Compliance Score %" />
                <Line type="monotone" dataKey="gaps" stroke="#ef4444" strokeWidth={2} name="Open Gaps" />
                <Line type="monotone" dataKey="implemented" stroke="#3b82f6" strokeWidth={2} name="Controls Implemented" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <ToolTemplate
      title="Compliance Gap Analyzer"
      description="Multi-framework compliance assessment with gap identification and remediation planning"
      icon={<Award className="h-8 w-8 text-white" />}
      toolId="compliance-gap-analyzer-pro"
      showConnectionStatus={true}
      isLoading={loading}
      error={error}
    >
      {/* Header Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <select
            value={selectedFramework}
            onChange={(e) => setSelectedFramework(e.target.value)}
            className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
          >
            {Object.entries(frameworks).map(([key, framework]) => (
              <option key={key} value={key}>
                {framework.name} v{framework.version}
              </option>
            ))}
          </select>
          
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
          <Button
            variant="outline"
            onClick={loadComplianceData}
            disabled={loading}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 mb-6 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 rounded-t-xl">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'gaps', label: 'Gap Analysis', icon: AlertTriangle },
            { id: 'domains', label: 'Domain Details', icon: Building },
            { id: 'trends', label: 'Trends', icon: TrendingUp },
            { id: 'recommendations', label: 'Recommendations', icon: Target }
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
        
        {activeTab === 'gaps' && (
          <div className="space-y-6">
            {/* Gap Analysis Header */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2 text-red-600" />
                    Compliance Gaps ({filteredGaps.length})
                  </CardTitle>
                  
                  <div className="flex items-center space-x-4">
                    <select
                      value={selectedDomain}
                      onChange={(e) => setSelectedDomain(e.target.value)}
                      className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Domains</option>
                      {frameworks[selectedFramework].domains.map(domain => (
                        <option key={domain} value={domain}>{domain}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Gap Items */}
            <div className="space-y-4">
              {filteredGaps.slice(0, 20).map((gap) => (
                <Card key={gap.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <span className="font-mono text-blue-600 dark:text-blue-400 text-sm font-semibold">
                          {gap.id}
                        </span>
                        <span 
                          className={`px-3 py-1 rounded-full text-xs font-medium text-white ${
                            priorityLevels[gap.priority]?.color === '#dc2626' ? 'bg-red-600' :
                            priorityLevels[gap.priority]?.color === '#ea580c' ? 'bg-orange-600' :
                            priorityLevels[gap.priority]?.color === '#d97706' ? 'bg-yellow-600' : 'bg-green-600'
                          }`}
                        >
                          {priorityLevels[gap.priority]?.label}
                        </span>
                        <span 
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            implementationStatus[gap.status]?.textColor
                          } bg-gray-100 dark:bg-gray-700`}
                        >
                          {implementationStatus[gap.status]?.label}
                        </span>
                        <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded text-xs font-medium">
                          {gap.domain}
                        </span>
                      </div>
                      
                      <div className="text-right text-sm">
                        <div className="font-semibold text-gray-900 dark:text-white">
                          ${(gap.estimatedCost / 1000).toFixed(0)}K
                        </div>
                        <div className="text-gray-500 dark:text-gray-400">{gap.timeframe}</div>
                      </div>
                    </div>
                    
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{gap.title}</h4>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">{gap.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Business Impact:</span>
                        <div className="text-gray-900 dark:text-white font-medium">{gap.businessImpact}</div>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Compliance Risk:</span>
                        <div className="text-gray-900 dark:text-white font-medium">{gap.complianceRisk}</div>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Owner:</span>
                        <div className="text-gray-900 dark:text-white font-medium">{gap.owner}</div>
                      </div>
                    </div>
                    
                    {gap.tags && gap.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {gap.tags.map((tag, idx) => (
                          <span key={idx} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
              
              {filteredGaps.length > 20 && (
                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="text-gray-600 dark:text-gray-400">
                      Showing top 20 of {filteredGaps.length} gaps. Export full report for complete analysis.
                    </p>
                    <Button 
                      className="mt-3 bg-gradient-to-r from-blue-600 to-orange-600 hover:from-blue-700 hover:to-orange-700 text-white"
                      onClick={() => exportReport('json')}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export All Gaps
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}

        {/* Other tabs */}
        {activeTab === 'domains' && (
          <div className="text-center py-12">
            <Building className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Domain Details</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Detailed domain analysis interface coming soon
            </p>
          </div>
        )}

        {activeTab === 'trends' && (
          <div className="text-center py-12">
            <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Advanced Trends</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Historical trend analysis interface coming soon
            </p>
          </div>
        )}

        {activeTab === 'recommendations' && (
          <div className="text-center py-12">
            <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Remediation Recommendations</h3>
            <p className="text-gray-600 dark:text-gray-400">
              AI-powered remediation planning interface coming soon
            </p>
          </div>
        )}
      </div>
    </ToolTemplate>
  );
};

export default ComplianceGapAnalyzer;