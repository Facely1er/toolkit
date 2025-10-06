import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import PageHeader from '../../components/PageHeader';
import AnimatedSection from '../../utils/AnimatedSection';
import AnimatedItem from '../../utils/AnimatedItem';
import ContentViewer from '../../components/ContentViewer';
import {
  FileText,
  Code,
  Book,
  BookOpen,
  Layers,
  Search,
  ExternalLink,
  ChevronRight,
  Download,
  Eye,
  Star,
  Clock,
  Users,
  Tag
} from 'lucide-react';

const DocumentationHub = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState('overview');
  const [viewingDocument, setViewingDocument] = useState(null);

  const docSections = [
    { id: 'overview', name: 'Overview', icon: Book },
    { id: 'tools', name: 'Tool Documentation', icon: FileText },
    { id: 'api', name: 'API Reference', icon: Code },
    { id: 'integration', name: 'Integrations', icon: Layers },
    { id: 'deployment', name: 'Deployment', icon: Layers }
  ];

  const documentationItems = [
    {
      id: 'platform-overview',
      title: 'CyberCaution Platform Overview',
      description: 'Comprehensive overview of the CyberCaution security platform architecture and capabilities',
      section: 'overview',
      type: 'guide',
      readTime: '15 min',
      lastUpdated: '2024-12-15',
      downloads: 1547,
      rating: 4.8,
      tags: ['Platform', 'Overview', 'Architecture'],
      content: 'Complete platform documentation with architecture diagrams and feature explanations',
      author: 'CyberCaution Security Team'
    },
    {
      id: 'getting-started',
      title: 'Getting Started Guide',
      description: 'Step-by-step guide to get started with CyberCaution tools and resources',
      section: 'overview',
      type: 'tutorial',
      readTime: '20 min',
      lastUpdated: '2024-12-12',
      downloads: 2341,
      rating: 4.9,
      tags: ['Getting Started', 'Tutorial', 'Onboarding'],
      content: 'New user onboarding with screenshots and detailed instructions',
      author: 'CyberCaution Training Team'
    },
    {
      id: 'policy-generator-docs',
      title: 'Big 5 Policy Generator Documentation',
      description: 'Complete documentation for the Big 5 Policy Generator tool including customization options',
      section: 'tools',
      type: 'reference',
      readTime: '25 min',
      lastUpdated: '2024-12-10',
      downloads: 987,
      rating: 4.7,
      tags: ['Policy Generator', 'Tools', 'Configuration'],
      content: 'Detailed tool documentation with configuration examples and best practices',
      author: 'CyberCaution Development Team'
    },
    {
      id: 'incident-response-docs',
      title: 'Incident Response Playbooks Documentation',
      description: 'Comprehensive guide to using and customizing incident response playbooks',
      section: 'tools',
      type: 'reference',
      readTime: '35 min',
      lastUpdated: '2024-12-08',
      downloads: 1234,
      rating: 4.8,
      tags: ['Incident Response', 'Playbooks', 'NIST'],
      content: 'Complete IR playbook documentation with NIST framework alignment',
      author: 'CyberCaution IR Team'
    },
    {
      id: 'api-reference',
      title: 'CyberCaution API Reference',
      description: 'Complete API documentation for integrating with CyberCaution services',
      section: 'api',
      type: 'reference',
      readTime: '45 min',
      lastUpdated: '2024-12-05',
      downloads: 756,
      rating: 4.6,
      tags: ['API', 'Integration', 'Development'],
      content: 'RESTful API documentation with endpoints, examples, and authentication',
      author: 'CyberCaution API Team'
    },
    {
      id: 'integration-guide',
      title: 'SIEM Integration Guide',
      description: 'How to integrate CyberCaution with popular SIEM platforms',
      section: 'integration',
      type: 'guide',
      readTime: '30 min',
      lastUpdated: '2024-12-03',
      downloads: 892,
      rating: 4.5,
      tags: ['SIEM', 'Integration', 'Security'],
      content: 'Step-by-step integration guides for Splunk, QRadar, and other SIEM platforms',
      author: 'Integration Specialists'
    }
  ];

  const filteredDocs = documentationItems.filter(doc => {
    const matchesSearch = searchTerm === '' || 
      doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesSection = selectedSection === 'overview' || doc.section === selectedSection;
    
    return matchesSearch && matchesSection;
  });

  const handleViewDocument = (doc) => {
    setViewingDocument(doc);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <PageHeader
        title="Documentation Hub"
        description="Comprehensive technical documentation, API references, and implementation guides"
        badge={{
          text: "Technical Documentation",
          icon: FileText
        }}
        gradient="from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30"
      >
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <input
              type="text"
              placeholder="Search documentation..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 w-full border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </PageHeader>

      <div className="container mx-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="text-lg">Documentation Sections</CardTitle>
              </CardHeader>
              <CardContent>
                <nav className="space-y-2">
                  {docSections.map(section => (
                    <button
                      key={section.id}
                      onClick={() => setSelectedSection(section.id)}
                      className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-colors ${
                        selectedSection === section.id
                          ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200'
                          : 'text-muted-foreground hover:bg-muted/50'
                      }`}
                    >
                      <section.icon className="w-4 h-4 mr-3" />
                      {section.name}
                    </button>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <AnimatedSection type="fadeIn" delay={0.1}>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  {docSections.find(s => s.id === selectedSection)?.name || 'Documentation'}
                </h2>
                <p className="text-muted-foreground">
                  {selectedSection === 'overview' && 'Platform overview and getting started guides'}
                  {selectedSection === 'tools' && 'Documentation for individual security tools'}
                  {selectedSection === 'api' && 'API reference and integration documentation'}
                  {selectedSection === 'integration' && 'Third-party integration guides'}
                  {selectedSection === 'deployment' && 'Deployment and infrastructure guides'}
                </p>
              </div>

              <div className="space-y-4">
                {filteredDocs.map((doc, index) => (
                  <AnimatedItem key={doc.id} delay={index * 0.1}>
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-foreground mb-2">{doc.title}</h3>
                            <p className="text-muted-foreground mb-3">{doc.description}</p>
                            
                            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                              <span className="flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {doc.readTime}
                              </span>
                              <span className="flex items-center">
                                <Download className="w-3 h-3 mr-1" />
                                {doc.downloads.toLocaleString()}
                              </span>
                              <span className="flex items-center">
                                <Star className="w-3 h-3 mr-1 text-yellow-500" />
                                {doc.rating}
                              </span>
                              <span>Updated: {doc.lastUpdated}</span>
                            </div>
                            
                            <div className="flex flex-wrap gap-2 mb-4">
                              {doc.tags.map(tag => (
                                <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => handleViewDocument(doc)}>
                            <BookOpen className="w-4 h-4 mr-2" />
                            Read Documentation
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-2" />
                            Download PDF
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </AnimatedItem>
                ))}
              </div>

              {filteredDocs.length === 0 && (
                <div className="text-center py-12">
                  <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No documentation found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search terms or browse a different section
                  </p>
                </div>
              )}
            </AnimatedSection>
          </div>
        </div>
      </div>

      {/* Content Viewer Modal */}
      <ContentViewer
        isOpen={!!viewingDocument}
        onClose={() => setViewingDocument(null)}
        resource={viewingDocument || {}}
      />
    </div>
  );
};

export default DocumentationHub;