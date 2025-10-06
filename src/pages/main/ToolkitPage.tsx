import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, Search, Filter, ChevronRight, Star, Clock, Users, 
  Zap, Target, Activity, AlertTriangle, Lock, Eye, BarChart3,
  FileText, CheckCircle, Briefcase, Settings, Download, Play,
  TrendingUp, Globe, Server, Database, Code, Smartphone, Wrench,
  ExternalLink, Link2, GitBranch, RefreshCw, Bug, GraduationCap
} from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import AnimatedSection from '../../utils/AnimatedSection';
import { trackToolUsage } from '../../utils/analytics';

interface Tool {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime: string;
  isPopular?: boolean;
  isNew?: boolean;
  isPremium?: boolean;
  tags: string[];
  path: string;
  comingSoon?: boolean;
}

interface ToolCategory {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  bgColor: string;
}

const ToolkitPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredTools, setFilteredTools] = useState<Tool[]>([]);

  const categories: ToolCategory[] = [
    {
      id: 'all',
      name: 'All Tools',
      description: 'Complete security toolkit',
      icon: Shield,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'assessment',
      name: 'Risk Assessment',
      description: 'Security evaluation and analysis',
      icon: Target,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      id: 'monitoring',
      name: 'Monitoring & Intelligence',
      description: 'Threat detection and monitoring',
      icon: Activity,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      id: 'response',
      name: 'Incident Response',
      description: 'Emergency response planning',
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      id: 'compliance',
      name: 'Compliance & Governance',
      description: 'Regulatory compliance tools',
      icon: FileText,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 'training',
      name: 'Training & Education',
      description: 'Security awareness and training',
      icon: Users,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
    }
  ];

  const tools: Tool[] = [
    // Assessment Tools
    {
      id: 'industry-threat-profiler',
      name: 'Industry Threat Profiler',
      description: 'Sector-specific threat intelligence and attack pattern analysis',
      icon: Eye,
      category: 'monitoring',
      difficulty: 'Intermediate',
      estimatedTime: '15-20 min',
      isPopular: true,
      tags: ['Threat Intelligence', 'Industry Analysis', 'MITRE ATT&CK'],
      path: '/tools/industry-threat-profiler'
    },
    {
      id: 'asset-manager',
      name: 'Information Asset Manager',
      description: 'Human-centric information asset management and behavioral risk assessment',
      icon: Database,
      category: 'assessment',
      difficulty: 'Intermediate',
      estimatedTime: '20-30 min',
      tags: ['Asset Management', 'Risk Assessment', 'Behavioral Analysis'],
      path: '/tools/asset-manager'
    },
    {
      id: 'security-scorecard',
      name: 'Security Scorecard',
      description: 'Real-time vendor security monitoring and assessment',
      icon: BarChart3,
      category: 'assessment',
      difficulty: 'Intermediate',
      estimatedTime: '15-20 min',
      tags: ['Vendor Assessment', 'Security Monitoring', 'Scorecard'],
      path: '/tools/security-scorecard'
    },
    {
      id: 'business-impact-calculator',
      name: 'Business Impact Calculator',
      description: 'Calculate financial impact of security incidents and downtime',
      icon: BarChart3,
      category: 'assessment',
      difficulty: 'Beginner',
      estimatedTime: '10-15 min',
      tags: ['Business Impact', 'Financial Analysis', 'ROI'],
      path: '/tools/business-impact-calculator'
    },
    {
      id: 'grc-dashboard',
      name: 'GRC Dashboard',
      description: 'Governance, Risk, and Compliance management platform',
      icon: Shield,
      category: 'compliance',
      difficulty: 'Intermediate',
      estimatedTime: '15-20 min',
      isPopular: true,
      tags: ['GRC', 'Governance', 'Risk Management', 'Compliance'],
      path: '/tools/grc-dashboard'
    },
    {
      id: 'security-metrics-dashboard',
      name: 'Security Metrics Dashboard',
      description: 'Executive-level security KPIs and performance metrics for leadership',
      icon: BarChart3,
      category: 'assessment',
      difficulty: 'Beginner',
      estimatedTime: '10-15 min',
      tags: ['Metrics', 'KPIs', 'Executive Dashboard', 'ROI'],
      path: '/tools/security-metrics-dashboard'
    },
    {
      id: 'risk-assessment-platform',
      name: 'Risk Assessment Platform',
      description: 'Comprehensive organizational risk assessment and management',
      icon: Target,
      category: 'assessment',
      difficulty: 'Advanced',
      estimatedTime: '30-45 min',
      tags: ['Risk Assessment', 'Risk Management', 'Business Impact'],
      path: '/tools/risk-assessment-platform'
    },
    {
      id: 'vulnerability-management',
      name: 'Vulnerability Management',
      description: 'Comprehensive vulnerability tracking and remediation management',
      icon: AlertTriangle,
      category: 'assessment',
      difficulty: 'Intermediate',
      estimatedTime: '25-35 min',
      tags: ['Vulnerabilities', 'CVE', 'Patch Management', 'Remediation'],
      path: '/tools/vulnerability-management'
    },

    // Monitoring & Intelligence Tools
    {
      id: 'cybercaution-threat-weather',
      name: 'CyberCaution Threat Weather',
      description: 'Real-time global threat landscape dashboard',
      icon: TrendingUp,
      category: 'monitoring',
      difficulty: 'Beginner',
      estimatedTime: '5-10 min',
      isNew: true,
      tags: ['Threat Intelligence', 'Real-time', 'Dashboard'],
      path: '/tools/cybercaution-threat-weather'
    },
    {
      id: 'cybercaution-risk-radar',
      name: 'CyberCaution Risk Radar',
      description: 'Real-time cybersecurity risk intelligence radar dashboard',
      icon: Target,
      category: 'monitoring',
      difficulty: 'Intermediate',
      estimatedTime: '10-15 min',
      isNew: true,
      tags: ['Risk Intelligence', 'Real-time', 'Radar'],
      path: '/tools/cybercaution-risk-radar'
    },
    {
      id: 'dark-web-monitoring',
      name: 'Dark Web Monitoring',
      description: 'Monitor dark web for organization data breaches and credential leaks',
      icon: Globe,
      category: 'monitoring',
      difficulty: 'Advanced',
      estimatedTime: '10-15 min',
      isNew: true,
      comingSoon: true,
      tags: ['Dark Web', 'Data Breach', 'Monitoring'],
      path: '/tools/dark-web-monitoring'
    },
    {
      id: 'sbom-analyzer-pro',
      name: 'SBOM Analyzer Pro',
      description: 'Professional SBOM security analysis with vulnerability intelligence',
      icon: Shield,
      category: 'assessment',
      difficulty: 'Advanced',
      estimatedTime: '20-30 min',
      isNew: true,
      tags: ['SBOM', 'Vulnerability Analysis', 'Supply Chain'],
      path: '/tools/sbom-analyzer-pro'
    },

    // Response & Orchestration Tools
    {
      id: 'incident-response-playbooks',
      name: 'Incident Response Playbooks',
      description: 'Customizable incident response procedures and automated workflows',
      icon: AlertTriangle,
      category: 'response',
      difficulty: 'Advanced',
      estimatedTime: '30-45 min',
      tags: ['Incident Response', 'Playbooks', 'Automation'],
      path: '/tools/incident-response-playbooks'
    },
    {
      id: 'integration-hub',
      name: 'Integration Hub',
      description: 'Centralized management for all security tool integrations',
      icon: Link2,
      category: 'response',
      difficulty: 'Advanced',
      estimatedTime: '30-45 min',
      tags: ['Integration', 'API', 'Connectors', 'Automation'],
      path: '/tools/integration-hub'
    },
    {
      id: 'security-workflow-designer',
      name: 'Security Workflow Designer',
      description: 'Visual workflow builder for security automation and orchestration',
      icon: GitBranch,
      category: 'response',
      difficulty: 'Advanced',
      estimatedTime: '40-60 min',
      tags: ['Workflows', 'Automation', 'SOAR', 'Visual Designer'],
      path: '/tools/security-workflow-designer'
    },
    {
      id: 'workflow-orchestrator',
      name: 'Workflow Orchestrator',
      description: 'Automate security operations and incident response with intelligent workflows',
      icon: Zap,
      category: 'response',
      difficulty: 'Advanced',
      estimatedTime: '35-50 min',
      tags: ['Orchestration', 'Automation', 'SOC', 'Operations'],
      path: '/tools/workflow-orchestrator'
    },
    {
      id: 'api-connector',
      name: 'API Connector Studio',
      description: 'Build custom integrations with your security tools using visual API builder',
      icon: Code,
      category: 'response',
      difficulty: 'Advanced',
      estimatedTime: '30-45 min',
      tags: ['API Integration', 'Connectors', 'Visual Builder'],
      path: '/tools/api-connector'
    },
    {
      id: 'data-normalization-engine',
      name: 'Data Normalization Engine',
      description: 'Standardize data from various security tools into unified format',
      icon: Database,
      category: 'response',
      difficulty: 'Advanced',
      estimatedTime: '25-35 min',
      tags: ['Data Normalization', 'Integration', 'Standardization'],
      path: '/tools/data-normalization-engine'
    },

    // Compliance & Governance Tools
    {
      id: 'big5-policy-generator',
      name: 'Big 5 Policy Generator',
      description: 'Generate comprehensive security policies for core domains',
      icon: FileText,
      category: 'compliance',
      difficulty: 'Beginner',
      estimatedTime: '15-25 min',
      isPopular: true,
      tags: ['Policies', 'Documentation', 'Templates'],
      path: '/tools/big5-policy-generator'
    },
    {
      id: 'compliance-gap-analyzer',
      name: 'Compliance Gap Analyzer',
      description: 'Identify compliance gaps across multiple regulatory frameworks',
      icon: CheckCircle,
      category: 'compliance',
      difficulty: 'Intermediate',
      estimatedTime: '20-25 min',
      isPopular: true,
      tags: ['Compliance', 'Gap Analysis', 'Frameworks'],
      path: '/tools/compliance-gap-analyzer'
    },

    // Training & Education Tools
    {
      id: 'security-awareness-management',
      name: 'Security Awareness Management',
      description: 'Comprehensive security training and awareness program management',
      icon: Users,
      category: 'training',
      difficulty: 'Intermediate',
      estimatedTime: '20-30 min',
      tags: ['Training', 'Awareness', 'Education', 'Compliance'],
      path: '/tools/security-awareness-management'
    },
    {
      id: 'phishing-simulation-platform',
      name: 'Phishing Simulation Platform',
      description: 'Design and deploy phishing awareness campaigns',
      icon: Users,
      category: 'training',
      difficulty: 'Intermediate',
      estimatedTime: '20-30 min',
      isNew: true,
      tags: ['Phishing', 'Training', 'Awareness'],
      path: '/tools/phishing-simulation-platform'
    },
    {
      id: 'tabletop-exercise-generator',
      name: 'Tabletop Exercise Generator',
      description: 'Create realistic cybersecurity incident simulation exercises',
      icon: Play,
      category: 'training',
      difficulty: 'Advanced',
      estimatedTime: '45-60 min',
      tags: ['Tabletop', 'Simulation', 'Training'],
      path: '/tools/tabletop-exercise-generator'
    },
    {
      id: 'training-orchestrator',
      name: 'Training Orchestrator',
      description: 'Comprehensive security training program management',
      icon: Settings,
      category: 'training',
      difficulty: 'Intermediate',
      estimatedTime: '20-30 min',
      tags: ['Training', 'Management', 'Programs'],
      path: '/tools/training-orchestrator'
    },
    {
      id: 'user-onboarding-guide',
      name: 'User Onboarding Guide',
      description: 'Comprehensive onboarding program to help you maximize CyberCaution value',
      icon: Users,
      category: 'training',
      difficulty: 'Beginner',
      estimatedTime: '30 min',
      tags: ['Onboarding', 'Training', 'User Guide'],
      path: '/tools/user-onboarding-guide'
    },

    // Business Continuity Tools
    {
      id: 'business-continuity-management',
      name: 'Business Continuity Management',
      description: 'Comprehensive business continuity and disaster recovery planning',
      icon: RefreshCw,
      category: 'assessment',
      difficulty: 'Advanced',
      estimatedTime: '45-60 min',
      tags: ['Business Continuity', 'Disaster Recovery', 'RTO/RPO'],
      path: '/tools/business-continuity-management'
    },

    // Coming Soon Tools
    {
      id: 'ransomware-assessment',
      name: 'Ransomware Readiness Assessment',
      description: 'Comprehensive evaluation of ransomware preparedness and response capabilities',
      icon: Shield,
      category: 'assessment',
      difficulty: 'Intermediate',
      estimatedTime: '25-30 min',
      isPopular: true,
      comingSoon: true,
      tags: ['Ransomware', 'Risk Assessment', 'NIST Framework'],
      path: '/tools/ransomware-assessment'
    },
    {
      id: 'vendor-assessment',
      name: 'Vendor Risk Assessment',
      description: 'Comprehensive third-party vendor security evaluation',
      icon: Briefcase,
      category: 'assessment',
      difficulty: 'Intermediate',
      estimatedTime: '15-20 min',
      comingSoon: true,
      tags: ['Vendor Risk', 'Third Party', 'Supply Chain'],
      path: '/tools/vendor-assessment'
    },
    {
      id: 'recovery-time-optimizer',
      name: 'Recovery Time Optimizer',
      description: 'Optimize recovery time objectives and recovery point objectives',
      icon: Clock,
      category: 'assessment',
      difficulty: 'Advanced',
      estimatedTime: '30-40 min',
      comingSoon: true,
      tags: ['RTO', 'RPO', 'Business Continuity'],
      path: '/tools/recovery-time-optimizer'
    },
    {
      id: 'backup-validation',
      name: 'Backup Validation Suite',
      description: 'Validate backup integrity and recovery procedures',
      icon: Database,
      category: 'assessment',
      difficulty: 'Intermediate',
      estimatedTime: '25-35 min',
      comingSoon: true,
      tags: ['Backup', 'Validation', 'Recovery'],
      path: '/tools/backup-validation'
    },

    // Premium External Tools
    {
      id: 'threat-intelligence-platform',
      name: 'Threat Intelligence Platform',
      description: 'Advanced threat intelligence aggregation, analysis, and actionable insights',
      icon: Eye,
      category: 'monitoring',
      difficulty: 'Advanced',
      estimatedTime: '20-30 min',
      isPopular: true,
      isPremium: true,
      tags: ['Threat Intelligence', 'IOCs', 'Threat Hunting'],
      path: 'https://cybercaution.com/tools/threat-intelligence'
    },
    {
      id: 'nist-csf-assessment',
      name: 'NIST CSF Assessment',
      description: 'Comprehensive NIST Cybersecurity Framework evaluation and maturity assessment',
      icon: Shield,
      category: 'assessment',
      difficulty: 'Advanced',
      estimatedTime: '45-60 min',
      isPopular: true,
      isPremium: true,
      tags: ['NIST CSF', 'Framework Assessment', 'Maturity Model'],
      path: 'https://cybercaution.com/tools/nist-csf-assessment'
    }
  ];

  useEffect(() => {
    const filtered = tools.filter(tool => {
      const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           tool.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
    
    setFilteredTools(filtered);
  }, [searchTerm, selectedCategory]);

  useEffect(() => {
    trackToolUsage('toolkit', 'page_view', {
      timestamp: new Date().toISOString()
    });
  }, []);

  const getDifficultyColor = (difficulty: string): string => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleToolClick = (toolId: string, toolName: string) => {
    const tool = tools.find(t => t.id === toolId);
    
    // Handle coming soon tools
    if (tool?.comingSoon) {
      trackToolUsage(toolId, 'coming_soon_viewed', {
        tool_name: toolName,
        timestamp: new Date().toISOString()
      });
      return; // Let the Link component handle navigation
    }
    
    // Check if it's a premium external tool
    if (tool?.isPremium && tool.path.startsWith('http')) {
      // Open external premium tool in new tab
      window.open(tool.path, '_blank', 'noopener,noreferrer');
      trackToolUsage(toolId, 'external_access', {
        tool_name: toolName,
        is_premium: true,
        timestamp: new Date().toISOString()
      });
      return;
    }
    
    // Regular internal tool tracking
    trackToolUsage(toolId, 'accessed', {
      tool_name: toolName,
      timestamp: new Date().toISOString()
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        title="Security Toolkit"
        description="Professional cybersecurity tools for assessment, monitoring, compliance, and incident response"
        badge={{
          text: "Professional Security Toolkit",
          icon: Wrench
        }}
        gradient="from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30"
      />

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <AnimatedSection>
          {/* Search and Filters */}
          <div className="bg-card rounded-lg shadow border border-border p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search tools..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          {/* Categories */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {categories.map(category => {
              const IconComponent = category.icon;
              const toolCount = category.id === 'all' 
                ? tools.length 
                : tools.filter(tool => tool.category === category.id).length;
              
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`p-4 rounded-lg border-2 transition-all text-center ${
                    selectedCategory === category.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-border/80 bg-card'
                  }`}
                >
                  <IconComponent className={`w-6 h-6 mx-auto mb-2 ${category.color}`} />
                  <div className="text-sm font-medium text-foreground">{category.name}</div>
                  <div className="text-xs text-muted-foreground mt-1">{toolCount} tools</div>
                </button>
              );
            })}
          </div>
        </AnimatedSection>

        <AnimatedSection>
          {/* Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map(tool => {
              const IconComponent = tool.icon;
              return (
                <Link
                  key={tool.id}
                  to={tool.path}
                  onClick={() => handleToolClick(tool.id, tool.name)}
                  className="group bg-card rounded-lg shadow border border-border hover:shadow-lg transition-all duration-200 overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-lg ${categories.find(c => c.id === tool.category)?.bgColor || 'bg-gray-50'}`}>
                        <IconComponent className={`w-6 h-6 ${categories.find(c => c.id === tool.category)?.color || 'text-gray-600'}`} />
                      </div>
                      <div className="flex items-center space-x-1">
                        {tool.isNew && (
                          <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                            New
                          </span>
                        )}
                        {tool.comingSoon && (
                          <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
                            Coming Soon
                          </span>
                        )}
                        {tool.isPopular && (
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        )}
                        {tool.isPremium && (
                          <Lock className="w-4 h-4 text-orange-500" />
                        )}
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {tool.name}
                    </h3>
                    
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {tool.description}
                    </p>

                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(tool.difficulty)}`}>
                        {tool.difficulty}
                      </span>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="w-3 h-3 mr-1" />
                        {tool.estimatedTime}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {tool.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded">
                          {tag}
                        </span>
                      ))}
                      {tool.tags.length > 3 && (
                        <span className="px-2 py-1 text-xs text-muted-foreground">
                          +{tool.tags.length - 3} more
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-medium group-hover:text-primary/80 ${
                        tool.isPremium ? 'text-orange-600' : 
                        tool.comingSoon ? 'text-yellow-600' : 'text-primary'
                      }`}>
                        {tool.isPremium ? 'Access Premium Tool' : 
                         tool.comingSoon ? 'Coming Soon' : 'Launch Tool'}
                      </span>
                      <div className="flex items-center">
                        {tool.isPremium && (
                          <ExternalLink className="w-3 h-3 text-orange-600 mr-1" />
                        )}
                        {tool.comingSoon && (
                          <Clock className="w-3 h-3 text-yellow-600 mr-1" />
                        )}
                        <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </AnimatedSection>

        {filteredTools.length === 0 && (
          <AnimatedSection>
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No tools found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search terms or filter criteria.
              </p>
            </div>
          </AnimatedSection>
        )}

        <AnimatedSection>
          {/* Quick Actions */}
          <div className="bg-card rounded-lg shadow border border-border p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                to="/tools/ransomware-assessment"
                className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <Shield className="w-6 h-6 text-red-600" />
                <div>
                  <div className="font-medium text-foreground">Start Assessment</div>
                  <div className="text-sm text-muted-foreground">Begin security evaluation</div>
                </div>
              </Link>
              <Link
                to="/resources"
                className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <Download className="w-6 h-6 text-green-600" />
                <div>
                  <div className="font-medium text-foreground">Download Resources</div>
                  <div className="text-sm text-muted-foreground">Security templates and guides</div>
                </div>
              </Link>
              <a
                href="https://cybercaution.com/support"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <Users className="w-6 h-6 text-blue-600" />
                <div>
                  <div className="font-medium text-foreground">Get Support</div>
                  <div className="text-sm text-muted-foreground">Expert guidance available</div>
                </div>
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default ToolkitPage;