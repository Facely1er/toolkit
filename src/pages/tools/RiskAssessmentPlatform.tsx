import React, { useState } from 'react';
import ToolTemplate from './ToolTemplate';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { 
  Target, 
  AlertTriangle, 
  Shield, 
  BarChart3, 
  TrendingUp,
  Activity,
  Eye,
  Plus,
  Download,
  RefreshCw,
  Filter,
  Search,
  Calendar,
  Users,
  Building,
  Database,
  Settings,
  CheckCircle,
  XCircle
} from 'lucide-react';

const RiskAssessmentPlatform = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [assessments, setAssessments] = useState([
    {
      id: 1,
      name: 'Q4 2024 Enterprise Risk Assessment',
      status: 'completed',
      riskScore: 42,
      completedDate: '2024-12-15',
      assessor: 'Security Team',
      category: 'Organizational'
    },
    {
      id: 2,
      name: 'Cloud Infrastructure Risk Review',
      status: 'in-progress',
      riskScore: 0,
      completedDate: null,
      assessor: 'Cloud Team',
      category: 'Technical'
    },
    {
      id: 3,
      name: 'Third-Party Vendor Assessment',
      status: 'scheduled',
      riskScore: 0,
      completedDate: null,
      assessor: 'Procurement Team',
      category: 'Supply Chain'
    }
  ]);

  const riskMetrics = {
    totalRisks: 127,
    criticalRisks: 8,
    highRisks: 23,
    mediumRisks: 56,
    lowRisks: 40,
    overallRiskScore: 68,
    riskTrend: '-12%',
    mitigatedThisMonth: 15
  };

  const riskCategories = [
    { name: 'Cybersecurity', risks: 45, score: 72, trend: 'stable' },
    { name: 'Operational', risks: 32, score: 65, trend: 'improving' },
    { name: 'Financial', risks: 18, score: 78, trend: 'improving' },
    { name: 'Compliance', risks: 21, score: 85, trend: 'stable' },
    { name: 'Strategic', risks: 11, score: 59, trend: 'declining' }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Risk Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-red-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Critical Risks</p>
                <p className="text-3xl font-bold text-red-600">{riskMetrics.criticalRisks}</p>
                <p className="text-xs text-gray-500 mt-1">Require immediate action</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">High Risks</p>
                <p className="text-3xl font-bold text-orange-600">{riskMetrics.highRisks}</p>
                <p className="text-xs text-gray-500 mt-1">Need attention</p>
              </div>
              <Target className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Overall Risk Score</p>
                <p className="text-3xl font-bold text-blue-600">{riskMetrics.overallRiskScore}</p>
                <p className="text-xs text-green-600 mt-1">{riskMetrics.riskTrend} this quarter</p>
              </div>
              <BarChart3 className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Risks Mitigated</p>
                <p className="text-3xl font-bold text-green-600">{riskMetrics.mitigatedThisMonth}</p>
                <p className="text-xs text-gray-500 mt-1">This month</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Risk Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Target className="h-5 w-5 mr-2 text-blue-600" />
            Risk Categories Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {riskCategories.map((category, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900 dark:text-white">{category.name}</h4>
                    <span className="text-sm text-gray-600 dark:text-gray-400">{category.risks} risks</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          category.score >= 80 ? 'bg-green-500' : 
                          category.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${category.score}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium w-12">{category.score}%</span>
                  </div>
                </div>
                <div className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ml-4 ${
                  category.trend === 'improving' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                    : category.trend === 'declining'
                    ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                    : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                }`}>
                  {category.trend === 'improving' ? '↗' : category.trend === 'declining' ? '↙' : '→'} 
                  {category.trend}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Assessments */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <Activity className="h-5 w-5 mr-2 text-purple-600" />
              Recent Risk Assessments
            </CardTitle>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Assessment
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {assessments.map(assessment => (
              <div key={assessment.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-white">{assessment.name}</h4>
                  <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600 dark:text-gray-400">
                    <span>Assessor: {assessment.assessor}</span>
                    <span>Category: {assessment.category}</span>
                    {assessment.completedDate && (
                      <span>Completed: {assessment.completedDate}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  {assessment.status === 'completed' && (
                    <div className="text-center">
                      <div className={`text-lg font-bold ${
                        assessment.riskScore <= 30 ? 'text-green-600' :
                        assessment.riskScore <= 60 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {assessment.riskScore}
                      </div>
                      <div className="text-xs text-gray-500">Risk Score</div>
                    </div>
                  )}
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                    assessment.status === 'completed' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                      : assessment.status === 'in-progress'
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                      : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                  }`}>
                    {assessment.status}
                  </span>
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <ToolTemplate
      title="Risk Assessment Platform"
      description="Comprehensive organizational risk assessment and management"
      icon={<Target className="h-8 w-8 text-red-600" />}
      toolId="risk-assessment-platform"
    >
      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-6">
        <nav className="flex space-x-8 px-6" aria-label="Tabs">
          {[
            { id: 'overview', name: 'Risk Overview', icon: BarChart3 },
            { id: 'assessments', name: 'Assessments', icon: Target },
            { id: 'register', name: 'Risk Register', icon: Database },
            { id: 'treatments', name: 'Risk Treatments', icon: Shield },
            { id: 'reports', name: 'Reports', icon: Activity }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 inline-flex items-center space-x-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-red-500 text-red-600 dark:text-red-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="animate-fadeIn">
        {activeTab === 'overview' && renderOverview()}
        
        {activeTab === 'assessments' && (
          <div className="text-center py-12">
            <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Risk Assessments</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Detailed assessment management interface coming soon
            </p>
          </div>
        )}

        {activeTab === 'register' && (
          <div className="text-center py-12">
            <Database className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Risk Register</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Risk register management interface coming soon
            </p>
          </div>
        )}

        {activeTab === 'treatments' && (
          <div className="text-center py-12">
            <Shield className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Risk Treatments</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Risk treatment planning interface coming soon
            </p>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="text-center py-12">
            <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Risk Reports</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Risk reporting dashboard coming soon
            </p>
          </div>
        )}
      </div>
    </ToolTemplate>
  );
};

export default RiskAssessmentPlatform;