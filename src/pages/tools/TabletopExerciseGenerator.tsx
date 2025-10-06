import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import ToolTemplate from './ToolTemplate';
import { 
  Gamepad2, 
  Users, 
  Clock, 
  Target, 
  Play, 
  Settings,
  FileText,
  Download,
  Plus,
  Edit,
  Trash2,
  AlertTriangle,
  Shield,
  CheckCircle,
  BarChart3
} from 'lucide-react';

const TabletopExerciseGenerator = () => {
  const [exercises, setExercises] = useState([]);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const exerciseTemplates = [
    {
      id: 'ransomware-response',
      title: 'Ransomware Incident Response',
      description: 'Test your team\'s response to a ransomware attack scenario',
      duration: '2-3 hours',
      participants: '8-12 people',
      difficulty: 'Intermediate',
      objectives: [
        'Test incident response procedures',
        'Evaluate communication protocols',
        'Assess decision-making under pressure',
        'Identify process gaps'
      ]
    },
    {
      id: 'data-breach',
      title: 'Data Breach Response',
      description: 'Simulate response to a significant data breach incident',
      duration: '3-4 hours',
      participants: '10-15 people',
      difficulty: 'Advanced',
      objectives: [
        'Test breach notification procedures',
        'Evaluate legal compliance',
        'Assess customer communication',
        'Review technical containment'
      ]
    },
    {
      id: 'supply-chain',
      title: 'Supply Chain Compromise',
      description: 'Respond to a compromised third-party vendor scenario',
      duration: '2-3 hours',
      participants: '6-10 people',
      difficulty: 'Advanced',
      objectives: [
        'Test vendor management procedures',
        'Evaluate supply chain controls',
        'Assess business continuity',
        'Review communication strategies'
      ]
    }
  ];

  const createNewExercise = () => {
    setIsCreating(true);
    // Simulate exercise creation
    setTimeout(() => {
      const newExercise = {
        id: Date.now(),
        title: 'Custom Tabletop Exercise',
        status: 'draft',
        created: new Date().toISOString(),
        participants: [],
        template: 'custom'
      };
      setExercises([newExercise, ...exercises]);
      setSelectedExercise(newExercise);
      setIsCreating(false);
    }, 1000);
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Key Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Team Readiness</p>
                <p className="text-2xl font-bold text-blue-600">85%</p>
                <p className="text-xs text-gray-500 mt-1">Average improvement</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Response Time</p>
                <p className="text-2xl font-bold text-green-600">-40%</p>
                <p className="text-xs text-gray-500 mt-1">Faster incident response</p>
              </div>
              <Clock className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Exercises Run</p>
                <p className="text-2xl font-bold text-purple-600">1,200+</p>
                <p className="text-xs text-gray-500 mt-1">Organizations trained</p>
              </div>
              <Target className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Exercise Templates */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Exercise Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exerciseTemplates.map(template => (
            <Card key={template.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {template.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {template.description}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-2 text-xs text-gray-500 dark:text-gray-400 mb-4">
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span className="font-medium">{template.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Participants:</span>
                    <span className="font-medium">{template.participants}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Difficulty:</span>
                    <span className={`font-medium ${
                      template.difficulty === 'Advanced' ? 'text-red-600' : 'text-yellow-600'
                    }`}>
                      {template.difficulty}
                    </span>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Objectives:</h4>
                  <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                    {template.objectives.slice(0, 3).map((objective, idx) => (
                      <li key={idx} className="flex items-start">
                        <Target className="w-3 h-3 mt-0.5 mr-2 flex-shrink-0" />
                        {objective}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button className="w-full" onClick={() => setSelectedExercise(template)}>
                  <Play className="w-4 h-4 mr-2" />
                  Use Template
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <ToolTemplate
      title="Tabletop Exercise Generator"
      description="Create and run realistic cybersecurity tabletop exercises for your team"
      icon={<Gamepad2 className="h-8 w-8 text-purple-600" />}
      toolId="tabletop-exercise-generator"
    >
      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-6">
        <nav className="flex space-x-8 px-6" aria-label="Tabs">
          {[
            { id: 'overview', name: 'Overview', icon: BarChart3 },
            { id: 'exercises', name: 'My Exercises', icon: Gamepad2 },
            { id: 'templates', name: 'Templates', icon: FileText },
            { id: 'reports', name: 'Reports', icon: BarChart3 }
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
        
        {activeTab === 'exercises' && (
          <div className="text-center py-12">
            <Gamepad2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No Exercises Created</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Create your first tabletop exercise to start training your team
            </p>
            <Button onClick={createNewExercise} disabled={isCreating}>
              <Plus className="w-4 h-4 mr-2" />
              {isCreating ? 'Creating...' : 'Create Exercise'}
            </Button>
          </div>
        )}

        {activeTab === 'templates' && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Exercise Templates</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Template management interface coming soon
            </p>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="text-center py-12">
            <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Exercise Reports</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Reporting dashboard coming soon
            </p>
          </div>
        )}
      </div>
    </ToolTemplate>
  );
};

export default TabletopExerciseGenerator;