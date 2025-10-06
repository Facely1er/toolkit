import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { 
  X, 
  Download, 
  BookOpen, 
  FileText, 
  Shield, 
  Users,
  Clock,
  Eye,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  Info,
  Target,
  Lock,
  Database,
  Settings,
  Award
} from 'lucide-react';

interface ContentViewerProps {
  isOpen: boolean;
  onClose: () => void;
  resource: {
    id: string;
    title: string;
    description: string;
    type: string;
    content?: string;
    downloadUrl?: string;
    readTime?: string;
    lastUpdated?: string;
    author?: string;
    tags?: string[];
  };
}

const ContentViewer: React.FC<ContentViewerProps> = ({ isOpen, onClose, resource }) => {
  const [currentSection, setCurrentSection] = useState(0);

  if (!isOpen) return null;

  const getResourceContent = (resourceId: string) => {
    const contents = {
      'nist-csf-guide': {
        sections: [
          {
            title: 'Introduction to NIST CSF 2.0',
            content: `
              <h2>NIST Cybersecurity Framework 2.0 Implementation Guide</h2>
              
              <h3>Overview</h3>
              <p>The NIST Cybersecurity Framework (CSF) 2.0, released in February 2024, provides a comprehensive approach to managing cybersecurity risk. This updated framework introduces the new "Govern" function and expanded guidance for implementation across all sectors.</p>
              
              <h3>Key Updates in CSF 2.0</h3>
              <ul>
                <li><strong>New Govern Function:</strong> Emphasizes governance and leadership in cybersecurity</li>
                <li><strong>Expanded Supply Chain Guidance:</strong> Enhanced focus on supply chain risk management</li>
                <li><strong>Improved Implementation Tiers:</strong> More granular maturity assessment</li>
                <li><strong>Enhanced Profiles:</strong> Better customization for specific use cases</li>
              </ul>
              
              <h3>The Six Core Functions</h3>
              <ol>
                <li><strong>Govern (GV):</strong> Establish and monitor the organization's cybersecurity risk management strategy</li>
                <li><strong>Identify (ID):</strong> Develop organizational understanding to manage cybersecurity risk</li>
                <li><strong>Protect (PR):</strong> Develop and implement appropriate safeguards</li>
                <li><strong>Detect (DE):</strong> Develop and implement activities to identify cybersecurity events</li>
                <li><strong>Respond (RS):</strong> Develop and implement appropriate incident response activities</li>
                <li><strong>Recover (RC):</strong> Develop and implement appropriate recovery activities</li>
              </ol>
            `
          },
          {
            title: 'Implementation Methodology',
            content: `
              <h2>Step-by-Step Implementation</h2>
              
              <h3>Phase 1: Assessment and Planning (Weeks 1-4)</h3>
              <p>Begin with a comprehensive assessment of your current cybersecurity posture against the CSF framework.</p>
              
              <h4>Key Activities:</h4>
              <ul>
                <li>Conduct initial CSF assessment using our assessment tool</li>
                <li>Identify critical business functions and information assets</li>
                <li>Map current security controls to CSF categories</li>
                <li>Define target profile and implementation priorities</li>
                <li>Secure executive sponsorship and resource allocation</li>
              </ul>
              
              <h3>Phase 2: Foundation Building (Weeks 5-12)</h3>
              <p>Establish the governance foundation and core protective measures.</p>
              
              <h4>Govern Function Implementation:</h4>
              <ul>
                <li>Establish cybersecurity governance structure</li>
                <li>Define roles and responsibilities</li>
                <li>Develop cybersecurity strategy and policies</li>
                <li>Implement risk management processes</li>
              </ul>
              
              <h4>Identify Function Implementation:</h4>
              <ul>
                <li>Complete asset inventory and classification</li>
                <li>Assess business environment and supply chain</li>
                <li>Conduct comprehensive risk assessment</li>
                <li>Develop risk management strategy</li>
              </ul>
            `
          },
          {
            title: 'Controls and Categories',
            content: `
              <h2>CSF 2.0 Categories and Subcategories</h2>
              
              <h3>Govern (GV) - 6 Categories</h3>
              <ul>
                <li><strong>GV.OC:</strong> Organizational Context</li>
                <li><strong>GV.RM:</strong> Risk Management Strategy</li>
                <li><strong>GV.RR:</strong> Roles, Responsibilities, and Authorities</li>
                <li><strong>GV.PO:</strong> Policy</li>
                <li><strong>GV.OV:</strong> Oversight</li>
                <li><strong>GV.SC:</strong> Supply Chain Risk Management</li>
              </ul>
              
              <h3>Identify (ID) - 6 Categories</h3>
              <ul>
                <li><strong>ID.AM:</strong> Asset Management</li>
                <li><strong>ID.BE:</strong> Business Environment</li>
                <li><strong>ID.GV:</strong> Governance (integrated into GV function)</li>
                <li><strong>ID.RA:</strong> Risk Assessment</li>
                <li><strong>ID.RM:</strong> Risk Management Strategy</li>
                <li><strong>ID.SC:</strong> Supply Chain Risk Management</li>
              </ul>
              
              <h3>Protect (PR) - 7 Categories</h3>
              <ul>
                <li><strong>PR.AC:</strong> Identity Management, Authentication and Access Control</li>
                <li><strong>PR.AT:</strong> Awareness and Training</li>
                <li><strong>PR.DS:</strong> Data Security</li>
                <li><strong>PR.IP:</strong> Information Protection Processes and Procedures</li>
                <li><strong>PR.MA:</strong> Maintenance</li>
                <li><strong>PR.PT:</strong> Protective Technology</li>
                <li><strong>PR.PS:</strong> Platform Security</li>
              </ul>
            `
          },
          {
            title: 'Implementation Examples',
            content: `
              <h2>Practical Implementation Examples</h2>
              
              <h3>Small Business Implementation</h3>
              <p>For organizations with 50-200 employees and limited cybersecurity resources:</p>
              
              <h4>Quick Wins (30-60 days):</h4>
              <ul>
                <li>Implement multi-factor authentication (PR.AC-7)</li>
                <li>Deploy endpoint protection on all devices (PR.PT-1)</li>
                <li>Establish data backup procedures (PR.IP-4)</li>
                <li>Conduct basic security awareness training (PR.AT-1)</li>
                <li>Implement basic access controls (PR.AC-1)</li>
              </ul>
              
              <h3>Enterprise Implementation</h3>
              <p>For large organizations with complex infrastructure and regulatory requirements:</p>
              
              <h4>Phase 1 - Governance (Months 1-3):</h4>
              <ul>
                <li>Establish CISO role and security governance committee (GV.RR-1)</li>
                <li>Develop comprehensive cybersecurity strategy (GV.RM-1)</li>
                <li>Create security policies and procedures (GV.PO-1)</li>
                <li>Implement risk management framework (GV.RM-2)</li>
              </ul>
              
              <h4>Phase 2 - Detection and Protection (Months 4-9):</h4>
              <ul>
                <li>Deploy SIEM and security monitoring (DE.CM-1)</li>
                <li>Implement zero trust architecture (PR.AC-5)</li>
                <li>Establish incident response capabilities (RS.RP-1)</li>
                <li>Deploy advanced threat protection (PR.PT-4)</li>
              </ul>
            `
          },
          {
            title: 'Compliance Mapping',
            content: `
              <h2>CSF 2.0 Compliance Mapping</h2>
              
              <h3>Regulatory Framework Alignment</h3>
              <p>The NIST CSF 2.0 aligns with multiple regulatory and compliance frameworks:</p>
              
              <h4>Healthcare (HIPAA):</h4>
              <ul>
                <li><strong>Administrative Safeguards:</strong> GV.RR, GV.PO, PR.AT</li>
                <li><strong>Physical Safeguards:</strong> PR.AC, PR.DS</li>
                <li><strong>Technical Safeguards:</strong> PR.AC, PR.DS, PR.PT, DE.CM</li>
              </ul>
              
              <h4>Financial Services (PCI DSS):</h4>
              <ul>
                <li><strong>Requirement 1-2:</strong> PR.AC, PR.PT (Network Security)</li>
                <li><strong>Requirement 3-4:</strong> PR.DS (Data Protection)</li>
                <li><strong>Requirement 7-8:</strong> PR.AC (Access Control)</li>
                <li><strong>Requirement 10-11:</strong> DE.CM, PR.MA (Monitoring and Testing)</li>
              </ul>
              
              <h4>Government (FISMA):</h4>
              <ul>
                <li><strong>Low Impact:</strong> Core CSF subcategories</li>
                <li><strong>Moderate Impact:</strong> Enhanced monitoring and response</li>
                <li><strong>High Impact:</strong> Comprehensive implementation with continuous monitoring</li>
              </ul>
              
              <h3>ISO 27001 Alignment</h3>
              <p>CSF 2.0 provides excellent coverage for ISO 27001:2022 requirements:</p>
              <ul>
                <li><strong>Clause 5 (Leadership):</strong> GV.OV, GV.RR</li>
                <li><strong>Clause 6 (Planning):</strong> GV.RM, ID.RA</li>
                <li><strong>Clause 8 (Operation):</strong> PR.*, DE.*, RS.*</li>
                <li><strong>Clause 9 (Performance):</strong> DE.DP, RS.AN</li>
                <li><strong>Clause 10 (Improvement):</strong> RC.IM</li>
              </ul>
            `
          }
        ]
      },
      'ransomware-playbook': {
        sections: [
          {
            title: 'Executive Summary',
            content: `
              <h2>Ransomware Response Playbook</h2>
              
              <h3>Critical Response Overview</h3>
              <p>This playbook provides step-by-step procedures for responding to ransomware incidents based on NIST IR 8374 guidance and industry best practices. Ransomware attacks have increased 41% year-over-year and cost organizations an average of $4.54 million per incident.</p>
              
              <div class="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-800 my-4">
                <h4 class="font-semibold text-red-800 dark:text-red-200 mb-2">⚠️ IMMEDIATE ACTIONS (First 5 Minutes)</h4>
                <ol class="text-red-700 dark:text-red-300 space-y-1">
                  <li>1. ISOLATE affected systems immediately</li>
                  <li>2. PRESERVE evidence - do not power down systems</li>
                  <li>3. NOTIFY incident response team</li>
                  <li>4. ASSESS scope of infection</li>
                  <li>5. PROTECT backup systems</li>
                </ol>
              </div>
              
              <h3>Key Statistics</h3>
              <ul>
                <li><strong>Average Detection Time:</strong> 207 days</li>
                <li><strong>Average Containment Time:</strong> 73 days</li>
                <li><strong>Recovery Time:</strong> 22 days (with backups), 287 days (without)</li>
                <li><strong>Payment Success Rate:</strong> Only 65% get their data back after paying</li>
                <li><strong>Reinfection Rate:</strong> 80% experience follow-up attacks</li>
              </ul>
            `
          },
          {
            title: 'Phase 1: Preparation',
            content: `
              <h2>Phase 1: Preparation and Readiness</h2>
              
              <h3>Pre-Incident Preparation</h3>
              <p>Preparation is the most critical phase for effective ransomware response. Organizations with mature preparation reduce incident impact by up to 80%.</p>
              
              <h4>Incident Response Team Structure</h4>
              <ul>
                <li><strong>Incident Commander:</strong> Overall incident management and decision authority</li>
                <li><strong>Technical Lead:</strong> System analysis, containment, and recovery</li>
                <li><strong>Communications Lead:</strong> Internal and external communications</li>
                <li><strong>Legal Counsel:</strong> Regulatory compliance and legal implications</li>
                <li><strong>Business Continuity Lead:</strong> Alternative operations and recovery</li>
              </ul>
              
              <h4>Essential Preparations</h4>
              <div class="space-y-4">
                <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h5 class="font-semibold text-blue-800 dark:text-blue-200">Backup Strategy</h5>
                  <ul class="text-blue-700 dark:text-blue-300 mt-2 space-y-1">
                    <li>• Implement 3-2-1 backup rule (3 copies, 2 different media, 1 offsite)</li>
                    <li>• Test backup restoration monthly</li>
                    <li>• Maintain air-gapped backups</li>
                    <li>• Document backup locations and access procedures</li>
                  </ul>
                </div>
                
                <div class="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h5 class="font-semibold text-green-800 dark:text-green-200">Network Segmentation</h5>
                  <ul class="text-green-700 dark:text-green-300 mt-2 space-y-1">
                    <li>• Segment critical systems from general network</li>
                    <li>• Implement zero-trust network architecture</li>
                    <li>• Prepare network isolation procedures</li>
                    <li>• Document network topology and isolation points</li>
                  </ul>
                </div>
                
                <div class="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                  <h5 class="font-semibold text-purple-800 dark:text-purple-200">Detection Capabilities</h5>
                  <ul class="text-purple-700 dark:text-purple-300 mt-2 space-y-1">
                    <li>• Deploy endpoint detection and response (EDR)</li>
                    <li>• Implement security information and event management (SIEM)</li>
                    <li>• Configure behavioral analysis and anomaly detection</li>
                    <li>• Establish 24/7 security operations center (SOC)</li>
                  </ul>
                </div>
              </div>
            `
          },
          {
            title: 'Phase 2: Detection & Analysis',
            content: `
              <h2>Phase 2: Detection and Analysis</h2>
              
              <h3>Ransomware Indicators</h3>
              <p>Early detection significantly reduces impact. Watch for these key indicators:</p>
              
              <h4>Technical Indicators</h4>
              <ul>
                <li><strong>File System Changes:</strong> Mass file encryption, unusual file extensions (.locked, .crypto, etc.)</li>
                <li><strong>Network Activity:</strong> Unusual outbound connections, DNS queries to known ransomware domains</li>
                <li><strong>System Performance:</strong> High CPU/disk usage, system slowdowns</li>
                <li><strong>Process Activity:</strong> Suspicious processes, service modifications</li>
              </ul>
              
              <h4>Behavioral Indicators</h4>
              <ul>
                <li><strong>User Reports:</strong> Files become inaccessible, desktop wallpaper changes</li>
                <li><strong>Application Failures:</strong> Database errors, application connectivity issues</li>
                <li><strong>Ransom Notes:</strong> Text files with payment instructions</li>
              </ul>
              
              <h3>Initial Assessment Checklist</h3>
              <div class="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <h4 class="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">🔍 IMMEDIATE ASSESSMENT (5 Minutes)</h4>
                <ol class="text-yellow-700 dark:text-yellow-300 space-y-1">
                  <li>☐ Identify patient zero (first infected system)</li>
                  <li>☐ Determine ransomware family (file extensions, ransom note)</li>
                  <li>☐ Assess number of affected systems</li>
                  <li>☐ Check backup system status</li>
                  <li>☐ Evaluate business process impact</li>
                  <li>☐ Determine if data exfiltration occurred</li>
                  <li>☐ Assess regulatory notification requirements</li>
                </ol>
              </div>
              
              <h3>Evidence Collection</h3>
              <p><strong>CRITICAL:</strong> Preserve systems for forensic analysis. Do not power down infected systems unless absolutely necessary.</p>
              
              <h4>Evidence to Collect:</h4>
              <ul>
                <li>Memory dumps from infected systems</li>
                <li>Network traffic captures</li>
                <li>System and security logs</li>
                <li>Ransom notes and screenshots</li>
                <li>File samples (encrypted and original)</li>
                <li>Network topology and affected system maps</li>
              </ul>
            `
          },
          {
            title: 'Phase 3: Containment & Recovery',
            content: `
              <h2>Phase 3: Containment and Recovery</h2>
              
              <h3>Immediate Containment (First 30 Minutes)</h3>
              
              <div class="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-800 mb-4">
                <h4 class="font-semibold text-red-800 dark:text-red-200 mb-2">🚨 CONTAINMENT PRIORITIES</h4>
                <ol class="text-red-700 dark:text-red-300 space-y-2">
                  <li><strong>Network Isolation:</strong> Disconnect affected systems from network while preserving evidence</li>
                  <li><strong>Backup Protection:</strong> Verify and protect backup systems from lateral movement</li>
                  <li><strong>Critical System Assessment:</strong> Identify and protect business-critical systems</li>
                  <li><strong>User Communication:</strong> Notify users to avoid suspicious emails and report issues</li>
                </ol>
              </div>
              
              <h3>Recovery Strategy</h3>
              <p>Recovery approach depends on backup availability and encryption scope:</p>
              
              <h4>Scenario 1: Clean Backups Available</h4>
              <div class="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg mb-4">
                <ol class="text-green-700 dark:text-green-300 space-y-1">
                  <li>1. Verify backup integrity and cleanliness</li>
                  <li>2. Rebuild systems from known-clean images</li>
                  <li>3. Restore data from most recent clean backup</li>
                  <li>4. Apply security patches and improvements</li>
                  <li>5. Gradually reconnect systems with monitoring</li>
                </ol>
              </div>
              
              <h4>Scenario 2: Limited or No Backups</h4>
              <div class="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg mb-4">
                <ol class="text-orange-700 dark:text-orange-300 space-y-1">
                  <li>1. Assess decryption tool availability (nomoreransom.org)</li>
                  <li>2. Consider professional data recovery services</li>
                  <li>3. Evaluate business impact of data loss vs. payment</li>
                  <li>4. Rebuild systems with enhanced security controls</li>
                  <li>5. Implement comprehensive backup strategy</li>
                </ol>
              </div>
              
              <h3>Payment Considerations</h3>
              <div class="bg-red-100 dark:bg-red-900/30 p-4 rounded-lg border border-red-300 dark:border-red-700">
                <h4 class="font-semibold text-red-800 dark:text-red-200 mb-2">⚠️ RANSOM PAYMENT RISKS</h4>
                <ul class="text-red-700 dark:text-red-300 space-y-1">
                  <li>• Only 65% of organizations get their data back after paying</li>
                  <li>• Payment may violate sanctions laws (OFAC compliance required)</li>
                  <li>• Organizations that pay are 80% more likely to be targeted again</li>
                  <li>• Payment enables criminal organizations and funds additional attacks</li>
                  <li>• FBI and CISA strongly discourage ransom payments</li>
                </ul>
              </div>
            `
          },
          {
            title: 'Phase 4: Lessons Learned',
            content: `
              <h2>Phase 4: Post-Incident Activities</h2>
              
              <h3>Immediate Post-Incident (First 48 Hours)</h3>
              
              <h4>System Hardening</h4>
              <ul>
                <li><strong>Patch Management:</strong> Apply all critical security updates</li>
                <li><strong>Access Control Review:</strong> Remove unnecessary accounts and privileges</li>
                <li><strong>Network Segmentation:</strong> Implement additional network controls</li>
                <li><strong>Backup Enhancement:</strong> Improve backup frequency and testing</li>
                <li><strong>Monitoring Expansion:</strong> Deploy additional detection capabilities</li>
              </ul>
              
              <h3>Lessons Learned Process</h3>
              <p>Conduct a comprehensive post-incident review within 30 days of recovery completion.</p>
              
              <h4>Review Meeting Agenda</h4>
              <ol>
                <li><strong>Timeline Review:</strong> Detailed incident timeline and response actions</li>
                <li><strong>Response Effectiveness:</strong> What worked well and what didn't</li>
                <li><strong>Communication Analysis:</strong> Internal and external communication effectiveness</li>
                <li><strong>Technical Analysis:</strong> Attack vectors, persistence mechanisms, and detection gaps</li>
                <li><strong>Process Improvements:</strong> Updates to procedures and playbooks</li>
                <li><strong>Technology Gaps:</strong> Security tool effectiveness and gaps</li>
                <li><strong>Training Needs:</strong> Identified knowledge gaps and training requirements</li>
              </ol>
              
              <h3>Improvement Implementation</h3>
              <div class="space-y-4">
                <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h5 class="font-semibold text-blue-800 dark:text-blue-200">Short-term (30 days)</h5>
                  <ul class="text-blue-700 dark:text-blue-300 mt-2 space-y-1">
                    <li>• Update incident response procedures</li>
                    <li>• Implement immediate security improvements</li>
                    <li>• Conduct additional staff training</li>
                    <li>• Enhance monitoring and detection</li>
                  </ul>
                </div>
                
                <div class="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h5 class="font-semibold text-green-800 dark:text-green-200">Long-term (90 days)</h5>
                  <ul class="text-green-700 dark:text-green-300 mt-2 space-y-1">
                    <li>• Implement comprehensive security architecture changes</li>
                    <li>• Deploy advanced threat detection technologies</li>
                    <li>• Establish strategic security partnerships</li>
                    <li>• Conduct tabletop exercises and simulations</li>
                  </ul>
                </div>
              </div>
              
              <h3>Regulatory Reporting</h3>
              <p>Many incidents require regulatory notification:</p>
              <ul>
                <li><strong>Healthcare:</strong> HHS OCR within 60 days (500+ records)</li>
                <li><strong>Financial:</strong> Federal regulators and state attorneys general</li>
                <li><strong>Government:</strong> CISA within 24 hours for federal agencies</li>
                <li><strong>Public Companies:</strong> SEC disclosure requirements</li>
                <li><strong>EU Operations:</strong> GDPR notification within 72 hours</li>
              </ul>
            `
          }
        ]
      },
      'security-policy-templates': {
        sections: [
          {
            title: 'Information Security Policy',
            content: `
              <h2>Information Security Policy Template</h2>
              
              <h3>1. Purpose and Scope</h3>
              <p>This Information Security Policy establishes the framework for protecting [Organization Name]'s information assets and ensuring compliance with applicable regulations. This policy applies to all employees, contractors, and third parties with access to organizational systems and data.</p>
              
              <h3>2. Policy Statement</h3>
              <p>[Organization Name] is committed to protecting the confidentiality, integrity, and availability of all information assets. We recognize that information security is essential to our mission and operations.</p>
              
              <h3>3. Roles and Responsibilities</h3>
              
              <h4>Executive Leadership</h4>
              <ul>
                <li>Provide strategic direction and resources for information security</li>
                <li>Approve information security policies and major security initiatives</li>
                <li>Ensure compliance with regulatory and legal requirements</li>
                <li>Foster a culture of security awareness throughout the organization</li>
              </ul>
              
              <h4>Chief Information Security Officer (CISO)</h4>
              <ul>
                <li>Develop and maintain information security program</li>
                <li>Oversee implementation of security controls and procedures</li>
                <li>Monitor compliance with security policies</li>
                <li>Coordinate incident response activities</li>
                <li>Report security posture to executive leadership</li>
              </ul>
              
              <h4>IT Management</h4>
              <ul>
                <li>Implement technical security controls</li>
                <li>Maintain system security configurations</li>
                <li>Monitor system performance and security</li>
                <li>Coordinate with security team on technical matters</li>
              </ul>
              
              <h4>All Personnel</h4>
              <ul>
                <li>Follow established security procedures and guidelines</li>
                <li>Report security incidents and suspicious activities</li>
                <li>Complete required security training</li>
                <li>Protect organizational information assets</li>
              </ul>
              
              <h3>4. Information Classification</h3>
              
              <h4>Public Information</h4>
              <p>Information that can be freely shared with the public without harm to the organization.</p>
              
              <h4>Internal Information</h4>
              <p>Information intended for internal use that could cause minor harm if disclosed.</p>
              
              <h4>Confidential Information</h4>
              <p>Sensitive information that could cause significant harm if disclosed to unauthorized parties.</p>
              
              <h4>Restricted Information</h4>
              <p>Highly sensitive information that could cause severe harm if disclosed. Includes personal data, trade secrets, and regulated information.</p>
            `
          },
          {
            title: 'Access Control Policy',
            content: `
              <h2>Access Control Policy</h2>
              
              <h3>1. Access Control Principles</h3>
              
              <h4>Principle of Least Privilege</h4>
              <p>Users are granted the minimum access necessary to perform their job functions. Access is reviewed regularly and removed when no longer needed.</p>
              
              <h4>Need-to-Know Basis</h4>
              <p>Access to information is granted only when there is a legitimate business need.</p>
              
              <h4>Separation of Duties</h4>
              <p>Critical functions are divided among multiple individuals to prevent fraud and errors.</p>
              
              <h3>2. User Account Management</h3>
              
              <h4>Account Provisioning</h4>
              <ul>
                <li>New accounts require manager approval</li>
                <li>Account creation follows standardized role-based templates</li>
                <li>Default accounts and passwords are changed or disabled</li>
                <li>Shared accounts are prohibited except for specific business cases</li>
              </ul>
              
              <h4>Account Maintenance</h4>
              <ul>
                <li>Access reviews conducted quarterly</li>
                <li>Accounts locked after 90 days of inactivity</li>
                <li>Role changes trigger immediate access review</li>
                <li>Emergency access procedures documented and tested</li>
              </ul>
              
              <h4>Account Termination</h4>
              <ul>
                <li>Immediate access revocation upon termination</li>
                <li>Return of all organizational assets</li>
                <li>Account deletion after 30-day retention period</li>
                <li>Exit interview includes security briefing</li>
              </ul>
              
              <h3>3. Authentication Requirements</h3>
              
              <h4>Password Standards</h4>
              <ul>
                <li>Minimum 12 characters in length</li>
                <li>Combination of uppercase, lowercase, numbers, and symbols</li>
                <li>No reuse of previous 12 passwords</li>
                <li>Password expiration every 180 days for privileged accounts</li>
                <li>Account lockout after 5 failed attempts</li>
              </ul>
              
              <h4>Multi-Factor Authentication (MFA)</h4>
              <ul>
                <li>Required for all remote access</li>
                <li>Required for administrative access</li>
                <li>Required for access to sensitive systems</li>
                <li>Hardware tokens preferred for privileged accounts</li>
              </ul>
            `
          },
          {
            title: 'Incident Response Policy',
            content: `
              <h2>Incident Response Policy</h2>
              
              <h3>1. Incident Classification</h3>
              
              <h4>Severity Levels</h4>
              <div class="space-y-3">
                <div class="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-200 dark:border-red-800">
                  <h5 class="font-semibold text-red-800 dark:text-red-200">Critical (Level 1)</h5>
                  <p class="text-red-700 dark:text-red-300 text-sm">Significant business impact, potential data breach, system compromise affecting multiple critical systems</p>
                  <p class="text-red-600 dark:text-red-400 text-xs font-medium">Response Time: 15 minutes</p>
                </div>
                
                <div class="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-lg border border-orange-200 dark:border-orange-800">
                  <h5 class="font-semibold text-orange-800 dark:text-orange-200">High (Level 2)</h5>
                  <p class="text-orange-700 dark:text-orange-300 text-sm">Moderate business impact, potential security control failure, isolated system compromise</p>
                  <p class="text-orange-600 dark:text-orange-400 text-xs font-medium">Response Time: 1 hour</p>
                </div>
                
                <div class="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <h5 class="font-semibold text-yellow-800 dark:text-yellow-200">Medium (Level 3)</h5>
                  <p class="text-yellow-700 dark:text-yellow-300 text-sm">Limited business impact, security policy violation, suspicious activity</p>
                  <p class="text-yellow-600 dark:text-yellow-400 text-xs font-medium">Response Time: 4 hours</p>
                </div>
                
                <div class="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h5 class="font-semibold text-blue-800 dark:text-blue-200">Low (Level 4)</h5>
                  <p class="text-blue-700 dark:text-blue-300 text-sm">Minimal business impact, minor security issues, informational alerts</p>
                  <p class="text-blue-600 dark:text-blue-400 text-xs font-medium">Response Time: Next business day</p>
                </div>
              </div>
              
              <h3>2. Incident Response Process</h3>
              
              <h4>Phase 1: Preparation</h4>
              <ul>
                <li>Maintain incident response team and contact information</li>
                <li>Develop and test incident response procedures</li>
                <li>Implement monitoring and detection capabilities</li>
                <li>Conduct regular training and exercises</li>
              </ul>
              
              <h4>Phase 2: Detection and Analysis</h4>
              <ul>
                <li>Monitor systems for security events</li>
                <li>Analyze and validate security incidents</li>
                <li>Classify incidents by severity and type</li>
                <li>Document initial findings and evidence</li>
              </ul>
              
              <h4>Phase 3: Containment, Eradication, and Recovery</h4>
              <ul>
                <li>Contain the incident to prevent further damage</li>
                <li>Eradicate the threat from affected systems</li>
                <li>Recover systems and restore normal operations</li>
                <li>Monitor for indicators of persistence or reinfection</li>
              </ul>
              
              <h4>Phase 4: Post-Incident Activity</h4>
              <ul>
                <li>Conduct lessons learned meeting</li>
                <li>Update procedures based on findings</li>
                <li>Implement security improvements</li>
                <li>Complete regulatory notifications as required</li>
              </ul>
            `
          },
          {
            title: 'Implementation Checklist',
            content: `
              <h2>Policy Implementation Checklist</h2>
              
              <h3>Month 1: Foundation</h3>
              <div class="space-y-2">
                <label class="flex items-center space-x-2">
                  <input type="checkbox" class="rounded text-blue-600" />
                  <span class="text-sm">Executive approval and resource allocation</span>
                </label>
                <label class="flex items-center space-x-2">
                  <input type="checkbox" class="rounded text-blue-600" />
                  <span class="text-sm">Policy review and customization</span>
                </label>
                <label class="flex items-center space-x-2">
                  <input type="checkbox" class="rounded text-blue-600" />
                  <span class="text-sm">Incident response team formation</span>
                </label>
                <label class="flex items-center space-x-2">
                  <input type="checkbox" class="rounded text-blue-600" />
                  <span class="text-sm">Initial staff training and communication</span>
                </label>
              </div>
              
              <h3>Month 2-3: Implementation</h3>
              <div class="space-y-2">
                <label class="flex items-center space-x-2">
                  <input type="checkbox" class="rounded text-blue-600" />
                  <span class="text-sm">Deploy technical security controls</span>
                </label>
                <label class="flex items-center space-x-2">
                  <input type="checkbox" class="rounded text-blue-600" />
                  <span class="text-sm">Implement access control procedures</span>
                </label>
                <label class="flex items-center space-x-2">
                  <input type="checkbox" class="rounded text-blue-600" />
                  <span class="text-sm">Establish monitoring and detection</span>
                </label>
                <label class="flex items-center space-x-2">
                  <input type="checkbox" class="rounded text-blue-600" />
                  <span class="text-sm">Test incident response procedures</span>
                </label>
              </div>
              
              <h3>Month 4-6: Optimization</h3>
              <div class="space-y-2">
                <label class="flex items-center space-x-2">
                  <input type="checkbox" class="rounded text-blue-600" />
                  <span class="text-sm">Conduct first compliance assessment</span>
                </label>
                <label class="flex items-center space-x-2">
                  <input type="checkbox" class="rounded text-blue-600" />
                  <span class="text-sm">Refine procedures based on lessons learned</span>
                </label>
                <label class="flex items-center space-x-2">
                  <input type="checkbox" class="rounded text-blue-600" />
                  <span class="text-sm">Advanced staff training programs</span>
                </label>
                <label class="flex items-center space-x-2">
                  <input type="checkbox" class="rounded text-blue-600" />
                  <span class="text-sm">Tabletop exercise execution</span>
                </label>
              </div>
              
              <h3>Ongoing Activities</h3>
              <div class="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <h4 class="font-semibold text-gray-800 dark:text-gray-200 mb-2">Monthly</h4>
                <ul class="text-gray-700 dark:text-gray-300 text-sm space-y-1">
                  <li>• Security metrics review and reporting</li>
                  <li>• Access control reviews</li>
                  <li>• Vulnerability assessment and remediation</li>
                  <li>• Security awareness training</li>
                </ul>
                
                <h4 class="font-semibold text-gray-800 dark:text-gray-200 mb-2 mt-4">Quarterly</h4>
                <ul class="text-gray-700 dark:text-gray-300 text-sm space-y-1">
                  <li>• Policy review and updates</li>
                  <li>• Incident response plan testing</li>
                  <li>• Security control effectiveness review</li>
                  <li>• Third-party security assessments</li>
                </ul>
                
                <h4 class="font-semibold text-gray-800 dark:text-gray-200 mb-2 mt-4">Annually</h4>
                <ul class="text-gray-700 dark:text-gray-300 text-sm space-y-1">
                  <li>• Comprehensive security program review</li>
                  <li>• Risk assessment update</li>
                  <li>• Business continuity plan testing</li>
                  <li>• External security audit</li>
                </ul>
              </div>
            `
          }
        ]
      },
      'backup-strategy-guide': {
        sections: [
          {
            title: 'Ransomware-Resilient Backup Strategy',
            content: `
              <h2>Ransomware-Resilient Backup Strategy Guide</h2>
              
              <h3>The Backup Crisis</h3>
              <p>Modern ransomware specifically targets backup systems. In 2024, 75% of ransomware attacks included attempts to encrypt or delete backups. Organizations without ransomware-resilient backups face:</p>
              
              <ul>
                <li><strong>287 days average recovery time</strong> without backups vs. 22 days with clean backups</li>
                <li><strong>10x higher recovery costs</strong> when rebuilding from scratch</li>
                <li><strong>Permanent data loss</strong> in 23% of cases without backups</li>
                <li><strong>Business closure</strong> within 6 months for 43% of small businesses</li>
              </ul>
              
              <h3>3-2-1-1-0 Backup Rule</h3>
              <p>The enhanced backup rule for ransomware protection:</p>
              
              <div class="space-y-3">
                <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h4 class="font-semibold text-blue-800 dark:text-blue-200">3 Copies of Important Data</h4>
                  <p class="text-blue-700 dark:text-blue-300 text-sm">Maintain three copies of critical data - the original plus two backups</p>
                </div>
                
                <div class="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                  <h4 class="font-semibold text-green-800 dark:text-green-200">2 Different Storage Media Types</h4>
                  <p class="text-green-700 dark:text-green-300 text-sm">Use different storage technologies (disk, tape, cloud) to avoid single points of failure</p>
                </div>
                
                <div class="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg border border-purple-200 dark:border-purple-800">
                  <h4 class="font-semibold text-purple-800 dark:text-purple-200">1 Offsite/Offline Copy</h4>
                  <p class="text-purple-700 dark:text-purple-300 text-sm">Keep one copy physically separate or air-gapped from the network</p>
                </div>
                
                <div class="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-200 dark:border-orange-800">
                  <h4 class="font-semibold text-orange-800 dark:text-orange-200">1 Immutable Copy</h4>
                  <p class="text-orange-700 dark:text-orange-300 text-sm">Use immutable storage that cannot be modified or deleted by ransomware</p>
                </div>
                
                <div class="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
                  <h4 class="font-semibold text-red-800 dark:text-red-200">0 Errors in Backup Verification</h4>
                  <p class="text-red-700 dark:text-red-300 text-sm">Regularly test backup integrity and restoration procedures</p>
                </div>
              </div>
            `
          },
          {
            title: 'Implementation Technologies',
            content: `
              <h2>Backup Technology Implementation</h2>
              
              <h3>Air-Gapped Backups</h3>
              <p>Physical or logical separation from production networks to prevent ransomware access.</p>
              
              <h4>Physical Air-Gap Options:</h4>
              <ul>
                <li><strong>Tape Libraries:</strong> Traditional tape backup with offline storage</li>
                <li><strong>Removable Drives:</strong> USB/eSATA drives physically disconnected after backup</li>
                <li><strong>Network-Isolated Systems:</strong> Backup servers without network connectivity</li>
              </ul>
              
              <h4>Logical Air-Gap Options:</h4>
              <ul>
                <li><strong>One-Way Network Connections:</strong> Data diodes preventing reverse communication</li>
                <li><strong>Time-Based Connectivity:</strong> Automated connection/disconnection schedules</li>
                <li><strong>Authentication-Based Access:</strong> Secure, limited-time access windows</li>
              </ul>
              
              <h3>Immutable Storage</h3>
              <p>Storage that cannot be modified or deleted, even with administrative access.</p>
              
              <h4>Technology Options:</h4>
              <ul>
                <li><strong>Object Storage with Legal Hold:</strong> AWS S3 Object Lock, Azure Immutable Blobs</li>
                <li><strong>WORM Storage:</strong> Write-Once-Read-Many storage devices</li>
                <li><strong>Blockchain-Based Storage:</strong> Cryptographically immutable storage</li>
                <li><strong>Append-Only File Systems:</strong> Storage that only allows data addition</li>
              </ul>
              
              <h3>Cloud Backup Security</h3>
              <p>Cloud backups require additional security measures to prevent ransomware access.</p>
              
              <h4>Security Controls:</h4>
              <ul>
                <li><strong>Separate Authentication:</strong> Different credentials from production systems</li>
                <li><strong>API Access Restrictions:</strong> Limited API permissions and IP restrictions</li>
                <li><strong>Versioning and Retention:</strong> Multiple backup versions with extended retention</li>
                <li><strong>Cross-Region Replication:</strong> Backup copies in multiple geographic regions</li>
              </ul>
            `
          },
          {
            title: 'Testing and Validation',
            content: `
              <h2>Backup Testing and Validation</h2>
              
              <h3>Testing Schedule</h3>
              <p>Regular testing ensures backups work when needed. 58% of organizations discover backup failures only during recovery attempts.</p>
              
              <h4>Daily Testing</h4>
              <ul>
                <li>Automated backup completion verification</li>
                <li>Backup job status monitoring</li>
                <li>Storage capacity and health checks</li>
                <li>Critical file spot checks</li>
              </ul>
              
              <h4>Weekly Testing</h4>
              <ul>
                <li>Sample file restoration tests</li>
                <li>Database backup integrity checks</li>
                <li>Backup chain validation</li>
                <li>Off-site backup connectivity tests</li>
              </ul>
              
              <h4>Monthly Testing</h4>
              <ul>
                <li>Full system restoration test (non-production)</li>
                <li>Disaster recovery procedure walkthrough</li>
                <li>Backup encryption validation</li>
                <li>Recovery time objective (RTO) measurement</li>
              </ul>
              
              <h4>Quarterly Testing</h4>
              <ul>
                <li>Complete disaster recovery exercise</li>
                <li>Cross-location backup testing</li>
                <li>Backup security assessment</li>
                <li>Recovery procedure updates</li>
              </ul>
              
              <h3>Restoration Procedures</h3>
              
              <h4>Pre-Recovery Checklist</h4>
              <div class="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <ol class="text-yellow-700 dark:text-yellow-300 space-y-1">
                  <li>☐ Verify threat has been completely eradicated</li>
                  <li>☐ Confirm backup integrity and cleanliness</li>
                  <li>☐ Document current system state</li>
                  <li>☐ Notify stakeholders of recovery timeline</li>
                  <li>☐ Prepare clean recovery environment</li>
                  <li>☐ Validate recovery procedures</li>
                </ol>
              </div>
              
              <h4>Recovery Process</h4>
              <ol>
                <li><strong>Environment Preparation:</strong> Clean, isolated recovery environment</li>
                <li><strong>System Restoration:</strong> Restore operating systems and applications</li>
                <li><strong>Data Restoration:</strong> Restore user data from verified clean backups</li>
                <li><strong>Security Hardening:</strong> Apply security updates and improvements</li>
                <li><strong>Testing and Validation:</strong> Verify system functionality and security</li>
                <li><strong>Gradual Reconnection:</strong> Slowly reintegrate systems with monitoring</li>
              </ol>
              
              <h3>Success Metrics</h3>
              <ul>
                <li><strong>Recovery Time Objective (RTO):</strong> Maximum acceptable downtime</li>
                <li><strong>Recovery Point Objective (RPO):</strong> Maximum acceptable data loss</li>
                <li><strong>Backup Success Rate:</strong> Percentage of successful backup jobs</li>
                <li><strong>Restoration Success Rate:</strong> Percentage of successful recovery tests</li>
                <li><strong>Mean Time to Recovery (MTTR):</strong> Average time to restore operations</li>
              </ul>
            `
          }
        ]
      }
    };

    return contents[resourceId] || {
      sections: [
        {
          title: 'Content',
          content: `
            <h2>${resource.title}</h2>
            <p>${resource.description}</p>
            <p>This is a sample document demonstrating the inline content viewing capability. In a full implementation, this would contain the actual document content.</p>
            
            <h3>Key Features</h3>
            <ul>
              <li>Comprehensive coverage of security topics</li>
              <li>Step-by-step implementation guidance</li>
              <li>Real-world examples and case studies</li>
              <li>Compliance mapping and requirements</li>
              <li>Practical checklists and templates</li>
            </ul>
            
            <h3>Implementation Approach</h3>
            <p>This resource provides practical guidance for implementing security controls and procedures in your organization. Follow the recommended approach and adapt to your specific requirements.</p>
          `
        }
      ]
    };
  };

  const resourceContent = getResourceContent(resource.id);
  const currentSectionData = resourceContent.sections[currentSection];

  const handleDownload = () => {
    // Create a simple HTML document for download
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${resource.title}</title>
        <style>
          body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; line-height: 1.6; }
          h1, h2, h3 { color: #333; }
          .header { border-bottom: 2px solid #eee; padding-bottom: 20px; margin-bottom: 30px; }
          .section { margin-bottom: 30px; }
          ul, ol { padding-left: 20px; }
          .highlight { background: #f0f8ff; padding: 15px; border-left: 4px solid #0066cc; margin: 15px 0; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${resource.title}</h1>
          <p><strong>Generated:</strong> ${new Date().toLocaleDateString()}</p>
          <p><strong>Source:</strong> CyberCaution Resources Center</p>
        </div>
        ${resourceContent.sections.map(section => `
          <div class="section">
            <h2>${section.title}</h2>
            ${section.content}
          </div>
        `).join('')}
      </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resource.title.replace(/\s+/g, '_')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-6xl w-full max-h-[90vh] flex">
        {/* Navigation Sidebar */}
        {resourceContent.sections.length > 1 && (
          <div className="w-64 border-r border-gray-200 dark:border-gray-700 p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Sections</h3>
            <nav className="space-y-2">
              {resourceContent.sections.map((section, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSection(index)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    currentSection === index
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  {section.title}
                </button>
              ))}
            </nav>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {resource.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {resource.description}
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                  {resource.readTime && (
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {resource.readTime}
                    </span>
                  )}
                  {resource.author && (
                    <span className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {resource.author}
                    </span>
                  )}
                  {resource.lastUpdated && (
                    <span>Updated: {resource.lastUpdated}</span>
                  )}
                </div>
                {resource.tags && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {resource.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-2 ml-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDownload}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                </button>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-6">
            <div 
              className="prose prose-gray dark:prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: currentSectionData.content }}
            />
          </div>

          {/* Navigation Footer */}
          {resourceContent.sections.length > 1 && (
            <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentSection(Math.max(0, currentSection - 1))}
                disabled={currentSection === 0}
              >
                Previous Section
              </Button>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {currentSection + 1} of {resourceContent.sections.length}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentSection(Math.min(resourceContent.sections.length - 1, currentSection + 1))}
                disabled={currentSection === resourceContent.sections.length - 1}
              >
                Next Section
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContentViewer;