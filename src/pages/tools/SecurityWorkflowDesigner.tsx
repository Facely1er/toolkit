import React, { useState } from 'react';
import ToolTemplate from './ToolTemplate';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { 
  GitBranch, 
  Play, 
  Square, 
  Circle, 
  Diamond, 
  Plus,
  Save,
  Download,
  Upload,
  Settings,
  Eye,
  Trash2,
  Copy,
  Zap,
  Activity,
  Target,
  BarChart3
} from 'lucide-react';

const SecurityWorkflowDesigner = () => {
  const [activeTab, setActiveTab] = useState('designer');
  const [selectedWorkflow, setSelectedWorkflow] = useState(null);

  const workflowTemplates = [
    {
      id: 'incident-response',
      name: 'Automated Incident Response',
      description: 'Automate initial incident response actions including containment and notification',
      category: 'Incident Response',
      complexity: 'Medium',
      steps: 8,
      estimatedTime: '2-5 minutes',
      triggers: ['SIEM Alert', 'Manual Trigger', 'API Call'],
      actions: ['Isolate Host', 'Notify Team', 'Create Ticket', 'Gather Evidence']
    },
    {
      id: 'vulnerability-management',
      name: 'Vulnerability Remediation',
      description: 'Automated workflow for vulnerability assessment and remediation tracking',
      category: 'Vulnerability Management',
      complexity: 'Advanced',
      steps: 12,
      estimatedTime: '5-10 minutes',
      triggers: ['Vulnerability Scan', 'CVE Alert', 'Scheduled Check'],
      actions: ['Assess Risk', 'Assign Owner', 'Track Progress', 'Verify Fix']
    },
    {
      id: 'compliance-check',
      name: 'Compliance Verification',
      description: 'Automated compliance checking and remediation workflow',
      category: 'Compliance',
      complexity: 'Medium',
      steps: 6,
      estimatedTime: '1-3 minutes',
      triggers: ['Schedule', 'Policy Change', 'Manual Check'],
      actions: ['Run Checks', 'Generate Report', 'Flag Issues', 'Notify Stakeholders']
    }
  ];

  const workflowComponents = [
    { type: 'trigger', name: 'Trigger', icon: Play, color: 'green' },
    { type: 'condition', name: 'Condition', icon: Diamond, color: 'yellow' },
    { type: 'action', name: 'Action', icon: Square, color: 'blue' },
    { type: 'notification', name: 'Notification', icon: Circle, color: 'purple' }
  ];

  const renderDesigner = () => (
    <div className="space-y-6">
      {/* Toolbar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Workflow Designer</h3>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline">
                  <Upload className="w-4 h-4 mr-2" />
                  Import
                </Button>
                <Button size="sm" variant="outline">
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </Button>
                <Button size="sm">
                  <Play className="w-4 h-4 mr-2" />
                  Test Run
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-12 gap-6">
        {/* Component Palette */}
        <div className="col-span-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Workflow Components</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {workflowComponents.map(component => (
                  <div
                    key={component.type}
                    className="flex items-center gap-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <component.icon className={`w-5 h-5 text-${component.color}-600`} />
                    <span className="font-medium text-gray-900 dark:text-white">{component.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Design Canvas */}
        <div className="col-span-9">
          <Card className="h-96">
            <CardContent className="p-6 h-full">
              <div className="w-full h-full border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <GitBranch className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    Visual Workflow Designer
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Drag and drop components to build your security workflows
                  </p>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Start Building
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );

  const renderTemplates = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Workflow Templates</h2>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Template
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workflowTemplates.map(template => (
          <Card key={template.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{template.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{template.description}</p>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Category:</span>
                  <span className="font-medium">{template.category}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Complexity:</span>
                  <span className={`px-2 py-1 text-xs rounded ${
                    template.complexity === 'Easy' ? 'bg-green-100 text-green-800' :
                    template.complexity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {template.complexity}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Steps:</span>
                  <span className="font-medium">{template.steps}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Runtime:</span>
                  <span className="font-medium">{template.estimatedTime}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" className="flex-1">
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button size="sm" variant="outline">
                  <Copy className="w-4 h-4 mr-2" />
                  Use Template
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <ToolTemplate
      title="Security Workflow Designer"
      description="Visual workflow builder for security automation and orchestration"
      icon={<GitBranch className="h-8 w-8 text-purple-600" />}
      toolId="security-workflow-designer"
    >
      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-6">
        <nav className="flex space-x-8 px-6" aria-label="Tabs">
          {[
            { id: 'designer', name: 'Visual Designer', icon: GitBranch },
            { id: 'templates', name: 'Templates', icon: Copy },
            { id: 'library', name: 'Workflow Library', icon: BarChart3 },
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
        {activeTab === 'designer' && renderDesigner()}
        {activeTab === 'templates' && renderTemplates()}
        
        {activeTab === 'library' && (
          <div className="text-center py-12">
            <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Workflow Library</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Shared workflow library interface coming soon
            </p>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="text-center py-12">
            <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Workflow Analytics</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Workflow performance analytics coming soon
            </p>
          </div>
        )}
      </div>
    </ToolTemplate>
  );
};

export default SecurityWorkflowDesigner;