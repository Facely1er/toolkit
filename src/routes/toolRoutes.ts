// Tool routes and categorization for the CyberCaution Risk Management Platform

interface ToolRoute {
  id: string;
  name: string;
  path: string;
  category: string;
  description?: string;
  icon?: string;
  status?: 'functional' | 'development' | 'planned';
}

export const toolRoutes: ToolRoute[] = [
  // RISK MANAGEMENT CATEGORY
  {
    id: 'risk-assessment-platform',
    name: 'Risk Assessment Platform',
    path: '/tools/risk-assessment-platform',
    category: 'risk-management',
    description: 'Comprehensive enterprise risk assessment with NIST CSF integration and real-time risk scoring',
    status: 'functional'
  },
  {
    id: 'grc-dashboard',
    name: 'GRC Dashboard',
    path: '/tools/grc-dashboard',
    category: 'risk-management',
    description: 'Governance, Risk, and Compliance dashboard with multi-framework support',
    status: 'functional'
  },
  {
    id: 'compliance-gap-analyzer',
    name: 'Compliance Gap Analyzer',
    path: '/tools/compliance-gap-analyzer',
    category: 'risk-management',
    description: 'Automated compliance gap analysis across multiple frameworks (ISO 27001, SOC 2, GDPR)',
    status: 'functional'
  },
  {
    id: 'business-impact-calculator',
    name: 'Business Impact Calculator',
    path: '/tools/business-impact-calculator',
    category: 'risk-management',
    description: 'Financial impact modeling with risk-adjusted scenarios and business continuity planning',
    status: 'development'
  },
  {
    id: 'security-metrics-dashboard',
    name: 'Security Metrics Dashboard',
    path: '/tools/security-metrics-dashboard',
    category: 'risk-management',
    description: 'Real-time security metrics and KPI tracking with executive reporting',
    status: 'functional'
  },
  {
    id: 'vulnerability-management',
    name: 'Vulnerability Management',
    path: '/tools/vulnerability-management',
    category: 'risk-management',
    description: 'Comprehensive vulnerability assessment and remediation tracking',
    status: 'functional'
  },
  {
    id: 'asset-manager',
    name: 'Information Asset Manager',
    path: '/tools/asset-manager',
    category: 'risk-management',
    description: 'Human-centric information asset management and behavioral risk assessment',
    status: 'development'
  },

  // RANSOMWARE DEFENSE CATEGORY
  {
    id: 'ransomware-assessment',
    name: 'Ransomware Readiness Assessment',
    path: '/tools/ransomware-assessment',
    category: 'ransomware-defense',
    description: 'NIST SP 800-61 based ransomware preparedness evaluation with remediation roadmap',
    status: 'functional'
  },
  {
    id: 'incident-response-playbooks',
    name: 'Incident Response Playbooks',
    path: '/tools/incident-response-playbooks',
    category: 'ransomware-defense',
    description: 'NIST-based ransomware response procedures with real-time tracking and automation',
    status: 'development'
  },
  {
    id: 'backup-validation',
    name: 'Backup Validation & Recovery',
    path: '/tools/backup-validation',
    category: 'ransomware-defense',
    description: 'Automated backup integrity testing and recovery time optimization',
    status: 'planned'
  },
  {
    id: 'recovery-time-optimizer',
    name: 'Recovery Time Optimizer',
    path: '/tools/recovery-time-optimizer',
    category: 'ransomware-defense',
    description: 'RTO/RPO optimization with automated recovery testing and validation',
    status: 'planned'
  },
  {
    id: 'tabletop-exercise-generator',
    name: 'Tabletop Exercise Generator',
    path: '/tools/tabletop-exercise-generator',
    category: 'ransomware-defense',
    description: 'Create and run ransomware-specific tabletop exercises to test response capabilities',
    status: 'development'
  },
  {
    id: 'phishing-simulation-platform',
    name: 'Phishing Simulation Platform',
    path: '/tools/phishing-simulation-platform',
    category: 'ransomware-defense',
    description: 'Advanced phishing simulation targeting ransomware attack vectors',
    status: 'development'
  },

  // SUPPLY CHAIN SECURITY CATEGORY
  {
    id: 'sbom-analyzer-pro',
    name: 'SBOM Analyzer Pro',
    path: '/tools/sbom-analyzer-pro',
    category: 'supply-chain',
    description: 'Software Bill of Materials analysis with vulnerability scanning and compliance checking',
    status: 'functional'
  },
  {
    id: 'vendor-assessment',
    name: 'Vendor Risk Assessment',
    path: '/tools/vendor-assessment',
    category: 'supply-chain',
    description: 'Comprehensive third-party vendor security evaluation and supply chain risk management',
    status: 'functional'
  },
  {
    id: 'security-scorecard',
    name: 'Vendor Security Scorecard',
    path: '/tools/security-scorecard',
    category: 'supply-chain',
    description: 'Real-time vendor security monitoring and assessment with supply chain risk scoring',
    status: 'development'
  },
  {
    id: 'industry-threat-profiler',
    name: 'Industry Threat Profiler',
    path: '/tools/industry-threat-profiler',
    category: 'supply-chain',
    description: 'Sector-specific threat intelligence and supply chain attack pattern analysis',
    status: 'functional'
  },
  {
    id: 'dark-web-monitoring',
    name: 'Dark Web Monitoring',
    path: '/tools/dark-web-monitoring',
    category: 'supply-chain',
    description: 'Continuous monitoring of dark web for supply chain threats and credential exposure',
    status: 'planned'
  },

  // PRIVACY RISK MANAGEMENT CATEGORY
  {
    id: 'data-normalization-engine',
    name: 'Data Normalization Engine',
    path: '/tools/data-normalization-engine',
    category: 'privacy-risk',
    description: 'GDPR/CCPA compliant data classification and privacy risk assessment',
    status: 'development'
  },
  {
    id: 'big5-policy-generator',
    name: 'Privacy Policy Generator',
    path: '/tools/big5-policy-generator',
    category: 'privacy-risk',
    description: 'Generate privacy policies and data protection procedures with compliance mapping',
    status: 'development'
  },
  {
    id: 'cybercaution-risk-radar',
    name: 'Privacy Risk Radar',
    path: '/tools/cybercaution-risk-radar',
    category: 'privacy-risk',
    description: 'Real-time privacy risk monitoring and data breach prediction',
    status: 'functional'
  },
  {
    id: 'cybercaution-threat-weather',
    name: 'Privacy Threat Weather',
    path: '/tools/cybercaution-threat-weather',
    category: 'privacy-risk',
    description: 'Privacy threat intelligence and regulatory change monitoring',
    status: 'functional'
  },

  // INTEGRATION & AUTOMATION
  {
    id: 'integration-hub',
    name: 'Integration Hub',
    path: '/tools/integration-hub',
    category: 'integration',
    description: 'Connect and manage security tool integrations across all risk categories',
    status: 'functional'
  },
  {
    id: 'api-connector',
    name: 'API Connector Studio',
    path: '/tools/api-connector',
    category: 'integration',
    description: 'Build custom integrations with your security tools using our visual API builder',
    status: 'development'
  },
  {
    id: 'security-workflow-designer',
    name: 'Security Workflow Designer',
    path: '/tools/security-workflow-designer',
    category: 'integration',
    description: 'Visual security workflow design and automation platform for risk management',
    status: 'functional'
  },
  {
    id: 'workflow-orchestrator',
    name: 'Workflow Orchestrator',
    path: '/tools/workflow-orchestrator',
    category: 'integration',
    description: 'Automate security operations and incident response with intelligent workflows',
    status: 'functional'
  },

  // TRAINING & AWARENESS
  {
    id: 'security-awareness-management',
    name: 'Security Awareness Management',
    path: '/tools/security-awareness-management',
    category: 'training',
    description: 'Comprehensive security awareness training with risk-focused content',
    status: 'functional'
  },
  {
    id: 'training-orchestrator',
    name: 'Training Orchestrator',
    path: '/tools/training-orchestrator',
    category: 'training',
    description: 'Automated training delivery and progress tracking for risk management',
    status: 'development'
  },
  {
    id: 'user-onboarding-guide',
    name: 'User Onboarding Guide',
    path: '/tools/user-onboarding-guide',
    category: 'training',
    description: 'Comprehensive onboarding program to help you maximize CyberCaution value',
    status: 'functional'
  },

  // BUSINESS CONTINUITY
  {
    id: 'business-continuity-management',
    name: 'Business Continuity Management',
    path: '/tools/business-continuity-management',
    category: 'business-continuity',
    description: 'Comprehensive business continuity planning with risk assessment integration',
    status: 'functional'
  }
];

export const getToolsByCategory = (categoryKey: string): ToolRoute[] => {
  return toolRoutes.filter(tool => tool.category === categoryKey);
};