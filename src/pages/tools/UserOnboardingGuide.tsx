import React, { useState } from 'react';
import { Clock, Download, Calendar, CheckCircle, User, Shield, BarChart3, Settings, Target, Award, ArrowRight, BookOpen, Users, Zap } from 'lucide-react';
import ToolTemplate from './ToolTemplate';
import { generateOnboardingGuidePdf } from '../../utils/generatePdf';

const UserOnboardingGuide = () => {
  const [selectedRole, setSelectedRole] = useState('analyst');
  const version = "1.0";
  const lastUpdated = "2024-12-20";
  const estimatedReadTime = "30 minutes";

  const roles = {
    admin: {
      title: "Administrator",
      icon: Settings,
      color: "purple",
      description: "Platform configuration and user management"
    },
    analyst: {
      title: "Security Analyst",
      icon: Shield,
      color: "blue",
      description: "Day-to-day security operations and assessments"
    },
    manager: {
      title: "Security Manager",
      icon: Users,
      color: "green",
      description: "Team oversight and strategic planning"
    },
    executive: {
      title: "Executive",
      icon: BarChart3,
      color: "orange",
      description: "High-level dashboards and risk reporting"
    }
  };

  const roleSpecificContent = {
    admin: {
      week1: [
        "Complete platform administrator training modules",
        "Configure organizational settings and branding",
        "Set up user accounts and role assignments",
        "Configure SSO/SAML integration",
        "Establish backup and retention policies"
      ],
      week2: [
        "Deploy first production integrations",
        "Configure API rate limits and quotas",
        "Set up monitoring and alerting",
        "Create custom roles if needed",
        "Document integration procedures"
      ],
      week3: [
        "Implement advanced workflows",
        "Configure compliance frameworks",
        "Set up automated reporting",
        "Optimize platform performance",
        "Conduct security review"
      ],
      week4: [
        "Plan platform expansion",
        "Review usage analytics",
        "Optimize license allocation",
        "Create disaster recovery procedures",
        "Schedule regular maintenance windows"
      ]
    },
    analyst: {
      week1: [
        "Complete analyst fundamentals training",
        "Navigate assessment templates",
        "Run first security assessment",
        "Review integration data flows",
        "Join analyst community forum"
      ],
      week2: [
        "Master workflow automation",
        "Create custom assessment queries",
        "Build first automated playbook",
        "Configure personal dashboards",
        "Complete intermediate training"
      ],
      week3: [
        "Optimize daily workflows",
        "Contribute to playbook library",
        "Lead assessment reviews",
        "Mentor new team members",
        "Identify process improvements"
      ],
      week4: [
        "Take ownership of key workflows",
        "Present findings to management",
        "Develop expertise in specific integrations",
        "Create team best practices",
        "Plan advanced certifications"
      ]
    },
    manager: {
      week1: [
        "Review platform capabilities overview",
        "Access team performance dashboards",
        "Understand reporting features",
        "Meet with platform administrator",
        "Define team KPIs"
      ],
      week2: [
        "Configure management dashboards",
        "Set up automated reports",
        "Review compliance status",
        "Establish team workflows",
        "Create escalation procedures"
      ],
      week3: [
        "Analyze team productivity metrics",
        "Optimize resource allocation",
        "Review risk trends",
        "Conduct team training sessions",
        "Refine operational procedures"
      ],
      week4: [
        "Present monthly security posture",
        "Plan strategic initiatives",
        "Justify tool investments",
        "Develop team roadmap",
        "Schedule executive briefings"
      ]
    },
    executive: {
      week1: [
        "Executive platform overview session",
        "Access executive dashboard",
        "Review risk scoring methodology",
        "Understand compliance status",
        "Schedule regular briefings"
      ],
      week2: [
        "Customize executive views",
        "Set up mobile access",
        "Configure alert thresholds",
        "Review first monthly report",
        "Define success metrics"
      ],
      week3: [
        "Deep dive into risk areas",
        "Review ROI metrics",
        "Assess compliance posture",
        "Plan board presentation",
        "Set strategic priorities"
      ],
      week4: [
        "Conduct quarterly review",
        "Approve expansion plans",
        "Review budget allocation",
        "Set next quarter goals",
        "Communicate vision to teams"
      ]
    }
  };

  const handleDownloadPdf = () => {
    const roleTitle = roles[selectedRole]?.title || 'Security Professional';
    generateOnboardingGuidePdf(
      'CyberCaution User Onboarding Guide',
      version,
      lastUpdated,
      estimatedReadTime,
      roleTitle
    );
  };

  return (
    <ToolTemplate
      title="CyberCaution User Onboarding Guide"
      description="Your 30-day journey to CyberCaution mastery"
      icon={<BookOpen className="w-8 h-8 text-blue-600" />}
      toolId="guide-user-onboarding-001"
      showConnectionStatus={false}
      isLoading={false}
      error={null}
    >
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        {/* Guide Header */}
        <div className="mb-8 border-b border-gray-200 dark:border-gray-700 pb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                A comprehensive onboarding program to help you maximize the value of CyberCaution
              </p>
            </div>
            <button 
              onClick={handleDownloadPdf}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </button>
          </div>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {estimatedReadTime}
            </span>
            <span>Version {version}</span>
            <span>Last Updated: {lastUpdated}</span>
          </div>
          
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm">
              NIST CSF
            </span>
            <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-sm">
              ISO 27001
            </span>
            <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm">
              Onboarding
            </span>
            <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded-full text-sm">
              Training
            </span>
          </div>
        </div>

        {/* Platform Context */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-l-4 border-blue-600 p-6 mb-8 rounded-r-lg">
          <div className="flex items-start">
            <Shield className="h-6 w-6 text-blue-600 dark:text-blue-400 mt-1 mr-3 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
                Welcome to CyberCaution
              </h3>
              <p className="text-blue-800 dark:text-blue-200">
                CyberCaution orchestrates and enhances your existing security infrastructure. This guide provides 
                a structured 30-day onboarding plan tailored to your role, ensuring you maximize the platform's 
                capabilities while working seamlessly with your current security tools.
              </p>
            </div>
          </div>
        </div>

        {/* Table of Contents */}
        <div className="mb-8 bg-gray-50 dark:bg-gray-900/50 p-6 rounded-lg">
          <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Table of Contents</h2>
          <nav className="space-y-2">
            <a href="#getting-started" className="block text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
              1. Getting Started with CyberCaution
            </a>
            <a href="#role-selection" className="block text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
              2. Choose Your Role-Based Path
            </a>
            <a href="#week-1" className="block text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
              3. Week 1: Foundation Building (Days 1-7)
            </a>
            <a href="#week-2" className="block text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
              4. Week 2: Core Competencies (Days 8-14)
            </a>
            <a href="#week-3" className="block text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
              5. Week 3: Advanced Features (Days 15-21)
            </a>
            <a href="#week-4" className="block text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
              6. Week 4: Mastery & Optimization (Days 22-30)
            </a>
            <a href="#milestones" className="block text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
              7. Key Milestones & Success Metrics
            </a>
            <a href="#resources" className="block text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
              8. Resources & Support
            </a>
          </nav>
        </div>

        {/* Section 1: Getting Started */}
        <section id="getting-started" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
            <span className="text-blue-600 dark:text-blue-400">1.</span> Getting Started with CyberCaution
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-gray-900 dark:text-white">
                <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Day 1 Essentials
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">Complete initial login and 2FA setup</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">Review platform overview video (15 min)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">Navigate main dashboard areas</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">Identify your primary role</span>
                </li>
              </ul>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-gray-900 dark:text-white">
                <Target className="w-5 h-5 text-green-600 dark:text-green-400" />
                30-Day Goals
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">Master core platform features</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">Integrate at least 3 security tools</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">Run comprehensive assessments</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">Automate one key workflow</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 dark:border-yellow-600 p-4 rounded">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              <strong>Important:</strong> Your onboarding experience is customized based on your role. 
              Select your primary role below to see your personalized 30-day plan.
            </p>
          </div>
        </section>

        {/* Section 2: Role Selection */}
        <section id="role-selection" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
            <span className="text-blue-600 dark:text-blue-400">2.</span> Choose Your Role-Based Path
          </h2>

          <p className="mb-6 text-gray-700 dark:text-gray-300">
            Select your primary role to view customized onboarding activities and milestones:
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {Object.entries(roles).map(([key, role]) => {
              const Icon = role.icon;
              const isSelected = selectedRole === key;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedRole(key)}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    isSelected 
                      ? `border-${role.color}-500 bg-${role.color}-50 dark:bg-${role.color}-900/20` 
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      isSelected ? `bg-${role.color}-100 dark:bg-${role.color}-900/30` : 'bg-gray-100 dark:bg-gray-700'
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        isSelected ? `text-${role.color}-600 dark:text-${role.color}-400` : 'text-gray-600 dark:text-gray-400'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{role.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{role.description}</p>
                    </div>
                    {isSelected && (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>Selected Role:</strong> {roles[selectedRole].title}
            </p>
            <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
              The following sections will display onboarding activities specific to your role.
            </p>
          </div>
        </section>

        {/* Week 1 */}
        <section id="week-1" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
            <span className="text-blue-600 dark:text-blue-400">3.</span> Week 1: Foundation Building (Days 1-7)
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-6 rounded-lg mb-6">
            <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">Week 1 Objectives</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Establish a solid foundation by understanding CyberCaution's core concepts, 
              navigation, and how it enhances your existing security infrastructure.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-gray-900 dark:text-white">
                <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                All Users - Core Activities
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-gray-900 dark:text-white">Days 1-3: Platform Basics</h4>
                  <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                    <li>✓ Complete welcome orientation</li>
                    <li>✓ Set up user profile and preferences</li>
                    <li>✓ Explore dashboard navigation</li>
                    <li>✓ Understand integration architecture</li>
                  </ul>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-gray-900 dark:text-white">Days 4-7: First Integration</h4>
                  <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                    <li>✓ Connect your first security tool</li>
                    <li>✓ Verify data flow and quality</li>
                    <li>✓ Run basic connectivity tests</li>
                    <li>✓ Review integration best practices</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-gray-900 dark:text-white">
                <User className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                Role-Specific Activities: {roles[selectedRole].title}
              </h3>
              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                <ul className="space-y-2">
                  {roleSpecificContent[selectedRole].week1.map((activity, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-6 h-6 bg-purple-200 dark:bg-purple-800/50 rounded-full flex items-center justify-center text-xs font-semibold text-gray-900 dark:text-white">
                        {index + 1}
                      </div>
                      <span className="text-sm text-gray-700 dark:text-gray-300">{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-blue-100 dark:bg-blue-900/20 p-4 rounded-lg">
              <h4 className="font-medium mb-2 flex items-center gap-2 text-gray-900 dark:text-white">
                <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Week 1 Milestone
              </h4>
              <p className="text-sm text-blue-800 dark:text-blue-200">
                Successfully integrate your first security tool and run a basic assessment 
                to verify data collection and platform functionality.
              </p>
            </div>
          </div>
        </section>

        {/* Week 2 */}
        <section id="week-2" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
            <span className="text-blue-600 dark:text-blue-400">4.</span> Week 2: Core Competencies (Days 8-14)
          </h2>

          <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-6 rounded-lg mb-6">
            <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">Week 2 Objectives</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Develop proficiency in core CyberCaution features, expand integrations, 
              and begin leveraging automation capabilities.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-gray-900 dark:text-white">
                <Zap className="w-5 h-5 text-green-600 dark:text-green-400" />
                All Users - Core Activities
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-gray-900 dark:text-white">Days 8-10: Expand Integrations</h4>
                  <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                    <li>✓ Add 2-3 additional tool integrations</li>
                    <li>✓ Configure data normalization rules</li>
                    <li>✓ Set up cross-platform correlations</li>
                    <li>✓ Test integration reliability</li>
                  </ul>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-gray-900 dark:text-white">Days 11-14: Workflow Basics</h4>
                  <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                    <li>✓ Explore workflow designer</li>
                    <li>✓ Create first automated workflow</li>
                    <li>✓ Configure notification rules</li>
                    <li>✓ Test workflow execution</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-gray-900 dark:text-white">
                <User className="w-5 h-5 text-green-600 dark:text-green-400" />
                Role-Specific Activities: {roles[selectedRole].title}
              </h3>
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                <ul className="space-y-2">
                  {roleSpecificContent[selectedRole].week2.map((activity, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-6 h-6 bg-green-200 dark:bg-green-800/50 rounded-full flex items-center justify-center text-xs font-semibold text-gray-900 dark:text-white">
                        {index + 1}
                      </div>
                      <span className="text-sm text-gray-700 dark:text-gray-300">{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-green-100 dark:bg-green-900/20 p-4 rounded-lg">
              <h4 className="font-medium mb-2 flex items-center gap-2 text-gray-900 dark:text-white">
                <Award className="w-5 h-5 text-green-600 dark:text-green-400" />
                Week 2 Milestone
              </h4>
              <p className="text-sm text-green-800 dark:text-green-200">
                Have at least 3 tools integrated and create your first automated workflow 
                that spans multiple security platforms.
              </p>
            </div>
          </div>
        </section>

        {/* Week 3 */}
        <section id="week-3" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
            <span className="text-blue-600 dark:text-blue-400">5.</span> Week 3: Advanced Features (Days 15-21)
          </h2>

          <div className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-6 rounded-lg mb-6">
            <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">Week 3 Objectives</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Master advanced CyberCaution capabilities, optimize workflows, and begin 
              contributing to organizational security improvements.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-gray-900 dark:text-white">
                <Settings className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                All Users - Advanced Features
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-gray-900 dark:text-white">Days 15-17: Analytics Mastery</h4>
                  <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                    <li>✓ Create custom dashboards</li>
                    <li>✓ Build advanced queries</li>
                    <li>✓ Configure trend analysis</li>
                    <li>✓ Set up predictive alerts</li>
                  </ul>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-gray-900 dark:text-white">Days 18-21: Governance Setup</h4>
                  <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                    <li>✓ Map compliance controls</li>
                    <li>✓ Configure policy templates</li>
                    <li>✓ Set up automated reporting</li>
                    <li>✓ Define risk metrics</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-gray-900 dark:text-white">
                <User className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                Role-Specific Activities: {roles[selectedRole].title}
              </h3>
              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                <ul className="space-y-2">
                  {roleSpecificContent[selectedRole].week3.map((activity, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-6 h-6 bg-purple-200 dark:bg-purple-800/50 rounded-full flex items-center justify-center text-xs font-semibold text-gray-900 dark:text-white">
                        {index + 1}
                      </div>
                      <span className="text-sm text-gray-700 dark:text-gray-300">{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-purple-100 dark:bg-purple-900/20 p-4 rounded-lg">
              <h4 className="font-medium mb-2 flex items-center gap-2 text-gray-900 dark:text-white">
                <Award className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                Week 3 Milestone
              </h4>
              <p className="text-sm text-purple-800 dark:text-purple-200">
                Demonstrate proficiency with advanced features by creating custom dashboards 
                and implementing at least one complex automated workflow.
              </p>
            </div>
          </div>
        </section>

        {/* Week 4 */}
        <section id="week-4" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
            <span className="text-blue-600 dark:text-blue-400">6.</span> Week 4: Mastery & Optimization (Days 22-30)
          </h2>

          <div className="bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-6 rounded-lg mb-6">
            <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">Week 4 Objectives</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Achieve platform mastery, optimize your workflows, and establish yourself 
              as a CyberCaution power user within your organization.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-gray-900 dark:text-white">
                <Target className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                All Users - Optimization Focus
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-gray-900 dark:text-white">Days 22-25: Performance Tuning</h4>
                  <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                    <li>✓ Optimize integration performance</li>
                    <li>✓ Refine workflow efficiency</li>
                    <li>✓ Reduce false positives</li>
                    <li>✓ Streamline alert handling</li>
                  </ul>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-gray-900 dark:text-white">Days 26-30: Value Realization</h4>
                  <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
                    <li>✓ Measure time savings</li>
                    <li>✓ Document best practices</li>
                    <li>✓ Share success stories</li>
                    <li>✓ Plan future enhancements</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-gray-900 dark:text-white">
                <User className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                Role-Specific Activities: {roles[selectedRole].title}
              </h3>
              <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
                <ul className="space-y-2">
                  {roleSpecificContent[selectedRole].week4.map((activity, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-6 h-6 bg-orange-200 dark:bg-orange-800/50 rounded-full flex items-center justify-center text-xs font-semibold text-gray-900 dark:text-white">
                        {index + 1}
                      </div>
                      <span className="text-sm text-gray-700 dark:text-gray-300">{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-orange-100 dark:bg-orange-900/20 p-4 rounded-lg">
              <h4 className="font-medium mb-2 flex items-center gap-2 text-gray-900 dark:text-white">
                <Award className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                Week 4 Milestone
              </h4>
              <p className="text-sm text-orange-800 dark:text-orange-200">
                Complete your 30-day journey as a certified CyberCaution power user, 
                ready to drive security excellence in your organization.
              </p>
            </div>
          </div>
        </section>

        {/* Milestones */}
        <section id="milestones" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
            <span className="text-blue-600 dark:text-blue-400">7.</span> Key Milestones & Success Metrics
          </h2>

          <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 p-6 rounded-lg mb-6">
            <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-white">30-Day Success Checklist</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3 text-gray-900 dark:text-white">Technical Milestones</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Integrated 3+ security tools</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Created 5+ automated workflows</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Configured custom dashboards</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Run comprehensive assessments</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-medium mb-3 text-gray-900 dark:text-white">Business Value Milestones</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Reduced manual tasks by 40%</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Improved alert response time</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Enhanced compliance visibility</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Unified security operations</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">Week 1</div>
              <p className="text-sm text-gray-700 dark:text-gray-300">Foundation Complete</p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Platform basics mastered</p>
            </div>
            <div className="text-center p-6 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">Week 2-3</div>
              <p className="text-sm text-gray-700 dark:text-gray-300">Core Proficiency</p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Automation & analytics active</p>
            </div>
            <div className="text-center p-6 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">Week 4</div>
              <p className="text-sm text-gray-700 dark:text-gray-300">Power User Status</p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Driving security excellence</p>
            </div>
          </div>
        </section>

        {/* Resources */}
        <section id="resources" className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
            <span className="text-blue-600 dark:text-blue-400">8.</span> Resources & Support
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
                <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Learning Resources
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/resources" className="text-blue-600 dark:text-blue-400 hover:underline">
                    → Video Tutorial Library
                  </a>
                </li>
                <li>
                  <a href="/resources" className="text-blue-600 dark:text-blue-400 hover:underline">
                    → Integration Guides
                  </a>
                </li>
                <li>
                  <a href="/resources" className="text-blue-600 dark:text-blue-400 hover:underline">
                    → Best Practices Documentation
                  </a>
                </li>
                <li>
                  <a href="/resources" className="text-blue-600 dark:text-blue-400 hover:underline">
                    → Monthly Webinar Series
                  </a>
                </li>
              </ul>
            </div>

            <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
                <Users className="w-5 h-5 text-green-600 dark:text-green-400" />
                Support Channels
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/support" className="text-blue-600 dark:text-blue-400 hover:underline">
                    → 24/7 Support Portal
                  </a>
                </li>
                <li>
                  <a href="/resources" className="text-blue-600 dark:text-blue-400 hover:underline">
                    → Community Forum
                  </a>
                </li>
                <li>
                  <a href="/resources" className="text-blue-600 dark:text-blue-400 hover:underline">
                    → Slack User Group
                  </a>
                </li>
                <li>
                  <a href="/resources" className="text-blue-600 dark:text-blue-400 hover:underline">
                    → Office Hours Calendar
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-700 text-white p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Ready to Continue Your Journey?</h3>
            <p className="mb-6">
              Congratulations on completing your 30-day onboarding! You're now equipped to leverage 
              CyberCaution's full potential in orchestrating and enhancing your security operations.
            </p>
            <div className="flex flex-wrap gap-4">
              <button disabled className="inline-flex items-center gap-2 bg-gray-400 text-gray-600 px-6 py-3 rounded-lg font-medium cursor-not-allowed">
                <Award className="w-5 h-5" />
                Get Certified (Coming Soon)
              </button>
              <button disabled className="inline-flex items-center gap-2 bg-gray-400 text-gray-600 px-6 py-3 rounded-lg font-medium cursor-not-allowed">
                <ArrowRight className="w-5 h-5" />
                Advanced Training (Coming Soon)
              </button>
            </div>
          </div>
        </section>

        {/* Related Resources */}
        <div className="pt-8 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Related Resources</h3>
          <div className="space-y-2">
            <a href="#" className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline">
              <ArrowRight className="w-4 h-4" />
              Quick Start Guide (15-minute setup)
            </a>
            <a href="#" className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline">
              <ArrowRight className="w-4 h-4" />
              Platform Overview & Architecture
            </a>
            <a href="#" className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline">
              <ArrowRight className="w-4 h-4" />
              Integration Best Practices Guide
            </a>
            <a href="#" className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline">
              <ArrowRight className="w-4 h-4" />
              Advanced Workflow Automation
            </a>
          </div>
        </div>
      </div>
    </ToolTemplate>
  );
};

export default UserOnboardingGuide;