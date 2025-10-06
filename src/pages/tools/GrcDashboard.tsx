import React, { useState } from 'react';
import ToolTemplate from './ToolTemplate';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { 
  Shield, 
  BarChart3, 
  FileText, 
  AlertTriangle, 
  CheckCircle,
  Target,
  Users,
  Calendar,
  TrendingUp,
  Settings,
  Download,
  RefreshCw,
  Eye,
  Plus,
  Filter,
  Search
} from 'lucide-react';

const GrcDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedFramework, setSelectedFramework] = useState('iso27001');

  const complianceFrameworks = [
    { id: 'iso27001', name: 'ISO 27001:2022', progress: 78, status: 'in-progress' },
    { id: 'soc2', name: 'SOC 2 Type II', progress: 92, status: 'compliant' },
    { id: 'pci', name: 'PCI DSS v4.0', progress: 85, status: 'compliant' },
    { id: 'hipaa', name: 'HIPAA Security Rule', progress: 89, status: 'compliant' },
    { id: 'gdpr', name: 'GDPR', progress: 76, status: 'in-progress' }
  ];

  const riskMetrics = {
    totalRisks: 47,
    highRisks: 8,
    mediumRisks: 23,
    lowRisks: 16,
    overallRiskScore: 73,
    riskTrend: '+5%'
  };

  const governanceStats = {
    policiesTotal: 23,
    policiesReviewed: 18,
    policiesOverdue: 3,
    controlsImplemented: 156,
    controlsTotal: 193,
    auditFindings: 12
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* GRC Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Compliance Score</p>
                <p className="text-3xl font-bold text-blue-600">84%</p>
                <p className="text-xs text-green-600 mt-1">↑ 3% this quarter</p>
              </div>
              <Shield className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">High Risks</p>
                <p className="text-3xl font-bold text-red-600">{riskMetrics.highRisks}</p>
                <p className="text-xs text-red-600 mt-1">{riskMetrics.riskTrend} from last month</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Controls Implemented</p>
                <p className="text-3xl font-bold text-green-600">{governanceStats.controlsImplemented}</p>
                <p className="text-xs text-gray-500 mt-1">of {governanceStats.controlsTotal} total</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Policies Current</p>
                <p className="text-3xl font-bold text-purple-600">{governanceStats.policiesReviewed}</p>
                <p className="text-xs text-orange-600 mt-1">{governanceStats.policiesOverdue} overdue</p>
              </div>
              <FileText className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="h-5 w-5 mr-2 text-blue-600" />
            Compliance Framework Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {complianceFrameworks.map(framework => (
              <div key={framework.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-white">{framework.name}</h4>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          framework.progress >= 90 ? 'bg-green-500' : 
                          framework.progress >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${framework.progress}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium w-12">{framework.progress}%</span>
                  </div>
                </div>
                <span className={`px-3 py-1 text-xs font-medium rounded-full ml-4 ${
                  framework.status === 'compliant' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                }`}>
                  {framework.status === 'compliant' ? 'Compliant' : 'In Progress'}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <ToolTemplate
      title="GRC Dashboard"
      description="Governance, Risk, and Compliance management platform"
      icon={<Shield className="h-8 w-8 text-blue-600" />}
      toolId="grc-dashboard"
    >
      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-6">
        <nav className="flex space-x-8 px-6" aria-label="Tabs">
          {[
            { id: 'overview', name: 'Overview', icon: BarChart3 },
            { id: 'governance', name: 'Governance', icon: FileText },
            { id: 'risk', name: 'Risk Management', icon: AlertTriangle },
            { id: 'compliance', name: 'Compliance', icon: CheckCircle },
            { id: 'audits', name: 'Audits', icon: Eye }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 inline-flex items-center space-x-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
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
        
        {activeTab === 'governance' && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Governance Management</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Policy and governance management interface coming soon
            </p>
          </div>
        )}

        {activeTab === 'risk' && (
          <div className="text-center py-12">
            <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Risk Management</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Risk assessment and treatment interface coming soon
            </p>
          </div>
        )}

        {activeTab === 'compliance' && (
          <div className="text-center py-12">
            <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Compliance Management</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Detailed compliance tracking interface coming soon
            </p>
          </div>
        )}

        {activeTab === 'audits' && (
          <div className="text-center py-12">
            <Eye className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Audit Management</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Audit planning and tracking interface coming soon
            </p>
          </div>
        )}
      </div>
    </ToolTemplate>
  );
};

export default GrcDashboard;