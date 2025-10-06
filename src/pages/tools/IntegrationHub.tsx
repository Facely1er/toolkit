import React, { useState } from 'react';
import ToolTemplate from './ToolTemplate';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { 
  Link2, 
  Plug, 
  Settings, 
  Activity, 
  CheckCircle, 
  AlertTriangle,
  Plus,
  Search,
  Filter,
  Zap,
  Cloud,
  Database,
  Shield,
  BarChart3,
  RefreshCw
} from 'lucide-react';

const IntegrationHub = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');

  const integrationCategories = [
    {
      id: 'siem',
      name: 'SIEM Platforms',
      description: 'Security Information and Event Management',
      icon: Shield,
      color: 'blue',
      integrations: [
        { name: 'Splunk', status: 'available', difficulty: 'medium' },
        { name: 'IBM QRadar', status: 'available', difficulty: 'advanced' },
        { name: 'Microsoft Sentinel', status: 'coming-soon', difficulty: 'medium' },
        { name: 'Elastic Security', status: 'available', difficulty: 'intermediate' }
      ]
    },
    {
      id: 'vulnerability',
      name: 'Vulnerability Management',
      description: 'Vulnerability scanning and management tools',
      icon: AlertTriangle,
      color: 'orange',
      integrations: [
        { name: 'Nessus', status: 'available', difficulty: 'easy' },
        { name: 'Qualys', status: 'available', difficulty: 'medium' },
        { name: 'Rapid7', status: 'coming-soon', difficulty: 'medium' },
        { name: 'OpenVAS', status: 'available', difficulty: 'advanced' }
      ]
    },
    {
      id: 'cloud',
      name: 'Cloud Security',
      description: 'Cloud security and compliance tools',
      icon: Cloud,
      color: 'purple',
      integrations: [
        { name: 'AWS Security Hub', status: 'available', difficulty: 'advanced' },
        { name: 'Azure Security Center', status: 'coming-soon', difficulty: 'advanced' },
        { name: 'Google Cloud Security', status: 'planned', difficulty: 'advanced' },
        { name: 'Prisma Cloud', status: 'available', difficulty: 'medium' }
      ]
    },
    {
      id: 'identity',
      name: 'Identity & Access',
      description: 'Identity and access management systems',
      icon: Database,
      color: 'green',
      integrations: [
        { name: 'Active Directory', status: 'available', difficulty: 'medium' },
        { name: 'Okta', status: 'available', difficulty: 'easy' },
        { name: 'CyberArk', status: 'coming-soon', difficulty: 'advanced' },
        { name: 'Auth0', status: 'available', difficulty: 'easy' }
      ]
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'coming-soon': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'planned': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'intermediate': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'advanced': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Available Integrations</p>
                <p className="text-3xl font-bold text-blue-600">24</p>
              </div>
              <Plug className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Connections</p>
                <p className="text-3xl font-bold text-green-600">8</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Data Sync Rate</p>
                <p className="text-3xl font-bold text-orange-600">99.7%</p>
              </div>
              <Activity className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Health Score</p>
                <p className="text-3xl font-bold text-purple-600">94%</p>
              </div>
              <BarChart3 className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Integration Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {integrationCategories.map(category => (
          <Card key={category.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-${category.color}-100 dark:bg-${category.color}-900/30`}>
                  <category.icon className={`h-6 w-6 text-${category.color}-600 dark:text-${category.color}-400`} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{category.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{category.description}</p>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {category.integrations.map((integration, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center">
                        <Plug className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">{integration.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 text-xs rounded ${getDifficultyColor(integration.difficulty)}`}>
                        {integration.difficulty}
                      </span>
                      <span className={`px-2 py-1 text-xs rounded ${getStatusColor(integration.status)}`}>
                        {integration.status.replace('-', ' ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <ToolTemplate
      title="Integration Hub"
      description="Centralized management for all security tool integrations"
      icon={<Link2 className="h-8 w-8 text-blue-600" />}
      toolId="integration-hub"
    >
      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-6">
        <nav className="flex space-x-8 px-6" aria-label="Tabs">
          {[
            { id: 'overview', name: 'Overview', icon: BarChart3 },
            { id: 'connectors', name: 'Connectors', icon: Plug },
            { id: 'health', name: 'Health Monitoring', icon: Activity },
            { id: 'settings', name: 'Settings', icon: Settings }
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
        
        {activeTab === 'connectors' && (
          <div className="text-center py-12">
            <Plug className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Connector Management</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Advanced connector configuration interface coming soon
            </p>
          </div>
        )}

        {activeTab === 'health' && (
          <div className="text-center py-12">
            <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Health Monitoring</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Integration health monitoring dashboard coming soon
            </p>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="text-center py-12">
            <Settings className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Integration Settings</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Global integration settings interface coming soon
            </p>
          </div>
        )}
      </div>
    </ToolTemplate>
  );
};

export default IntegrationHub;