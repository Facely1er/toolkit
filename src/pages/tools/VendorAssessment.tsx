import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Alert } from '../../components/ui/Alert';
import { ToolLayout } from '../../components/layout/ToolLayout';

interface Vendor {
  id: string;
  name: string;
  category: string;
  riskScore: number;
  status: 'Low' | 'Medium' | 'High' | 'Critical';
  lastAssessment: string;
  nextReview: string;
  complianceStatus: string[];
  criticalIssues: number;
  dataAccess: string;
  contractStatus: 'Active' | 'Expiring' | 'Expired';
}

interface AssessmentCriteria {
  id: string;
  category: string;
  question: string;
  weight: number;
  options: {
    value: number;
    label: string;
    description: string;
  }[];
}

const VendorAssessment = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [isAssessmentMode, setIsAssessmentMode] = useState(false);
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<string, number>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const vendors: Vendor[] = [
    {
      id: '1',
      name: 'CloudTech Solutions',
      category: 'Cloud Services',
      riskScore: 75,
      status: 'Medium',
      lastAssessment: '2024-01-15',
      nextReview: '2024-04-15',
      complianceStatus: ['SOC 2 Type II', 'ISO 27001'],
      criticalIssues: 2,
      dataAccess: 'High',
      contractStatus: 'Active'
    },
    {
      id: '2',
      name: 'DataFlow Analytics',
      category: 'Data Processing',
      riskScore: 45,
      status: 'High',
      lastAssessment: '2024-01-10',
      nextReview: '2024-02-10',
      complianceStatus: ['GDPR'],
      criticalIssues: 5,
      dataAccess: 'Critical',
      contractStatus: 'Expiring'
    },
    {
      id: '3',
      name: 'SecurePay Systems',
      category: 'Payment Processing',
      riskScore: 90,
      status: 'Low',
      lastAssessment: '2024-01-20',
      nextReview: '2024-07-20',
      complianceStatus: ['PCI DSS', 'SOC 2 Type II', 'ISO 27001'],
      criticalIssues: 0,
      dataAccess: 'Medium',
      contractStatus: 'Active'
    },
    {
      id: '4',
      name: 'DevTools Inc',
      category: 'Software Development',
      riskScore: 25,
      status: 'Critical',
      lastAssessment: '2023-12-01',
      nextReview: '2024-01-01',
      complianceStatus: [],
      criticalIssues: 8,
      dataAccess: 'High',
      contractStatus: 'Expired'
    }
  ];

  const assessmentCriteria: AssessmentCriteria[] = [
    {
      id: 'security_controls',
      category: 'Security Controls',
      question: 'What is the vendor\'s information security framework?',
      weight: 25,
      options: [
        { value: 1, label: 'No formal framework', description: 'No documented security framework' },
        { value: 2, label: 'Basic policies', description: 'Basic security policies only' },
        { value: 3, label: 'Industry standard', description: 'Follows industry best practices' },
        { value: 4, label: 'Certified framework', description: 'ISO 27001 or equivalent certification' },
        { value: 5, label: 'Multiple certifications', description: 'Multiple security certifications' }
      ]
    },
    {
      id: 'data_protection',
      category: 'Data Protection',
      question: 'How does the vendor protect sensitive data?',
      weight: 20,
      options: [
        { value: 1, label: 'No encryption', description: 'No data encryption in transit or at rest' },
        { value: 2, label: 'Basic encryption', description: 'Basic encryption for sensitive data' },
        { value: 3, label: 'Standard encryption', description: 'AES-256 encryption standard' },
        { value: 4, label: 'Advanced encryption', description: 'End-to-end encryption with key management' },
        { value: 5, label: 'Zero-trust encryption', description: 'Zero-trust data protection architecture' }
      ]
    },
    {
      id: 'access_controls',
      category: 'Access Controls',
      question: 'What access control measures are in place?',
      weight: 15,
      options: [
        { value: 1, label: 'No access controls', description: 'No formal access control system' },
        { value: 2, label: 'Basic authentication', description: 'Username/password authentication' },
        { value: 3, label: 'Multi-factor auth', description: 'MFA for all user accounts' },
        { value: 4, label: 'Role-based access', description: 'RBAC with least privilege principle' },
        { value: 5, label: 'Zero-trust access', description: 'Zero-trust access control model' }
      ]
    },
    {
      id: 'incident_response',
      category: 'Incident Response',
      question: 'What is the vendor\'s incident response capability?',
      weight: 15,
      options: [
        { value: 1, label: 'No response plan', description: 'No documented incident response plan' },
        { value: 2, label: 'Basic plan', description: 'Basic incident response procedures' },
        { value: 3, label: 'Tested plan', description: 'Regularly tested incident response plan' },
        { value: 4, label: '24/7 monitoring', description: '24/7 security monitoring and response' },
        { value: 5, label: 'Advanced SOC', description: 'Advanced SOC with threat hunting' }
      ]
    },
    {
      id: 'compliance',
      category: 'Compliance',
      question: 'What compliance certifications does the vendor have?',
      weight: 15,
      options: [
        { value: 1, label: 'No certifications', description: 'No security compliance certifications' },
        { value: 2, label: 'Basic compliance', description: 'Basic industry compliance' },
        { value: 3, label: 'SOC 2', description: 'SOC 2 Type I or II certification' },
        { value: 4, label: 'ISO 27001', description: 'ISO 27001 certification' },
        { value: 5, label: 'Multiple certs', description: 'Multiple security certifications' }
      ]
    },
    {
      id: 'business_continuity',
      category: 'Business Continuity',
      question: 'What business continuity measures are in place?',
      weight: 10,
      options: [
        { value: 1, label: 'No BCP', description: 'No business continuity plan' },
        { value: 2, label: 'Basic BCP', description: 'Basic business continuity procedures' },
        { value: 3, label: 'Tested BCP', description: 'Regularly tested business continuity plan' },
        { value: 4, label: 'High availability', description: 'High availability infrastructure' },
        { value: 5, label: 'Disaster recovery', description: 'Comprehensive disaster recovery program' }
      ]
    }
  ];

  const calculateRiskScore = (answers: Record<string, number>): number => {
    let totalWeightedScore = 0;
    let totalWeight = 0;

    assessmentCriteria.forEach(criteria => {
      const answer = answers[criteria.id] || 0;
      totalWeightedScore += answer * criteria.weight;
      totalWeight += criteria.weight;
    });

    return Math.round((totalWeightedScore / totalWeight) * 20); // Scale to 100
  };

  const getRiskStatus = (score: number): 'Low' | 'Medium' | 'High' | 'Critical' => {
    if (score >= 80) return 'Low';
    if (score >= 60) return 'Medium';
    if (score >= 40) return 'High';
    return 'Critical';
  };

  const handleAnswer = (questionId: string, value: number) => {
    setAssessmentAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleNextQuestion = () => {
    if (currentQuestion < assessmentCriteria.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const score = calculateRiskScore(assessmentAnswers);
      const status = getRiskStatus(score);
      
      if (selectedVendor) {
        // Update vendor with new assessment
        const updatedVendor = {
          ...selectedVendor,
          riskScore: score,
          status,
          lastAssessment: new Date().toISOString().split('T')[0],
          nextReview: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        };
        
        // In a real app, this would update the backend
        console.log('Updated vendor assessment:', updatedVendor);
      }
      
      setIsComplete(true);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const startAssessment = (vendor: Vendor) => {
    setSelectedVendor(vendor);
    setIsAssessmentMode(true);
    setCurrentQuestion(0);
    setAssessmentAnswers({});
    setIsComplete(false);
  };

  const resetAssessment = () => {
    setIsAssessmentMode(false);
    setSelectedVendor(null);
    setCurrentQuestion(0);
    setAssessmentAnswers({});
    setIsComplete(false);
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Risk Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-green-600">
              {vendors.filter(v => v.status === 'Low').length}
            </div>
            <p className="text-sm text-gray-600">Low Risk Vendors</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-yellow-500">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-yellow-600">
              {vendors.filter(v => v.status === 'Medium').length}
            </div>
            <p className="text-sm text-gray-600">Medium Risk Vendors</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-orange-500">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-orange-600">
              {vendors.filter(v => v.status === 'High').length}
            </div>
            <p className="text-sm text-gray-600">High Risk Vendors</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-red-500">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-red-600">
              {vendors.filter(v => v.status === 'Critical').length}
            </div>
            <p className="text-sm text-gray-600">Critical Risk Vendors</p>
          </CardContent>
        </Card>
      </div>

      {/* Vendor List */}
      <Card>
        <CardHeader>
          <CardTitle>Vendor Risk Assessment Dashboard</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {vendors.map((vendor) => (
              <div key={vendor.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-4">
                    <div>
                      <h3 className="font-semibold">{vendor.name}</h3>
                      <p className="text-sm text-gray-600">{vendor.category}</p>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      vendor.status === 'Low' ? 'bg-green-100 text-green-800' :
                      vendor.status === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      vendor.status === 'High' ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {vendor.status} Risk
                    </div>
                    <div className="text-sm text-gray-600">
                      Score: {vendor.riskScore}/100
                    </div>
                  </div>
                  <div className="mt-2 flex items-center space-x-4 text-sm text-gray-600">
                    <span>Last Assessment: {vendor.lastAssessment}</span>
                    <span>Next Review: {vendor.nextReview}</span>
                    <span>Critical Issues: {vendor.criticalIssues}</span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button
                    onClick={() => startAssessment(vendor)}
                    size="sm"
                    variant="outline"
                  >
                    Assess
                  </Button>
                  <Button
                    onClick={() => setSelectedVendor(vendor)}
                    size="sm"
                  >
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderAssessment = () => {
    if (isComplete) {
      const score = calculateRiskScore(assessmentAnswers);
      const status = getRiskStatus(score);
      
      return (
        <div className="space-y-6">
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader>
              <CardTitle>Assessment Complete</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-4">
                <div className={`text-4xl font-bold ${
                  status === 'Low' ? 'text-green-600' :
                  status === 'Medium' ? 'text-yellow-600' :
                  status === 'High' ? 'text-orange-600' : 'text-red-600'
                }`}>
                  {score}/100
                </div>
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  status === 'Low' ? 'bg-green-100 text-green-800' :
                  status === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                  status === 'High' ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'
                }`}>
                  {status} Risk
                </div>
                <p className="text-gray-600">
                  Assessment completed for {selectedVendor?.name}
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="flex space-x-4">
            <Button onClick={resetAssessment}>
              Back to Dashboard
            </Button>
            <Button onClick={() => window.print()} variant="outline">
              Download Report
            </Button>
          </div>
        </div>
      );
    }

    const criteria = assessmentCriteria[currentQuestion];
    const progress = ((currentQuestion + 1) / assessmentCriteria.length) * 100;

    return (
      <div className="space-y-6">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Question {currentQuestion + 1} of {assessmentCriteria.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              {criteria.question}
            </CardTitle>
            <p className="text-gray-600">Category: {criteria.category}</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {criteria.options.map((option, index) => (
                <label
                  key={index}
                  className={`flex items-start p-4 border rounded-lg cursor-pointer transition-colors ${
                    assessmentAnswers[criteria.id] === option.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name={criteria.id}
                    value={option.value}
                    checked={assessmentAnswers[criteria.id] === option.value}
                    onChange={() => handleAnswer(criteria.id, option.value)}
                    className="mt-1 mr-3"
                  />
                  <div className="flex-1">
                    <div className="font-medium">{option.label}</div>
                    <div className="text-sm text-gray-600">{option.description}</div>
                  </div>
                </label>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            onClick={handlePreviousQuestion}
            disabled={currentQuestion === 0}
            variant="outline"
          >
            Previous
          </Button>
          <Button
            onClick={handleNextQuestion}
            disabled={!assessmentAnswers[criteria.id]}
          >
            {currentQuestion === assessmentCriteria.length - 1 ? 'Complete Assessment' : 'Next'}
          </Button>
        </div>
      </div>
    );
  };

  return (
    <ToolLayout
      title="Vendor Risk Assessment"
      description="Comprehensive third-party vendor security evaluation and supply chain risk management"
    >
      <div className="space-y-6">
        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'overview'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('assessment')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'assessment'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Assessment
            </button>
          </nav>
        </div>

        {/* Content */}
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'assessment' && isAssessmentMode && renderAssessment()}
        {activeTab === 'assessment' && !isAssessmentMode && (
          <Card>
            <CardContent className="p-6 text-center">
              <h3 className="text-lg font-semibold mb-2">Start Vendor Assessment</h3>
              <p className="text-gray-600 mb-4">
                Select a vendor from the overview tab to begin the assessment process.
              </p>
              <Button onClick={() => setActiveTab('overview')}>
                Go to Overview
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </ToolLayout>
  );
};

export default VendorAssessment;