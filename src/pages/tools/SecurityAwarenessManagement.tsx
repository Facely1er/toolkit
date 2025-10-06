import React, { useState } from 'react';
import ToolTemplate from './ToolTemplate';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  Award, 
  TrendingUp,
  Activity,
  Target,
  Clock,
  CheckCircle,
  AlertTriangle,
  Plus,
  Eye,
  Download,
  RefreshCw,
  Filter,
  Search,
  Play,
  Pause,
  Calendar,
  Mail,
  Bell
} from 'lucide-react';

const SecurityAwarenessManagement = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const trainingMetrics = {
    totalUsers: 1247,
    completionRate: 87,
    averageScore: 84,
    activeCourses: 12,
    certificationsEarned: 156,
    phishingTestRate: 12.3
  };

  const trainingPrograms = [
    {
      id: 1,
      name: 'Security Fundamentals',
      enrolled: 1247,
      completed: 1089,
      avgScore: 87,
      duration: '45 min',
      status: 'active',
      mandatory: true
    },
    {
      id: 2,
      name: 'Phishing Awareness',
      enrolled: 1247,
      completed: 1156,
      avgScore: 91,
      duration: '30 min',
      status: 'active',
      mandatory: true
    },
    {
      id: 3,
      name: 'Data Protection & Privacy',
      enrolled: 847,
      completed: 623,
      avgScore: 82,
      duration: '60 min',
      status: 'active',
      mandatory: false
    },
    {
      id: 4,
      name: 'Incident Response Basics',
      enrolled: 234,
      completed: 198,
      avgScore: 88,
      duration: '40 min',
      status: 'active',
      mandatory: false
    }
  ];

  const departmentStats = [
    { name: 'Engineering', users: 234, completion: 92, avgScore: 86, phishingRate: 8.2 },
    { name: 'Sales', users: 187, completion: 84, avgScore: 81, phishingRate: 15.7 },
    { name: 'Marketing', users: 123, completion: 89, avgScore: 83, phishingRate: 11.4 },
    { name: 'Finance', users: 89, completion: 95, avgScore: 89, phishingRate: 6.8 },
    { name: 'HR', users: 56, completion: 91, avgScore: 87, phishingRate: 9.1 },
    { name: 'Operations', users: 178, completion: 78, avgScore: 79, phishingRate: 18.3 }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Training Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completion Rate</p>
                <p className="text-3xl font-bold text-green-600">{trainingMetrics.completionRate}%</p>
                <p className="text-xs text-green-600 mt-1">↑ 5% this quarter</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Average Score</p>
                <p className="text-3xl font-bold text-blue-600">{trainingMetrics.averageScore}%</p>
                <p className="text-xs text-blue-600 mt-1">Above industry avg</p>
              </div>
              <Award className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Phishing Click Rate</p>
                <p className="text-3xl font-bold text-orange-600">{trainingMetrics.phishingTestRate}%</p>
                <p className="text-xs text-green-600 mt-1">↓ 3.2% improvement</p>
              </div>
              <Target className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Training Programs */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <GraduationCap className="h-5 w-5 mr-2 text-purple-600" />
              Training Programs
            </CardTitle>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Program
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {trainingPrograms.map(program => (
              <div key={program.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="font-medium text-gray-900 dark:text-white">{program.name}</h4>
                    {program.mandatory && (
                      <span className="px-2 py-1 text-xs bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 rounded-full">
                        Mandatory
                      </span>
                    )}
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      program.status === 'active' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                    }`}>
                      {program.status}
                    </span>
                  </div>
                  <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
                    <span>Duration: {program.duration}</span>
                    <span>Enrolled: {program.enrolled}</span>
                    <span>Completed: {program.completed}</span>
                    <span>Avg Score: {program.avgScore}%</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${(program.completed / program.enrolled) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Department Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="h-5 w-5 mr-2 text-indigo-600" />
            Department Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 font-medium">Department</th>
                  <th className="text-left py-3 font-medium">Users</th>
                  <th className="text-left py-3 font-medium">Completion</th>
                  <th className="text-left py-3 font-medium">Avg Score</th>
                  <th className="text-left py-3 font-medium">Phishing Rate</th>
                </tr>
              </thead>
              <tbody>
                {departmentStats.map((dept, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-3 font-medium text-gray-900 dark:text-white">{dept.name}</td>
                    <td className="py-3 text-gray-600 dark:text-gray-400">{dept.users}</td>
                    <td className="py-3">
                      <span className={`font-medium ${
                        dept.completion >= 90 ? 'text-green-600' :
                        dept.completion >= 80 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {dept.completion}%
                      </span>
                    </td>
                    <td className="py-3 text-gray-600 dark:text-gray-400">{dept.avgScore}%</td>
                    <td className="py-3">
                      <span className={`font-medium ${
                        dept.phishingRate <= 10 ? 'text-green-600' :
                        dept.phishingRate <= 15 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {dept.phishingRate}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <ToolTemplate
      title="Security Awareness Management"
      description="Comprehensive security training and awareness program management"
      icon={<GraduationCap className="h-8 w-8 text-purple-600" />}
      toolId="security-awareness-management"
    >
      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-6">
        <nav className="flex space-x-8 px-6" aria-label="Tabs">
          {[
            { id: 'overview', name: 'Overview', icon: BarChart3 },
            { id: 'programs', name: 'Training Programs', icon: GraduationCap },
            { id: 'users', name: 'User Management', icon: Users },
            { id: 'analytics', name: 'Analytics', icon: TrendingUp },
            { id: 'certifications', name: 'Certifications', icon: Award }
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
        
        {activeTab === 'programs' && (
          <div className="text-center py-12">
            <GraduationCap className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Training Program Management</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Advanced training program management interface coming soon
            </p>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">User Management</h3>
            <p className="text-gray-600 dark:text-gray-400">
              User progress and management interface coming soon
            </p>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="text-center py-12">
            <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Training Analytics</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Advanced training analytics dashboard coming soon
            </p>
          </div>
        )}

        {activeTab === 'certifications' && (
          <div className="text-center py-12">
            <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Certification Management</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Certification tracking and management coming soon
            </p>
          </div>
        )}
      </div>
    </ToolTemplate>
  );
};

export default SecurityAwarenessManagement;