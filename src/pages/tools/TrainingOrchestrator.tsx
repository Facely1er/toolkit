import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  Calendar,
  Award,
  Play,
  Pause,
  CheckCircle,
  Clock,
  Target,
  BarChart3,
  Shield,
  Bell,
  Settings,
  Filter,
  Download,
  ArrowRight,
  Info,
  X
} from 'lucide-react';
import ToolTemplate from './ToolTemplate';

interface Campaign {
  id: number;
  name: string;
  status: 'active' | 'scheduled' | 'completed';
  startDate: string;
  endDate: string;
  participants: number;
  completed: number;
  averageScore: number;
  modules: string[];
  trigger: string;
}

interface EventTrigger {
  id: number;
  type: string;
  trigger: string;
  action: string;
  lastTriggered: string;
  status: string;
}

interface ComplianceItem {
  regulation: string;
  required: number;
  completed: number;
  percentage: number;
}

const TrainingOrchestrator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showNewCampaignModal, setShowNewCampaignModal] = useState<boolean>(false);
  
  const [trainingMetrics, setTrainingMetrics] = useState({
    activeUsers: 1247,
    completionRate: 78,
    averageScore: 85,
    upcomingTrainings: 5
  });

  // Mock data for training campaigns
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    {
      id: 1,
      name: "Q1 2024 Security Awareness",
      status: "active",
      startDate: "2024-01-15",
      endDate: "2024-03-31",
      participants: 450,
      completed: 387,
      averageScore: 88,
      modules: ["Phishing Recognition", "Password Security", "Data Protection"],
      trigger: "Quarterly Schedule"
    },
    {
      id: 2,
      name: "Incident Response Training",
      status: "active",
      startDate: "2024-02-01",
      endDate: "2024-02-28",
      participants: 125,
      completed: 98,
      averageScore: 92,
      modules: ["Incident Identification", "Response Procedures", "Communication"],
      trigger: "Security Event - Data Breach Attempt"
    },
    {
      id: 3,
      name: "New Employee Onboarding",
      status: "scheduled",
      startDate: "2024-03-01",
      endDate: "2024-03-15",
      participants: 35,
      completed: 0,
      averageScore: 0,
      modules: ["Security Fundamentals", "Company Policies", "Tools & Systems"],
      trigger: "New Employee Hire"
    }
  ]);

  const eventTriggers: EventTrigger[] = [
    {
      id: 1,
      type: "Security Event",
      trigger: "Failed login attempts > 5",
      action: "Password Security Training",
      lastTriggered: "2024-02-15",
      status: "active"
    },
    {
      id: 2,
      type: "Policy Update",
      trigger: "Data Classification Policy Change",
      action: "Data Handling Training",
      lastTriggered: "2024-01-28",
      status: "active"
    },
    {
      id: 3,
      type: "Compliance",
      trigger: "Annual GDPR Training Due",
      action: "GDPR Compliance Training",
      lastTriggered: "2024-01-01",
      status: "active"
    },
    {
      id: 4,
      type: "Risk Assessment",
      trigger: "High Risk Score - Phishing",
      action: "Advanced Phishing Training",
      lastTriggered: "2024-02-20",
      status: "active"
    }
  ];

  const complianceStatus: ComplianceItem[] = [
    { regulation: "GDPR", required: 450, completed: 442, percentage: 98 },
    { regulation: "HIPAA", required: 125, completed: 118, percentage: 94 },
    { regulation: "PCI-DSS", required: 75, completed: 72, percentage: 96 },
    { regulation: "ISO 27001", required: 450, completed: 425, percentage: 94 }
  ];

  // Simulate loading data
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        // Data is already loaded as mock data
        setIsLoading(false);
      } catch (err) {
        setError('Failed to load training data');
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active Learners</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {trainingMetrics.activeUsers.toLocaleString()}
              </p>
              <p className="text-xs text-green-600 mt-2">+12% from last month</p>
            </div>
            <Users className="h-10 w-10 text-blue-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Completion Rate</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {trainingMetrics.completionRate}%
              </p>
              <p className="text-xs text-green-600 mt-2">Above target (75%)</p>
            </div>
            <TrendingUp className="h-10 w-10 text-green-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Average Score</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {trainingMetrics.averageScore}%
              </p>
              <p className="text-xs text-blue-600 mt-2">Industry avg: 80%</p>
            </div>
            <Award className="h-10 w-10 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Upcoming</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {trainingMetrics.upcomingTrainings}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">Scheduled trainings</p>
            </div>
            <Calendar className="h-10 w-10 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="text-sm text-gray-900 dark:text-white">
                87 employees completed Phishing Recognition training
              </span>
            </div>
            <span className="text-xs text-gray-500">2 hours ago</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="flex items-center space-x-3">
              <Bell className="h-5 w-5 text-blue-600" />
              <span className="text-sm text-gray-900 dark:text-white">
                New training triggered: Password Security (Failed login threshold)
              </span>
            </div>
            <span className="text-xs text-gray-500">5 hours ago</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <span className="text-sm text-gray-900 dark:text-white">
                25 employees have overdue GDPR compliance training
              </span>
            </div>
            <span className="text-xs text-gray-500">1 day ago</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCampaigns = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Training Campaigns</h2>
        <button
          onClick={() => setShowNewCampaignModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <BookOpen className="h-4 w-4" />
          <span>New Campaign</span>
        </button>
      </div>

      <div className="grid gap-6">
        {campaigns.map(campaign => (
          <div key={campaign.id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {campaign.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Triggered by: {campaign.trigger}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                campaign.status === 'active' 
                  ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                  : campaign.status === 'completed'
                  ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                  : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
              }`}>
                {campaign.status === 'active' ? 'Active' : 
                 campaign.status === 'completed' ? 'Completed' : 'Scheduled'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Participants</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {campaign.participants}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Completed</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {campaign.completed} ({Math.round(campaign.completed / campaign.participants * 100)}%)
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Average Score</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {campaign.averageScore}%
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Duration</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {campaign.startDate} - {campaign.endDate}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {campaign.modules.map((module, idx) => (
                  <span key={idx} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs text-gray-700 dark:text-gray-300">
                    {module}
                  </span>
                ))}
              </div>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1">
                <span>View Details</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* New Campaign Modal */}
      {showNewCampaignModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Create New Campaign
              </h3>
              <button
                onClick={() => setShowNewCampaignModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Campaign creation interface would be implemented here with forms for campaign details,
              module selection, participant targeting, and scheduling options.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowNewCampaignModal(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowNewCampaignModal(false)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Create Campaign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderTriggers = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Event Triggers</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
          <Settings className="h-4 w-4" />
          <span>Configure Trigger</span>
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Trigger Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Condition
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Training Action
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Last Triggered
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {eventTriggers.map(trigger => (
              <tr key={trigger.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <Shield className="h-5 w-5 text-gray-400 mr-2" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {trigger.type}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {trigger.trigger}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {trigger.action}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {trigger.lastTriggered}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                    {trigger.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Trigger Configuration Info */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
        <div className="flex">
          <Info className="h-5 w-5 text-blue-400 flex-shrink-0" />
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800 dark:text-blue-200">
              Automated Training Triggers
            </h3>
            <div className="mt-2 text-sm text-blue-700 dark:text-blue-300">
              <p>Training campaigns are automatically initiated based on:</p>
              <ul className="list-disc list-inside mt-1 space-y-1">
                <li>Security events and incidents from integrated SIEM/EDR tools</li>
                <li>Policy updates and changes in governance framework</li>
                <li>Compliance requirements and regulatory deadlines</li>
                <li>Risk assessment scores from CyberCaution assessments</li>
                <li>Employee onboarding and role changes from HR systems</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCompliance = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Compliance Reporting</h2>
        <div className="flex space-x-3">
          <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center space-x-2">
            <Filter className="h-4 w-4" />
            <span>Filter</span>
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Compliance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Compliance Status by Regulation
          </h3>
          <div className="space-y-4">
            {complianceStatus.map(item => (
              <div key={item.regulation}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {item.regulation}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {item.completed}/{item.required} ({item.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      item.percentage >= 95 ? 'bg-green-600' : 
                      item.percentage >= 80 ? 'bg-yellow-600' : 'bg-red-600'
                    }`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Training Completion Trends
          </h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-700 rounded">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Chart visualization would display completion trends over time
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Compliance Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Department Compliance Details
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Total Employees
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Trainings Complete
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Overdue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Compliance %
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                  Engineering
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                  125
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                  118
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 dark:text-red-400">
                  7
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-green-600">94.4%</span>
                </td>
              </tr>
              <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                  Sales
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                  87
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                  85
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 dark:text-red-400">
                  2
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-green-600">97.7%</span>
                </td>
              </tr>
              <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                  Finance
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                  45
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                  45
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 dark:text-green-400">
                  0
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-green-600">100%</span>
                </td>
              </tr>
              <tr className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                  HR
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                  32
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                  30
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 dark:text-red-400">
                  2
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-yellow-600">93.8%</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const tabContent: Record<string, JSX.Element> = {
    dashboard: renderDashboard(),
    campaigns: renderCampaigns(),
    triggers: renderTriggers(),
    compliance: renderCompliance()
  };

  return (
    <ToolTemplate
      title="Training Orchestrator"
      description="Automated security awareness training triggered by security events and policy changes"
      icon={<BookOpen className="h-8 w-8 text-green-600" />}
      toolId="training-orchestrator"
      isLoading={isLoading}
      error={error}
    >
      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-6">
        <nav className="flex space-x-8 px-6" aria-label="Tabs">
          {[
            { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
            { id: 'campaigns', name: 'Campaigns', icon: BookOpen },
            { id: 'triggers', name: 'Event Triggers', icon: Bell },
            { id: 'compliance', name: 'Compliance', icon: Shield }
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
        {tabContent[activeTab]}
      </div>
    </ToolTemplate>
  );
};

export default TrainingOrchestrator;