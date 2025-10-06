import React, { useState } from 'react';
import ToolTemplate from './ToolTemplate';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { 
  Zap, 
  Play, 
  Pause, 
  Settings, 
  Activity, 
  Clock,
  CheckCircle,
  AlertTriangle,
  Plus,
  RefreshCw,
  BarChart3,
  Target,
  Users,
  Shield,
  Bell,
  Calendar,
  GitBranch,
  Database,
  Network,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';

const WorkflowOrchestrator = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [workflows, setWorkflows] = useState([
    {
      id: 1,
      name: 'Automated Incident Response',
      status: 'active',
      triggers: 3,
      actions: 8,
      lastRun: '2 hours ago',
      successRate: 95,
      category: 'Incident Response'
    },
    {
      id: 2,
      name: 'Vulnerability Remediation',
      status: 'paused',
      triggers: 2,
      actions: 12,
      lastRun: '1 day ago',
      successRate: 88,
      category: 'Vulnerability Management'
    },
    {
      id: 3,
      name: 'Compliance Monitoring',
      status: 'active',
      triggers: 5,
      actions: 15,
      lastRun: '30 minutes ago',
      successRate: 92,
      category: 'Compliance'
    }
  ]);

  const [metrics, setMetrics] = useState({
    totalWorkflows: 12,
    activeWorkflows: 8,
    totalExecutions: 1547,
    avgExecutionTime: 23.5,
    successRate: 94.2,
    timeSaved: 127.5
  });

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Workflows</p>
                <p className="text-3xl font-bold text-blue-600">{metrics.activeWorkflows}</p>
                <p className="text-xs text-gray-500 mt-1">of {metrics.totalWorkflows} total</p>
              </div>
              <Zap className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Success Rate</p>
                <p className="text-3xl font-bold text-green-600">{metrics.successRate}%</p>
                <p className="text-xs text-gray-500 mt-1">Last 30 days</p>
              </div>
              <Target className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Time Saved</p>
                <p className="text-3xl font-bold text-purple-600">{metrics.timeSaved}h</p>
                <p className="text-xs text-gray-500 mt-1">This month</p>
              </div>
              <Clock className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Workflow Executions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Activity className="h-5 w-5 mr-2 text-orange-600" />
            Recent Workflow Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {workflows.map(workflow => (
              <div key={workflow.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${
                    workflow.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
                  }`}></div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">{workflow.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {workflow.triggers} triggers • {workflow.actions} actions • {workflow.category}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{workflow.successRate}%</div>
                    <div className="text-xs text-gray-500">Last run: {workflow.lastRun}</div>
                  </div>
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
      title="Workflow Orchestrator"
      description="Automate security operations and incident response with intelligent workflows"
      icon={<Zap className="h-8 w-8 text-purple-600" />}
      toolId="workflow-orchestrator"
    >
      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-6">
        <nav className="flex space-x-8 px-6" aria-label="Tabs">
          {[
            { id: 'overview', name: 'Overview', icon: BarChart3 },
            { id: 'workflows', name: 'Workflows', icon: GitBranch },
            { id: 'templates', name: 'Templates', icon: Target },
            { id: 'analytics', name: 'Analytics', icon: Activity }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 inline-flex items-center space-x-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-purple-500 text-purple-600 dark:text-purple-400'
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
        
        {activeTab === 'workflows' && (
          <div className="text-center py-12">
            <GitBranch className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Workflow Management</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Advanced workflow management interface coming soon
            </p>
          </div>
        )}

        {activeTab === 'templates' && (
          <div className="text-center py-12">
            <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Workflow Templates</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Pre-built workflow templates coming soon
            </p>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="text-center py-12">
            <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Workflow Analytics</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Detailed analytics dashboard coming soon
            </p>
          </div>
        )}
      </div>
    </ToolTemplate>
  );
};

export default WorkflowOrchestrator;