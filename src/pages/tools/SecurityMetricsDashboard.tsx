import React, { useState } from 'react';
import ToolTemplate from './ToolTemplate';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { 
  BarChart3, 
  TrendingUp, 
  Target, 
  Shield, 
  AlertTriangle,
  Activity,
  Users,
  Clock,
  DollarSign,
  Award,
  Download,
  RefreshCw,
  Filter,
  Calendar,
  Eye,
  Settings
} from 'lucide-react';

const SecurityMetricsDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('30d');

  const executiveMetrics = {
    securityPosture: 87,
    incidentResponse: 23,
    riskReduction: 34,
    complianceScore: 92,
    budgetUtilization: 78,
    teamEfficiency: 89
  };

  const kpiTrends = [
    { metric: 'Security Posture', current: 87, previous: 82, trend: 'up' },
    { metric: 'Mean Time to Respond', current: 23, previous: 31, trend: 'down', unit: 'min' },
    { metric: 'Risk Score', current: 34, previous: 42, trend: 'down' },
    { metric: 'Compliance Score', current: 92, previous: 89, trend: 'up' },
    { metric: 'Budget Efficiency', current: 78, previous: 73, trend: 'up' },
    { metric: 'Team Productivity', current: 89, previous: 85, trend: 'up' }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Executive KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Security Posture</p>
                <p className="text-3xl font-bold text-blue-600">{executiveMetrics.securityPosture}%</p>
                <p className="text-xs text-green-600 mt-1">↑ 5% this quarter</p>
              </div>
              <Shield className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Mean Time to Respond</p>
                <p className="text-3xl font-bold text-orange-600">{executiveMetrics.incidentResponse}m</p>
                <p className="text-xs text-green-600 mt-1">↓ 8min improvement</p>
              </div>
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Risk Reduction</p>
                <p className="text-3xl font-bold text-green-600">{executiveMetrics.riskReduction}%</p>
                <p className="text-xs text-green-600 mt-1">Year over year</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Compliance Score</p>
                <p className="text-3xl font-bold text-purple-600">{executiveMetrics.complianceScore}%</p>
                <p className="text-xs text-gray-500 mt-1">Across all frameworks</p>
              </div>
              <Award className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Budget Utilization</p>
                <p className="text-3xl font-bold text-yellow-600">{executiveMetrics.budgetUtilization}%</p>
                <p className="text-xs text-gray-500 mt-1">Security budget</p>
              </div>
              <DollarSign className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-indigo-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Team Efficiency</p>
                <p className="text-3xl font-bold text-indigo-600">{executiveMetrics.teamEfficiency}%</p>
                <p className="text-xs text-green-600 mt-1">↑ 4% this month</p>
              </div>
              <Users className="h-8 w-8 text-indigo-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* KPI Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
            Key Performance Indicators
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {kpiTrends.map((kpi, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-white">{kpi.metric}</h4>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      {kpi.current}{kpi.unit || '%'}
                    </span>
                    <span className="text-sm text-gray-500">
                      vs {kpi.previous}{kpi.unit || '%'} last period
                    </span>
                  </div>
                </div>
                <div className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  kpi.trend === 'up' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                    : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                }`}>
                  {kpi.trend === 'up' ? '↗' : '↙'} 
                  {Math.abs(kpi.current - kpi.previous)}{kpi.unit || '%'}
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
      title="Security Metrics Dashboard"
      description="Executive-level security KPIs and performance metrics"
      icon={<BarChart3 className="h-8 w-8 text-green-600" />}
      toolId="security-metrics-dashboard"
    >
      {/* Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
          </select>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-6">
        <nav className="flex space-x-8 px-6" aria-label="Tabs">
          {[
            { id: 'overview', name: 'Executive Overview', icon: BarChart3 },
            { id: 'operational', name: 'Operational Metrics', icon: Activity },
            { id: 'financial', name: 'Financial Metrics', icon: DollarSign },
            { id: 'benchmarks', name: 'Industry Benchmarks', icon: Target }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 inline-flex items-center space-x-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-green-500 text-green-600 dark:text-green-400'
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
        
        {activeTab === 'operational' && (
          <div className="text-center py-12">
            <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Operational Metrics</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Detailed operational metrics dashboard coming soon
            </p>
          </div>
        )}

        {activeTab === 'financial' && (
          <div className="text-center py-12">
            <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Financial Metrics</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Security ROI and financial metrics coming soon
            </p>
          </div>
        )}

        {activeTab === 'benchmarks' && (
          <div className="text-center py-12">
            <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Industry Benchmarks</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Industry comparison and benchmarking coming soon
            </p>
          </div>
        )}
      </div>
    </ToolTemplate>
  );
};

export default SecurityMetricsDashboard;