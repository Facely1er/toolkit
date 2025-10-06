import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Alert, AlertDescription } from '../../components/ui/Alert';
import ToolTemplate from './ToolTemplate';
import { 
  Building2, 
  DollarSign,
  Clock,
  TrendingDown,
  AlertTriangle,
  Shield,
  Users,
  Database,
  Download,
  Calculator,
  BarChart3,
  FileText,
  Target,
  Activity,
  Eye,
  Zap,
  RefreshCw,
  Upload,
  CheckCircle,
  XCircle,
  TrendingUp,
  Gauge,
  Info
} from 'lucide-react';

interface AssessmentData {
  assessmentType: string;
  overallScore: number;
  categoryScores: {
    [key: string]: {
      score: number;
      gap: number;
      controls: string[];
    };
  };
  criticalGaps: {
    control: string;
    description: string;
    currentScore: number;
    targetScore: number;
    riskMultiplier: number;
  }[];
  recommendations: string[];
  completedDate: string;
}

interface RiskScenario {
  name: string;
  baseProbability: number; // Base probability without controls
  currentProbability: number; // Adjusted based on assessment
  impactReduction: number; // Percentage reduction with full remediation
}

const BusinessImpactCalculator = () => {
  const [currentView, setCurrentView] = useState('calculator');
  const [assessmentData, setAssessmentData] = useState<AssessmentData | null>(null);
  const [calculatorData, setCalculatorData] = useState({
    // Company Information
    annualRevenue: '',
    employeeCount: '',
    industry: '',
    
    // Incident Parameters
    incidentType: 'data-breach',
    incidentDuration: '',
    systemsAffected: '',
    
    // Financial Inputs
    hourlyRevenueLoss: '',
    hourlyOperatingCost: '',
    customersAffected: '',
    averageCustomerValue: '',
    
    // Recovery Costs
    incidentResponseCost: '',
    systemRecoveryCost: '',
    legalAndRegulatoryCost: '',
    publicRelationsCost: '',
    
    // Business Metrics
    brandDamagePercentage: '',
    customerChurnRate: '',
    productivityLoss: '',
    
    // Regulatory and Compliance
    regulatoryFines: '',
    complianceCosts: '',
    
    // Assessment Integration
    useAssessmentData: false,
    riskReductionScenario: 'current' // 'current', 'partial', 'full'
  });

  const [results, setResults] = useState(null);
  const [comparisonResults, setComparisonResults] = useState(null);

  const incidentTypes = [
    { 
      value: 'data-breach', 
      label: 'Data Breach', 
      icon: Database, 
      avgDuration: 48, 
      description: 'Unauthorized access to sensitive data',
      baseProbability: 0.28, // 28% annual probability
      assessmentFactors: ['PR.AC', 'PR.DS', 'DE.CM']
    },
    { 
      value: 'ransomware', 
      label: 'Ransomware Attack', 
      icon: Shield, 
      avgDuration: 72, 
      description: 'Malicious encryption of systems and data',
      baseProbability: 0.35, // 35% annual probability
      assessmentFactors: ['PR.IP', 'DE.CM', 'RS.RP', 'RC.RP']
    },
    { 
      value: 'ddos', 
      label: 'DDoS Attack', 
      icon: Zap, 
      avgDuration: 12, 
      description: 'Distributed denial of service disruption',
      baseProbability: 0.15,
      assessmentFactors: ['PR.PT', 'DE.AE', 'RS.MI']
    },
    { 
      value: 'insider-threat', 
      label: 'Insider Threat', 
      icon: Users, 
      avgDuration: 24, 
      description: 'Malicious activity by internal users',
      baseProbability: 0.20,
      assessmentFactors: ['PR.AC', 'PR.AT', 'DE.CM']
    },
    { 
      value: 'supply-chain', 
      label: 'Supply Chain Compromise', 
      icon: Building2, 
      avgDuration: 96, 
      description: 'Attack through third-party vendors',
      baseProbability: 0.25,
      assessmentFactors: ['ID.SC', 'GV.SC', 'PR.AC']
    },
    { 
      value: 'system-outage', 
      label: 'System Outage', 
      icon: AlertTriangle, 
      avgDuration: 8, 
      description: 'Unplanned system downtime',
      baseProbability: 0.40,
      assessmentFactors: ['PR.IP', 'RC.RP']
    }
  ];

  const industries = [
    { value: 'healthcare', label: 'Healthcare', avgCostPerRecord: 10.93, riskMultiplier: 1.4 },
    { value: 'financial', label: 'Financial Services', avgCostPerRecord: 5.97, riskMultiplier: 1.3 },
    { value: 'technology', label: 'Technology', avgCostPerRecord: 5.09, riskMultiplier: 1.2 },
    { value: 'retail', label: 'Retail', avgCostPerRecord: 3.48, riskMultiplier: 1.1 },
    { value: 'manufacturing', label: 'Manufacturing', avgCostPerRecord: 4.45, riskMultiplier: 1.15 },
    { value: 'education', label: 'Education', avgCostPerRecord: 3.79, riskMultiplier: 1.0 },
    { value: 'government', label: 'Government', avgCostPerRecord: 2.07, riskMultiplier: 1.1 },
    { value: 'other', label: 'Other', avgCostPerRecord: 4.35, riskMultiplier: 1.0 }
  ];

  // Load assessment data
  const loadAssessmentData = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result as string);
          setAssessmentData(data);
          setCalculatorData(prev => ({ ...prev, useAssessmentData: true }));
          
          // Auto-adjust some parameters based on assessment
          adjustParametersFromAssessment(data);
        } catch (error) {
          console.error('Error loading assessment data:', error);
        }
      };
      reader.readAsText(file);
    }
  };

  const adjustParametersFromAssessment = (assessment: AssessmentData) => {
    // Adjust incident duration based on response readiness
    const responseScore = assessment.categoryScores['response']?.score || 50;
    const currentIncident = incidentTypes.find(t => t.value === calculatorData.incidentType);
    
    if (currentIncident && responseScore < 50) {
      const durationMultiplier = 1 + ((50 - responseScore) / 100);
      const adjustedDuration = Math.round(currentIncident.avgDuration * durationMultiplier);
      setCalculatorData(prev => ({ ...prev, incidentDuration: adjustedDuration.toString() }));
    }
  };

  const calculateRiskProbability = (incidentType: string, scenario: string = 'current') => {
    const incident = incidentTypes.find(t => t.value === incidentType);
    if (!incident || !assessmentData) return incident?.baseProbability || 0.25;

    let probabilityReduction = 0;

    // Calculate reduction based on relevant control scores
    incident.assessmentFactors.forEach(factor => {
      const categoryKey = factor.split('.')[0].toLowerCase();
      const categoryData = assessmentData.categoryScores[categoryKey];
      
      if (categoryData) {
        const score = categoryData.score;
        let effectiveness = 0;
        
        switch (scenario) {
          case 'current':
            effectiveness = score / 100;
            break;
          case 'partial':
            effectiveness = Math.min((score + 30) / 100, 1); // 30% improvement
            break;
          case 'full':
            effectiveness = 0.9; // 90% effectiveness with full remediation
            break;
        }
        
        probabilityReduction += (effectiveness * 0.2); // Each factor contributes up to 20%
      }
    });

    const adjustedProbability = incident.baseProbability * (1 - Math.min(probabilityReduction, 0.8));
    return adjustedProbability;
  };

  const handleInputChange = (field, value) => {
    setCalculatorData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateImpact = () => {
    const data = calculatorData;
    
    // Convert string inputs to numbers
    const annualRevenue = parseFloat(data.annualRevenue) || 0;
    const incidentDuration = parseFloat(data.incidentDuration) || 0;
    const customersAffected = parseFloat(data.customersAffected) || 0;
    const averageCustomerValue = parseFloat(data.averageCustomerValue) || 0;
    const employeeCount = parseFloat(data.employeeCount) || 0;
    
    // Calculate hourly revenue loss
    const hourlyRevenue = annualRevenue / (365 * 24);
    const directRevenueLoss = hourlyRevenue * incidentDuration;
    
    // Calculate operational costs
    const hourlyOperatingCost = parseFloat(data.hourlyOperatingCost) || (hourlyRevenue * 0.3);
    const operationalLoss = hourlyOperatingCost * incidentDuration;
    
    // Calculate customer impact
    const customerRevenueLoss = customersAffected * averageCustomerValue;
    const churnRate = parseFloat(data.customerChurnRate) || 5;
    const customerChurnLoss = (customersAffected * (churnRate / 100)) * averageCustomerValue * 12;
    
    // Calculate productivity loss
    const productivityLoss = parseFloat(data.productivityLoss) || 20;
    const avgSalary = 75000;
    const hourlyWage = avgSalary / (52 * 40);
    const productivityImpact = (employeeCount * hourlyWage * incidentDuration * (productivityLoss / 100));
    
    // Direct incident costs
    const incidentResponseCost = parseFloat(data.incidentResponseCost) || 0;
    const systemRecoveryCost = parseFloat(data.systemRecoveryCost) || 0;
    const legalAndRegulatoryCost = parseFloat(data.legalAndRegulatoryCost) || 0;
    const publicRelationsCost = parseFloat(data.publicRelationsCost) || 0;
    const regulatoryFines = parseFloat(data.regulatoryFines) || 0;
    const complianceCosts = parseFloat(data.complianceCosts) || 0;
    
    // Brand damage
    const brandDamagePercentage = parseFloat(data.brandDamagePercentage) || 2;
    const brandDamageCost = annualRevenue * (brandDamagePercentage / 100);
    
    // Industry-specific multipliers
    const selectedIndustry = industries.find(i => i.value === data.industry);
    const industryMultiplier = selectedIndustry ? selectedIndustry.avgCostPerRecord : 4.35;
    const perRecordCost = customersAffected * industryMultiplier;
    
    // Assessment-based adjustments
    let assessmentMultiplier = 1;
    if (assessmentData && data.useAssessmentData) {
      const overallScore = assessmentData.overallScore;
      assessmentMultiplier = 1 + ((100 - overallScore) / 200); // Up to 50% increase for poor security
    }
    
    const results = {
      // Direct Costs
      directRevenueLoss: Math.round(directRevenueLoss * assessmentMultiplier),
      operationalLoss: Math.round(operationalLoss * assessmentMultiplier),
      productivityImpact: Math.round(productivityImpact * assessmentMultiplier),
      
      // Customer Impact
      customerRevenueLoss: Math.round(customerRevenueLoss),
      customerChurnLoss: Math.round(customerChurnLoss),
      
      // Recovery Costs
      incidentResponseCost,
      systemRecoveryCost,
      legalAndRegulatoryCost,
      publicRelationsCost,
      regulatoryFines,
      complianceCosts,
      
      // Brand and Reputation
      brandDamageCost: Math.round(brandDamageCost),
      perRecordCost: Math.round(perRecordCost),
      
      // Calculations
      totalDirectCosts: Math.round((directRevenueLoss + operationalLoss + productivityImpact) * assessmentMultiplier),
      totalRecoveryCosts: Math.round(incidentResponseCost + systemRecoveryCost + legalAndRegulatoryCost + publicRelationsCost + regulatoryFines + complianceCosts),
      totalCustomerImpact: Math.round(customerRevenueLoss + customerChurnLoss),
      totalBrandImpact: Math.round(brandDamageCost + perRecordCost),
      
      // Risk Probability
      currentProbability: calculateRiskProbability(data.incidentType, 'current'),
      partialRemediationProbability: calculateRiskProbability(data.incidentType, 'partial'),
      fullRemediationProbability: calculateRiskProbability(data.incidentType, 'full'),
      
      // Meta information
      incidentType: data.incidentType,
      incidentDuration,
      customersAffected,
      industry: data.industry,
      assessmentScore: assessmentData?.overallScore || null
    };
    
    results.totalImpact = results.totalDirectCosts + results.totalRecoveryCosts + results.totalCustomerImpact + results.totalBrandImpact;
    
    // Calculate risk-adjusted annual loss expectancy
    results.annualLossExpectancy = Math.round(results.totalImpact * results.currentProbability);
    results.reducedAnnualLossExpectancy = Math.round(results.totalImpact * results.fullRemediationProbability);
    results.potentialSavings = results.annualLossExpectancy - results.reducedAnnualLossExpectancy;
    
    setResults(results);
    
    // Calculate comparison scenarios
    if (assessmentData) {
      calculateComparisonScenarios(results);
    }
  };

  const calculateComparisonScenarios = (baseResults) => {
    const scenarios = {
      current: {
        probability: baseResults.currentProbability,
        impact: baseResults.totalImpact,
        annualLoss: baseResults.annualLossExpectancy
      },
      partial: {
        probability: baseResults.partialRemediationProbability,
        impact: Math.round(baseResults.totalImpact * 0.7), // 30% reduction
        annualLoss: Math.round(baseResults.totalImpact * 0.7 * baseResults.partialRemediationProbability)
      },
      full: {
        probability: baseResults.fullRemediationProbability,
        impact: Math.round(baseResults.totalImpact * 0.4), // 60% reduction
        annualLoss: baseResults.reducedAnnualLossExpectancy
      }
    };
    
    setComparisonResults(scenarios);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatPercentage = (value) => {
    return `${(value * 100).toFixed(1)}%`;
  };

  const renderAssessmentIntegration = () => (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Assessment Integration
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!assessmentData ? (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Import your CyberCaution assessment results to get more accurate impact calculations based on your current security posture.
            </p>
            <div className="flex items-center gap-4">
              <input
                type="file"
                accept=".json"
                onChange={loadAssessmentData}
                className="hidden"
                id="assessment-upload"
              />
              <label htmlFor="assessment-upload" className="cursor-pointer">
                <span className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium bg-white hover:bg-gray-50">
                  <Upload className="mr-2 h-4 w-4" />
                  Import Assessment Results
                </span>
              </label>
              <span className="text-sm text-gray-500">or</span>
              <Button variant="link" className="text-sm">
                Run New Assessment
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-semibold text-blue-900">Assessment Data Loaded</h4>
                  <p className="text-sm text-blue-800 mt-1">
                    {assessmentData.assessmentType} • Score: {assessmentData.overallScore}/100 • 
                    Completed: {new Date(assessmentData.completedDate).toLocaleDateString()}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setAssessmentData(null);
                    setCalculatorData(prev => ({ ...prev, useAssessmentData: false }));
                  }}
                >
                  <XCircle className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(assessmentData.categoryScores).map(([category, data]) => (
                <div key={category} className="text-center">
                  <div className="relative inline-flex items-center justify-center">
                    <Gauge className="h-12 w-12 text-gray-200" />
                    <span className="absolute text-xs font-bold">{data.score}</span>
                  </div>
                  <p className="text-sm font-medium mt-1 capitalize">{category}</p>
                  <p className="text-xs text-gray-500">Gap: {data.gap}%</p>
                </div>
              ))}
            </div>
            
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                Impact calculations will be adjusted based on your security gaps. 
                Organizations with lower security scores typically experience {Math.round(((100 - assessmentData.overallScore) / 2))}% 
                higher incident costs.
              </AlertDescription>
            </Alert>
          </div>
        )}
      </CardContent>
    </Card>
  );

  const renderCalculator = () => (
    <div className="space-y-6">
      {/* Assessment Integration */}
      {renderAssessmentIntegration()}

      {/* Company Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Company Information
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Annual Revenue ($)</label>
            <input
              type="number"
              value={calculatorData.annualRevenue}
              onChange={(e) => handleInputChange('annualRevenue', e.target.value)}
              className="w-full p-2 border rounded-md"
              placeholder="e.g., 50000000"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Employee Count</label>
            <input
              type="number"
              value={calculatorData.employeeCount}
              onChange={(e) => handleInputChange('employeeCount', e.target.value)}
              className="w-full p-2 border rounded-md"
              placeholder="e.g., 500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Industry</label>
            <select
              value={calculatorData.industry}
              onChange={(e) => handleInputChange('industry', e.target.value)}
              className="w-full p-2 border rounded-md"
            >
              <option value="">Select industry</option>
              {industries.map(industry => (
                <option key={industry.value} value={industry.value}>
                  {industry.label} (Risk: {industry.riskMultiplier}x)
                </option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Incident Parameters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Incident Parameters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Incident Type</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {incidentTypes.map(type => (
                  <div
                    key={type.value}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      calculatorData.incidentType === type.value 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => {
                      handleInputChange('incidentType', type.value);
                      handleInputChange('incidentDuration', type.avgDuration.toString());
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <type.icon className="h-5 w-5" />
                      <span className="font-medium">{type.label}</span>
                    </div>
                    <p className="text-sm text-gray-600">{type.description}</p>
                    <div className="mt-2 space-y-1">
                      <p className="text-xs text-blue-600">Avg duration: {type.avgDuration}h</p>
                      <p className="text-xs text-red-600">
                        Base probability: {formatPercentage(type.baseProbability)}
                      </p>
                      {assessmentData && (
                        <p className="text-xs text-green-600">
                          Your probability: {formatPercentage(calculateRiskProbability(type.value))}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Incident Duration (hours)
                  {assessmentData && (
                    <span className="text-xs text-gray-500 ml-2">
                      (Adjusted for response readiness)
                    </span>
                  )}
                </label>
                <input
                  type="number"
                  value={calculatorData.incidentDuration}
                  onChange={(e) => handleInputChange('incidentDuration', e.target.value)}
                  className="w-full p-2 border rounded-md"
                  placeholder="e.g., 48"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Customers Affected</label>
                <input
                  type="number"
                  value={calculatorData.customersAffected}
                  onChange={(e) => handleInputChange('customersAffected', e.target.value)}
                  className="w-full p-2 border rounded-md"
                  placeholder="e.g., 10000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Average Customer Value ($)</label>
                <input
                  type="number"
                  value={calculatorData.averageCustomerValue}
                  onChange={(e) => handleInputChange('averageCustomerValue', e.target.value)}
                  className="w-full p-2 border rounded-md"
                  placeholder="e.g., 1200"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Financial Impact Parameters - Same as original */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Financial Impact Parameters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Customer Churn Rate (%)</label>
              <input
                type="number"
                value={calculatorData.customerChurnRate}
                onChange={(e) => handleInputChange('customerChurnRate', e.target.value)}
                className="w-full p-2 border rounded-md"
                placeholder="e.g., 5"
              />
              <p className="text-xs text-gray-500 mt-1">Percentage of affected customers who will leave</p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Productivity Loss (%)</label>
              <input
                type="number"
                value={calculatorData.productivityLoss}
                onChange={(e) => handleInputChange('productivityLoss', e.target.value)}
                className="w-full p-2 border rounded-md"
                placeholder="e.g., 20"
              />
              <p className="text-xs text-gray-500 mt-1">Employee productivity reduction during incident</p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Brand Damage Impact (%)</label>
              <input
                type="number"
                value={calculatorData.brandDamagePercentage}
                onChange={(e) => handleInputChange('brandDamagePercentage', e.target.value)}
                className="w-full p-2 border rounded-md"
                placeholder="e.g., 2"
              />
              <p className="text-xs text-gray-500 mt-1">Percentage of annual revenue lost to brand damage</p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Hourly Operating Cost ($)</label>
              <input
                type="number"
                value={calculatorData.hourlyOperatingCost}
                onChange={(e) => handleInputChange('hourlyOperatingCost', e.target.value)}
                className="w-full p-2 border rounded-md"
                placeholder="Auto-calculated if blank"
              />
              <p className="text-xs text-gray-500 mt-1">Cost to operate business per hour</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recovery and Response Costs - Same as original */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5" />
            Recovery and Response Costs
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Incident Response Cost ($)</label>
              <input
                type="number"
                value={calculatorData.incidentResponseCost}
                onChange={(e) => handleInputChange('incidentResponseCost', e.target.value)}
                className="w-full p-2 border rounded-md"
                placeholder="e.g., 150000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">System Recovery Cost ($)</label>
              <input
                type="number"
                value={calculatorData.systemRecoveryCost}
                onChange={(e) => handleInputChange('systemRecoveryCost', e.target.value)}
                className="w-full p-2 border rounded-md"
                placeholder="e.g., 200000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Legal & Regulatory Cost ($)</label>
              <input
                type="number"
                value={calculatorData.legalAndRegulatoryCost}
                onChange={(e) => handleInputChange('legalAndRegulatoryCost', e.target.value)}
                className="w-full p-2 border rounded-md"
                placeholder="e.g., 100000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Public Relations Cost ($)</label>
              <input
                type="number"
                value={calculatorData.publicRelationsCost}
                onChange={(e) => handleInputChange('publicRelationsCost', e.target.value)}
                className="w-full p-2 border rounded-md"
                placeholder="e.g., 75000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Regulatory Fines ($)</label>
              <input
                type="number"
                value={calculatorData.regulatoryFines}
                onChange={(e) => handleInputChange('regulatoryFines', e.target.value)}
                className="w-full p-2 border rounded-md"
                placeholder="e.g., 500000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Additional Compliance Costs ($)</label>
              <input
                type="number"
                value={calculatorData.complianceCosts}
                onChange={(e) => handleInputChange('complianceCosts', e.target.value)}
                className="w-full p-2 border rounded-md"
                placeholder="e.g., 50000"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Calculate Button */}
      <div className="flex gap-4">
        <Button onClick={calculateImpact} className="flex-1">
          <Calculator className="mr-2 h-4 w-4" />
          Calculate Business Impact
        </Button>
      </div>
    </div>
  );

  const renderResults = () => {
    if (!results) return null;

    const impactCategories = [
      {
        title: 'Direct Business Impact',
        amount: results.totalDirectCosts,
        color: 'border-red-500',
        items: [
          { label: 'Revenue Loss', amount: results.directRevenueLoss },
          { label: 'Operational Loss', amount: results.operationalLoss },
          { label: 'Productivity Impact', amount: results.productivityImpact }
        ]
      },
      {
        title: 'Recovery & Response Costs',
        amount: results.totalRecoveryCosts,
        color: 'border-orange-500',
        items: [
          { label: 'Incident Response', amount: results.incidentResponseCost },
          { label: 'System Recovery', amount: results.systemRecoveryCost },
          { label: 'Legal & Regulatory', amount: results.legalAndRegulatoryCost },
          { label: 'Public Relations', amount: results.publicRelationsCost },
          { label: 'Regulatory Fines', amount: results.regulatoryFines },
          { label: 'Compliance Costs', amount: results.complianceCosts }
        ]
      },
      {
        title: 'Customer Impact',
        amount: results.totalCustomerImpact,
        color: 'border-blue-500',
        items: [
          { label: 'Immediate Customer Loss', amount: results.customerRevenueLoss },
          { label: 'Customer Churn (Annual)', amount: results.customerChurnLoss }
        ]
      },
      {
        title: 'Brand & Reputation',
        amount: results.totalBrandImpact,
        color: 'border-purple-500',
        items: [
          { label: 'Brand Damage', amount: results.brandDamageCost },
          { label: 'Per-Record Costs', amount: results.perRecordCost }
        ]
      }
    ];

    return (
      <div className="space-y-6">
        {/* Risk-Adjusted Impact Summary */}
        <Card className="border-2 border-red-500">
          <CardContent className="p-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Risk-Adjusted Business Impact</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Single Incident Impact</p>
                  <div className="text-3xl font-bold text-red-600">
                    {formatCurrency(results.totalImpact)}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Annual Probability</p>
                  <div className="text-3xl font-bold text-orange-600">
                    {formatPercentage(results.currentProbability)}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Annual Loss Expectancy</p>
                  <div className="text-3xl font-bold text-red-700">
                    {formatCurrency(results.annualLossExpectancy)}
                  </div>
                </div>
              </div>
              
              {assessmentData && (
                <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <AlertTriangle className="inline h-4 w-4 mr-1" />
                    Based on your security assessment score of {assessmentData.overallScore}/100, 
                    your organization has a {Math.round((1 - assessmentData.overallScore/100) * 100)}% 
                    higher risk exposure than industry baseline.
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Risk Reduction Scenarios */}
        {comparisonResults && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Risk Reduction Scenarios
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border rounded-lg p-4 border-red-300 bg-red-50">
                  <h4 className="font-semibold mb-2">Current State</h4>
                  <p className="text-sm text-gray-600 mb-1">Probability: {formatPercentage(comparisonResults.current.probability)}</p>
                  <p className="text-sm text-gray-600 mb-1">Impact: {formatCurrency(comparisonResults.current.impact)}</p>
                  <p className="text-lg font-bold text-red-700">Annual Loss: {formatCurrency(comparisonResults.current.annualLoss)}</p>
                </div>
                
                <div className="border rounded-lg p-4 border-yellow-300 bg-yellow-50">
                  <h4 className="font-semibold mb-2">With Quick Wins (30 days)</h4>
                  <p className="text-sm text-gray-600 mb-1">Probability: {formatPercentage(comparisonResults.partial.probability)}</p>
                  <p className="text-sm text-gray-600 mb-1">Impact: {formatCurrency(comparisonResults.partial.impact)}</p>
                  <p className="text-lg font-bold text-yellow-700">Annual Loss: {formatCurrency(comparisonResults.partial.annualLoss)}</p>
                  <p className="text-sm text-green-600 mt-2">
                    Saves: {formatCurrency(comparisonResults.current.annualLoss - comparisonResults.partial.annualLoss)}/year
                  </p>
                </div>
                
                <div className="border rounded-lg p-4 border-green-300 bg-green-50">
                  <h4 className="font-semibold mb-2">Full Remediation (6 months)</h4>
                  <p className="text-sm text-gray-600 mb-1">Probability: {formatPercentage(comparisonResults.full.probability)}</p>
                  <p className="text-sm text-gray-600 mb-1">Impact: {formatCurrency(comparisonResults.full.impact)}</p>
                  <p className="text-lg font-bold text-green-700">Annual Loss: {formatCurrency(comparisonResults.full.annualLoss)}</p>
                  <p className="text-sm text-green-600 mt-2">
                    Saves: {formatCurrency(comparisonResults.current.annualLoss - comparisonResults.full.annualLoss)}/year
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Impact Breakdown - Same as original */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {impactCategories.map((category, index) => (
            <Card key={index} className={`border-l-4 ${category.color}`}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{category.title}</span>
                  <span className="text-lg font-bold">{formatCurrency(category.amount)}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {category.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">{item.label}</span>
                      <span className="font-medium">{formatCurrency(item.amount)}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ROI Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Security Investment ROI Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Quick Win Investment</h4>
                  <p className="text-sm text-blue-800 mb-2">
                    Estimated cost: {formatCurrency(results.totalImpact * 0.05)} (5% of impact)
                  </p>
                  <p className="text-sm text-blue-800 mb-2">
                    Annual savings: {formatCurrency(results.annualLossExpectancy * 0.3)}
                  </p>
                  <p className="text-lg font-bold text-blue-900">
                    ROI: {Math.round((results.annualLossExpectancy * 0.3) / (results.totalImpact * 0.05) * 100)}%
                  </p>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">Full Remediation Investment</h4>
                  <p className="text-sm text-green-800 mb-2">
                    Estimated cost: {formatCurrency(results.totalImpact * 0.15)} (15% of impact)
                  </p>
                  <p className="text-sm text-green-800 mb-2">
                    Annual savings: {formatCurrency(results.potentialSavings)}
                  </p>
                  <p className="text-lg font-bold text-green-900">
                    ROI: {Math.round(results.potentialSavings / (results.totalImpact * 0.15) * 100)}%
                  </p>
                </div>
              </div>
              
              {assessmentData && assessmentData.criticalGaps && (
                <div className="mt-4">
                  <h4 className="font-semibold mb-2">Priority Remediation Areas</h4>
                  <div className="space-y-2">
                    {assessmentData.criticalGaps.slice(0, 5).map((gap, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span className="text-gray-700">{gap.description}</span>
                        <span className="text-red-600 font-medium">
                          Risk multiplier: {gap.riskMultiplier}x
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex gap-4">
          <Button onClick={() => setCurrentView('calculator')} variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            Modify Scenario
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export Executive Report
          </Button>
          <Button variant="outline">
            <FileText className="mr-2 h-4 w-4" />
            Generate Remediation Plan
          </Button>
        </div>
      </div>
    );
  };

  return (
    <ToolTemplate
      title="Business Impact Calculator"
      description="Assessment-driven financial impact modeling with risk-adjusted scenarios"
      icon={<Calculator className="h-8 w-8 text-green-600" />}
      toolId="business-impact-calculator"
    >
      <div className="max-w-6xl mx-auto">

        {/* Navigation */}
        <div className="mb-8">
          <div className="flex gap-2 justify-center">
            <Button
              onClick={() => setCurrentView('calculator')}
              variant={currentView === 'calculator' ? 'default' : 'outline'}
            >
              Calculator
            </Button>
            <Button
              onClick={() => setCurrentView('results')}
              variant={currentView === 'results' ? 'default' : 'outline'}
              disabled={!results}
            >
              Results & ROI
            </Button>
          </div>
        </div>

        {/* Content */}
        {currentView === 'calculator' && renderCalculator()}
        {currentView === 'results' && renderResults()}
      </div>
    </ToolTemplate>
  );
};

export default BusinessImpactCalculator;