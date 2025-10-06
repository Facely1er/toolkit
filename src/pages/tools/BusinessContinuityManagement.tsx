import React, { useState } from 'react';
import ToolTemplate from './ToolTemplate';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { 
  RefreshCw, 
  Shield, 
  Clock, 
  AlertTriangle, 
  CheckCircle,
  Activity,
  Building,
  Users,
  Target,
  BarChart3,
  Calendar,
  Phone,
  Download,
  Plus,
  Eye,
  Settings,
  Database,
  Network,
  Server
} from 'lucide-react';

const BusinessContinuityManagement = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const continuityMetrics = {
    rtoTarget: 4, // hours
    rpoTarget: 1, // hour
    plansCurrent: 15,
    plansTotal: 18,
    lastTestDate: '2024-11-15',
    averageRecoveryTime: 3.2,
    businessProcessesCovered: 89
  };

  const criticalProcesses = [
    {
      name: 'Customer Transaction Processing',
      rto: 2, // hours
      rpo: 0.5, // hours
      priority: 'Critical',
      lastTested: '2024-11-15',
      status: 'current',
      owner: 'IT Operations'
    },
    {
      name: 'Email and Communications',
      rto: 4,
      rpo: 1,
      priority: 'High',
      lastTested: '2024-10-20',
      status: 'current',
      owner: 'IT Infrastructure'
    },
    {
      name: 'Financial Reporting Systems',
      rto: 8,
      rpo: 2,
      priority: 'High',
      lastTested: '2024-09-18',
      status: 'needs-update',
      owner: 'Finance Team'
    },
    {
      name: 'Human Resources Systems',
      rto: 24,
      rpo: 4,
      priority: 'Medium',
      lastTested: '2024-08-22',
      status: 'needs-update',
      owner: 'HR Department'
    }
  ];

  const recoveryStrategies = [
    { type: 'Hot Site', processes: 8, cost: 'High', rto: '< 2 hours' },
    { type: 'Warm Site', processes: 6, cost: 'Medium', rto: '4-8 hours' },
    { type: 'Cold Site', processes: 4, cost: 'Low', rto: '24-48 hours' },
    { type: 'Cloud Recovery', processes: 12, cost: 'Medium', rto: '2-6 hours' }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      case 'High': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'Low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'current': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'needs-update': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300';
      case 'outdated': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* BC Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">RTO Target</p>
                <p className="text-3xl font-bold text-blue-600">{continuityMetrics.rtoTarget}h</p>
                <p className="text-xs text-gray-500 mt-1">Recovery Time Objective</p>
              </div>
              <Clock className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">RPO Target</p>
                <p className="text-3xl font-bold text-green-600">{continuityMetrics.rpoTarget}h</p>
                <p className="text-xs text-gray-500 mt-1">Recovery Point Objective</p>
              </div>
              <Database className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Plans Current</p>
                <p className="text-3xl font-bold text-purple-600">{continuityMetrics.plansCurrent}</p>
                <p className="text-xs text-gray-500 mt-1">of {continuityMetrics.plansTotal} total</p>
              </div>
              <CheckCircle className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Recovery Time</p>
                <p className="text-3xl font-bold text-orange-600">{continuityMetrics.averageRecoveryTime}h</p>
                <p className="text-xs text-green-600 mt-1">Within target</p>
              </div>
              <RefreshCw className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Critical Business Processes */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <Building className="h-5 w-5 mr-2 text-blue-600" />
              Critical Business Processes
            </CardTitle>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Process
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {criticalProcesses.map((process, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="font-medium text-gray-900 dark:text-white">{process.name}</h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(process.priority)}`}>
                      {process.priority}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(process.status)}`}>
                      {process.status === 'current' ? 'Current' : 'Needs Update'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
                    <span>RTO: {process.rto}h</span>
                    <span>RPO: {process.rpo}h</span>
                    <span>Owner: {process.owner}</span>
                    <span>Last Tested: {process.lastTested}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recovery Strategies */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <RefreshCw className="h-5 w-5 mr-2 text-green-600" />
            Recovery Strategies
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {recoveryStrategies.map((strategy, index) => (
              <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">{strategy.type}</h4>
                <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                  <div>Processes: {strategy.processes}</div>
                  <div>Cost: {strategy.cost}</div>
                  <div>RTO: {strategy.rto}</div>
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
      title="Business Continuity Management"
      description="Comprehensive business continuity and disaster recovery planning"
      icon={<RefreshCw className="h-8 w-8 text-green-600" />}
      toolId="business-continuity-management"
    >
      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-6">
        <nav className="flex space-x-8 px-6" aria-label="Tabs">
          {[
            { id: 'overview', name: 'Overview', icon: BarChart3 },
            { id: 'processes', name: 'Business Processes', icon: Building },
            { id: 'plans', name: 'Continuity Plans', icon: RefreshCw },
            { id: 'testing', name: 'Testing & Exercises', icon: Target },
            { id: 'recovery', name: 'Recovery Strategies', icon: Shield }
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
        
        {activeTab === 'processes' && (
          <div className="text-center py-12">
            <Building className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Business Process Management</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Business process mapping and dependency analysis coming soon
            </p>
          </div>
        )}

        {activeTab === 'plans' && (
          <div className="text-center py-12">
            <RefreshCw className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Continuity Plans</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Business continuity plan management interface coming soon
            </p>
          </div>
        )}

        {activeTab === 'testing' && (
          <div className="text-center py-12">
            <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Testing & Exercises</h3>
            <p className="text-gray-600 dark:text-gray-400">
              BC/DR testing and exercise management coming soon
            </p>
          </div>
        )}

        {activeTab === 'recovery' && (
          <div className="text-center py-12">
            <Shield className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Recovery Strategies</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Recovery strategy planning interface coming soon
            </p>
          </div>
        )}
      </div>
    </ToolTemplate>
  );
};

export default BusinessContinuityManagement;