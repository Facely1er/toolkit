import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Alert } from '../../components/ui/Alert';
import { ToolLayout } from '../../components/layout/ToolLayout';

interface AssessmentQuestion {
  id: string;
  category: string;
  question: string;
  description: string;
  options: {
    value: number;
    label: string;
    description: string;
  }[];
  weight: number;
}

interface AssessmentResult {
  overallScore: number;
  categoryScores: Record<string, number>;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  recommendations: string[];
  nextSteps: string[];
}

const RansomwareAssessment = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [results, setResults] = useState<AssessmentResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const assessmentQuestions: AssessmentQuestion[] = [
    // Prevention & Protection
    {
      id: 'backup_strategy',
      category: 'Prevention & Protection',
      question: 'What is your current backup strategy?',
      description: 'Evaluate the comprehensiveness and security of your backup systems',
      weight: 25,
      options: [
        { value: 1, label: 'No formal backup strategy', description: 'Ad-hoc or no regular backups' },
        { value: 2, label: 'Basic backups', description: 'Regular backups but not tested or secured' },
        { value: 3, label: 'Regular tested backups', description: 'Regular backups with some testing' },
        { value: 4, label: '3-2-1 backup rule', description: '3 copies, 2 different media, 1 offsite' },
        { value: 5, label: 'Air-gapped backups', description: 'Immutable, air-gapped backup systems' }
      ]
    },
    {
      id: 'endpoint_protection',
      category: 'Prevention & Protection',
      question: 'How is endpoint protection configured?',
      description: 'Assess the strength of endpoint security controls',
      weight: 20,
      options: [
        { value: 1, label: 'No endpoint protection', description: 'No antivirus or EDR solutions' },
        { value: 2, label: 'Basic antivirus', description: 'Traditional antivirus only' },
        { value: 3, label: 'Modern EDR', description: 'Endpoint Detection and Response solution' },
        { value: 4, label: 'Advanced EDR + XDR', description: 'Extended Detection and Response' },
        { value: 5, label: 'Zero Trust endpoints', description: 'Comprehensive zero trust architecture' }
      ]
    },
    {
      id: 'network_segmentation',
      category: 'Prevention & Protection',
      question: 'What is your network segmentation approach?',
      description: 'Evaluate network isolation and segmentation controls',
      weight: 15,
      options: [
        { value: 1, label: 'Flat network', description: 'No network segmentation' },
        { value: 2, label: 'Basic VLANs', description: 'Simple VLAN segmentation' },
        { value: 3, label: 'Firewall rules', description: 'Firewall-based segmentation' },
        { value: 4, label: 'Micro-segmentation', description: 'Software-defined micro-segmentation' },
        { value: 5, label: 'Zero Trust network', description: 'Comprehensive zero trust networking' }
      ]
    },
    // Detection & Response
    {
      id: 'monitoring_capabilities',
      category: 'Detection & Response',
      question: 'What monitoring and detection capabilities do you have?',
      description: 'Assess your ability to detect ransomware attacks',
      weight: 20,
      options: [
        { value: 1, label: 'No monitoring', description: 'No security monitoring or SIEM' },
        { value: 2, label: 'Basic logging', description: 'Basic log collection without analysis' },
        { value: 3, label: 'SIEM with rules', description: 'SIEM with basic correlation rules' },
        { value: 4, label: 'Advanced SIEM + SOAR', description: 'Advanced analytics with automation' },
        { value: 5, label: 'AI-powered detection', description: 'Machine learning and behavioral analysis' }
      ]
    },
    {
      id: 'incident_response',
      category: 'Detection & Response',
      question: 'How mature is your incident response process?',
      description: 'Evaluate your ability to respond to ransomware incidents',
      weight: 25,
      options: [
        { value: 1, label: 'No formal process', description: 'Ad-hoc response with no procedures' },
        { value: 2, label: 'Basic procedures', description: 'Written procedures but not tested' },
        { value: 3, label: 'Tested procedures', description: 'Regular testing and updates' },
        { value: 4, label: 'Mature program', description: 'Comprehensive program with metrics' },
        { value: 5, label: 'Best in class', description: 'Industry-leading response capabilities' }
      ]
    },
    {
      id: 'recovery_capabilities',
      category: 'Detection & Response',
      question: 'What are your recovery capabilities?',
      description: 'Assess your ability to recover from ransomware attacks',
      weight: 20,
      options: [
        { value: 1, label: 'No recovery plan', description: 'No formal recovery procedures' },
        { value: 2, label: 'Basic recovery', description: 'Manual recovery procedures' },
        { value: 3, label: 'Tested recovery', description: 'Regular recovery testing' },
        { value: 4, label: 'Automated recovery', description: 'Automated recovery processes' },
        { value: 5, label: 'Instant recovery', description: 'Near-instant recovery capabilities' }
      ]
    },
    // Governance & Training
    {
      id: 'security_training',
      category: 'Governance & Training',
      question: 'How comprehensive is your security awareness training?',
      description: 'Evaluate user training and awareness programs',
      weight: 15,
      options: [
        { value: 1, label: 'No training', description: 'No security awareness training' },
        { value: 2, label: 'Annual training', description: 'Basic annual security training' },
        { value: 3, label: 'Regular training', description: 'Quarterly or monthly training' },
        { value: 4, label: 'Simulated attacks', description: 'Regular phishing simulations' },
        { value: 5, label: 'Continuous learning', description: 'Continuous, adaptive training program' }
      ]
    },
    {
      id: 'governance_framework',
      category: 'Governance & Training',
      question: 'What governance framework do you follow?',
      description: 'Assess your security governance and compliance framework',
      weight: 10,
      options: [
        { value: 1, label: 'No framework', description: 'No formal security framework' },
        { value: 2, label: 'Basic policies', description: 'Basic security policies' },
        { value: 3, label: 'NIST CSF', description: 'NIST Cybersecurity Framework' },
        { value: 4, label: 'ISO 27001', description: 'ISO 27001 implementation' },
        { value: 5, label: 'Multiple frameworks', description: 'Integrated multiple frameworks' }
      ]
    }
  ];

  const categories = [...new Set(assessmentQuestions.map(q => q.category))];

  const handleAnswer = (questionId: string, value: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const calculateResults = (): AssessmentResult => {
    const categoryScores: Record<string, number> = {};
    let totalWeightedScore = 0;
    let totalWeight = 0;

    categories.forEach(category => {
      const categoryQuestions = assessmentQuestions.filter(q => q.category === category);
      const categoryScore = categoryQuestions.reduce((sum, q) => {
        const answer = answers[q.id] || 0;
        return sum + (answer * q.weight);
      }, 0);
      const categoryWeight = categoryQuestions.reduce((sum, q) => sum + q.weight, 0);
      
      categoryScores[category] = Math.round((categoryScore / categoryWeight) * 20); // Scale to 100
      totalWeightedScore += categoryScore;
      totalWeight += categoryWeight;
    });

    const overallScore = Math.round((totalWeightedScore / totalWeight) * 20); // Scale to 100

    let riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
    if (overallScore >= 80) riskLevel = 'Low';
    else if (overallScore >= 60) riskLevel = 'Medium';
    else if (overallScore >= 40) riskLevel = 'High';
    else riskLevel = 'Critical';

    const recommendations = generateRecommendations(overallScore, categoryScores);
    const nextSteps = generateNextSteps(riskLevel);

    return {
      overallScore,
      categoryScores,
      riskLevel,
      recommendations,
      nextSteps
    };
  };

  const generateRecommendations = (score: number, categoryScores: Record<string, number>): string[] => {
    const recommendations: string[] = [];
    
    if (score < 60) {
      recommendations.push('Implement immediate security controls to address critical gaps');
      recommendations.push('Establish a formal incident response team and procedures');
    }
    
    if (categoryScores['Prevention & Protection'] < 60) {
      recommendations.push('Implement the 3-2-1 backup rule with air-gapped backups');
      recommendations.push('Deploy advanced endpoint detection and response (EDR) solutions');
      recommendations.push('Implement network micro-segmentation');
    }
    
    if (categoryScores['Detection & Response'] < 60) {
      recommendations.push('Deploy a comprehensive SIEM with behavioral analytics');
      recommendations.push('Establish 24/7 security operations center (SOC)');
      recommendations.push('Implement automated incident response workflows');
    }
    
    if (categoryScores['Governance & Training'] < 60) {
      recommendations.push('Implement regular security awareness training with phishing simulations');
      recommendations.push('Adopt NIST Cybersecurity Framework or ISO 27001');
      recommendations.push('Establish security metrics and regular assessments');
    }

    return recommendations;
  };

  const generateNextSteps = (riskLevel: string): string[] => {
    const baseSteps = [
      'Review and approve the assessment results with executive leadership',
      'Develop a detailed remediation roadmap with timelines and resources',
      'Assign ownership and accountability for each recommendation'
    ];

    if (riskLevel === 'Critical' || riskLevel === 'High') {
      return [
        ...baseSteps,
        'Implement emergency security controls immediately',
        'Conduct weekly progress reviews until critical gaps are addressed',
        'Consider engaging external security consultants for rapid improvement'
      ];
    } else if (riskLevel === 'Medium') {
      return [
        ...baseSteps,
        'Prioritize high-impact, low-effort improvements first',
        'Conduct monthly progress reviews',
        'Plan for quarterly reassessments'
      ];
    } else {
      return [
        ...baseSteps,
        'Focus on continuous improvement and optimization',
        'Conduct quarterly reassessments',
        'Share best practices with other organizations'
      ];
    }
  };

  const handleNext = () => {
    if (currentStep < assessmentQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsLoading(true);
      setTimeout(() => {
        setResults(calculateResults());
        setIsComplete(true);
        setIsLoading(false);
      }, 2000);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setAnswers({});
    setIsComplete(false);
    setResults(null);
  };

  const currentQuestion = assessmentQuestions[currentStep];
  const progress = ((currentStep + 1) / assessmentQuestions.length) * 100;

  if (isLoading) {
    return (
      <ToolLayout
        title="Ransomware Readiness Assessment"
        description="Analyzing your responses and generating comprehensive results..."
      >
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600">Processing your assessment...</p>
          </div>
        </div>
      </ToolLayout>
    );
  }

  if (isComplete && results) {
    return (
      <ToolLayout
        title="Ransomware Readiness Assessment"
        description="Your comprehensive ransomware preparedness evaluation results"
      >
        <div className="space-y-6">
          {/* Overall Score */}
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Overall Ransomware Readiness Score</span>
                <span className={`text-3xl font-bold ${
                  results.overallScore >= 80 ? 'text-green-600' :
                  results.overallScore >= 60 ? 'text-yellow-600' :
                  results.overallScore >= 40 ? 'text-orange-600' : 'text-red-600'
                }`}>
                  {results.overallScore}/100
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
                <div 
                  className={`h-4 rounded-full ${
                    results.overallScore >= 80 ? 'bg-green-500' :
                    results.overallScore >= 60 ? 'bg-yellow-500' :
                    results.overallScore >= 40 ? 'bg-orange-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${results.overallScore}%` }}
                ></div>
              </div>
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                results.riskLevel === 'Low' ? 'bg-green-100 text-green-800' :
                results.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                results.riskLevel === 'High' ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'
              }`}>
                Risk Level: {results.riskLevel}
              </div>
            </CardContent>
          </Card>

          {/* Category Scores */}
          <Card>
            <CardHeader>
              <CardTitle>Category Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(results.categoryScores).map(([category, score]) => (
                  <div key={category} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{category}</span>
                      <span className={`font-bold ${
                        score >= 80 ? 'text-green-600' :
                        score >= 60 ? 'text-yellow-600' :
                        score >= 40 ? 'text-orange-600' : 'text-red-600'
                      }`}>
                        {score}/100
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          score >= 80 ? 'bg-green-500' :
                          score >= 60 ? 'bg-yellow-500' :
                          score >= 40 ? 'bg-orange-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle>Key Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {results.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card>
            <CardHeader>
              <CardTitle>Recommended Next Steps</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-2">
                {results.nextSteps.map((step, index) => (
                  <li key={index} className="flex items-start">
                    <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 mt-0.5">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          <div className="flex space-x-4">
            <Button onClick={handleRestart} variant="outline">
              Retake Assessment
            </Button>
            <Button onClick={() => window.print()}>
              Download Report
            </Button>
          </div>
        </div>
      </ToolLayout>
    );
  }

  return (
    <ToolLayout
      title="Ransomware Readiness Assessment"
      description="Comprehensive evaluation of your ransomware preparedness and response capabilities"
    >
      <div className="space-y-6">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Question {currentStep + 1} of {assessmentQuestions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Current Question */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              {currentQuestion.question}
            </CardTitle>
            <p className="text-gray-600">{currentQuestion.description}</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <label
                  key={index}
                  className={`flex items-start p-4 border rounded-lg cursor-pointer transition-colors ${
                    answers[currentQuestion.id] === option.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name={currentQuestion.id}
                    value={option.value}
                    checked={answers[currentQuestion.id] === option.value}
                    onChange={() => handleAnswer(currentQuestion.id, option.value)}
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
            onClick={handlePrevious}
            disabled={currentStep === 0}
            variant="outline"
          >
            Previous
          </Button>
          <Button
            onClick={handleNext}
            disabled={!answers[currentQuestion.id]}
          >
            {currentStep === assessmentQuestions.length - 1 ? 'Complete Assessment' : 'Next'}
          </Button>
        </div>
      </div>
    </ToolLayout>
  );
};

export default RansomwareAssessment;