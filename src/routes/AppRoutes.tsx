import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import NotFound from '../pages/main/NotFound';

// Lazy load components for better performance
const ResourcesLanding = lazy(() => import('../pages/resources/ResourcesLanding'));
const ToolkitPage = lazy(() => import('../pages/main/ToolkitPage'));
const DocumentationHub = lazy(() => import('../pages/resources/DocumentationHub'));
const SecurityGuides = lazy(() => import('../pages/resources/SecurityGuides'));
const SupportPage = lazy(() => import('../pages/main/SupportPage'));

// Tool components
const AssetManager = lazy(() => import('../pages/tools/AssetManager'));
const Big5PolicyGenerator = lazy(() => import('../pages/tools/Big5PolicyGenerator'));
const SecurityScorecard = lazy(() => import('../pages/tools/SecurityScorecard'));
const BusinessImpactCalculator = lazy(() => import('../pages/tools/BusinessImpactCalculator'));
const IndustryThreatProfiler = lazy(() => import('../pages/tools/IndustryThreatProfiler'));
const ComplianceGapAnalyzer = lazy(() => import('../pages/tools/ComplianceGapAnalyzer'));
const IncidentResponsePlaybooks = lazy(() => import('../pages/tools/IncidentResponsePlaybooks'));
const ApiConnector = lazy(() => import('../pages/tools/ApiConnector'));
const IntegrationHub = lazy(() => import('../pages/tools/IntegrationHub'));
const SecurityWorkflowDesigner = lazy(() => import('../pages/tools/SecurityWorkflowDesigner'));
const WorkflowOrchestrator = lazy(() => import('../pages/tools/WorkflowOrchestrator'));
const GrcDashboard = lazy(() => import('../pages/tools/GrcDashboard'));
const SecurityMetricsDashboard = lazy(() => import('../pages/tools/SecurityMetricsDashboard'));
const RiskAssessmentPlatform = lazy(() => import('../pages/tools/RiskAssessmentPlatform'));
const SecurityAwarenessManagement = lazy(() => import('../pages/tools/SecurityAwarenessManagement'));
const BusinessContinuityManagement = lazy(() => import('../pages/tools/BusinessContinuityManagement'));
const VulnerabilityManagement = lazy(() => import('../pages/tools/VulnerabilityManagement'));
const TabletopExerciseGenerator = lazy(() => import('../pages/tools/TabletopExerciseGenerator'));
const UserOnboardingGuide = lazy(() => import('../pages/tools/UserOnboardingGuide'));
const PhishingSimulationPlatform = lazy(() => import('../pages/tools/PhishingSimulationPlatform'));
const TrainingOrchestrator = lazy(() => import('../pages/tools/TrainingOrchestrator'));
const DataNormalizationEngine = lazy(() => import('../pages/tools/DataNormalizationEngine'));
const SBOMAnalyzerPro = lazy(() => import('../pages/tools/SBOMAnalyzerPro'));
const CyberCautionRiskRadar = lazy(() => import('../pages/tools/CyberCautionRiskRadar'));
const CyberCautionThreatWeather = lazy(() => import('../pages/tools/CyberCautionThreatWeather'));

// Coming Soon Tools
const RansomwareAssessment = lazy(() => import('../pages/tools/RansomwareAssessment'));
const DarkWebMonitoring = lazy(() => import('../pages/tools/DarkWebMonitoring'));
const VendorAssessment = lazy(() => import('../pages/tools/VendorAssessment'));
const RecoveryTimeOptimizer = lazy(() => import('../pages/tools/RecoveryTimeOptimizer'));
const BackupValidation = lazy(() => import('../pages/tools/BackupValidation'));

interface AppRoutesProps {
  toggleDarkMode: () => void;
  darkMode: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const AppRoutes: React.FC<AppRoutesProps> = ({
  toggleDarkMode,
  darkMode,
  mobileMenuOpen,
  setMobileMenuOpen
}) => {
  return (
    <Suspense fallback={<LoadingSpinner size="lg" fullScreen message="Loading CyberCaution Resources..." />}>
      <Routes>
        <Route 
          path="/" 
          element={
            <MainLayout 
              mobileMenuOpen={mobileMenuOpen}
              setMobileMenuOpen={setMobileMenuOpen}
            />
          }
        >
          {/* Main routes - Resources as landing page */}
          <Route index element={<ResourcesLanding />} />
          <Route path="resources" element={<Navigate to="/" replace />} />
          <Route path="toolkit" element={<ToolkitPage />} />
          <Route path="documentation" element={<DocumentationHub />} />
          <Route path="guides" element={<SecurityGuides />} />
          <Route path="support" element={<SupportPage />} />

          {/* Tool routes */}
          <Route path="tools/asset-manager" element={<AssetManager />} />
          <Route path="tools/big5-policy-generator" element={<Big5PolicyGenerator />} />
          <Route path="tools/security-scorecard" element={<SecurityScorecard />} />
          <Route path="tools/business-impact-calculator" element={<BusinessImpactCalculator />} />
          <Route path="tools/industry-threat-profiler" element={<IndustryThreatProfiler />} />
          <Route path="tools/compliance-gap-analyzer" element={<ComplianceGapAnalyzer />} />
          <Route path="tools/incident-response-playbooks" element={<IncidentResponsePlaybooks />} />
          <Route path="tools/api-connector" element={<ApiConnector />} />
          <Route path="tools/integration-hub" element={<IntegrationHub />} />
          <Route path="tools/security-workflow-designer" element={<SecurityWorkflowDesigner />} />
          <Route path="tools/workflow-orchestrator" element={<WorkflowOrchestrator />} />
          <Route path="tools/grc-dashboard" element={<GrcDashboard />} />
          <Route path="tools/security-metrics-dashboard" element={<SecurityMetricsDashboard />} />
          <Route path="tools/risk-assessment-platform" element={<RiskAssessmentPlatform />} />
          <Route path="tools/security-awareness-management" element={<SecurityAwarenessManagement />} />
          <Route path="tools/business-continuity-management" element={<BusinessContinuityManagement />} />
          <Route path="tools/vulnerability-management" element={<VulnerabilityManagement />} />
          <Route path="tools/tabletop-exercise-generator" element={<TabletopExerciseGenerator />} />
          <Route path="tools/user-onboarding-guide" element={<UserOnboardingGuide />} />
          <Route path="tools/phishing-simulation-platform" element={<PhishingSimulationPlatform />} />
          <Route path="tools/training-orchestrator" element={<TrainingOrchestrator />} />
          <Route path="tools/data-normalization-engine" element={<DataNormalizationEngine />} />
          <Route path="tools/sbom-analyzer-pro" element={<SBOMAnalyzerPro />} />
          <Route path="tools/cybercaution-risk-radar" element={<CyberCautionRiskRadar />} />
          <Route path="tools/cybercaution-threat-weather" element={<CyberCautionThreatWeather />} />

          {/* Coming Soon Tools */}
          <Route path="tools/ransomware-assessment" element={<RansomwareAssessment />} />
          <Route path="tools/dark-web-monitoring" element={<DarkWebMonitoring />} />
          <Route path="tools/vendor-assessment" element={<VendorAssessment />} />
          <Route path="tools/recovery-time-optimizer" element={<RecoveryTimeOptimizer />} />
          <Route path="tools/backup-validation" element={<BackupValidation />} />

          {/* Catch all route */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;