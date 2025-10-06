import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import PageHeader from '../../components/PageHeader';
import AnimatedSection from '../../utils/AnimatedSection';
import AnimatedItem from '../../utils/AnimatedItem';
import ContentViewer from '../../components/ContentViewer';
import {
  BookOpen,
  FileText,
  Download,
  ExternalLink,
  Search,
  Filter,
  Tag,
  Clock,
  Star,
  Users,
  Shield,
  Target,
  Award,
  ChevronRight,
  Eye,
  Wrench
} from 'lucide-react';

const ResourcesLanding = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [viewingResource, setViewingResource] = useState(null);

  const resourceCategories = [
    { id: 'all', name: 'All Resources', icon: BookOpen, count: 24 },
    { id: 'documentation', name: 'Documentation', icon: FileText, count: 8 },
    { id: 'guides', name: 'Security Guides', icon: Shield, count: 12 },
    { id: 'templates', name: 'Templates', icon: FileText, count: 6 },
    { id: 'tools', name: 'Tool Guides', icon: Wrench, count: 15 }
  ];

  const resourceTypes = [
    { id: 'all', name: 'All Types' },
    { id: 'pdf', name: 'PDF Documents' },
    { id: 'guide', name: 'Step-by-Step Guides' },
    { id: 'template', name: 'Templates' },
    { id: 'checklist', name: 'Checklists' },
    { id: 'video', name: 'Video Tutorials' }
  ];

  const featuredResources = [
    {
      id: 'nist-csf-guide',
      title: 'NIST CSF 2.0 Implementation Guide',
      description: 'Complete guide to implementing the NIST Cybersecurity Framework 2.0 with practical examples and templates',
      category: 'guides',
      type: 'guide',
      downloadUrl: '/resources/nist-csf-implementation-guide.pdf',
      readTime: '45 min',
      downloads: 2847,
      rating: 4.9,
      featured: true,
      tags: ['NIST', 'Framework', 'Implementation', 'Compliance'],
      author: 'CyberCaution Security Team',
      lastUpdated: '2024-12-15'
    },
    {
      id: 'ransomware-playbook',
      title: 'Ransomware Response Playbook',
      description: 'Comprehensive incident response playbook for ransomware attacks based on NIST IR 8374 guidance',
      category: 'guides',
      type: 'template',
      downloadUrl: '/resources/ransomware-response-playbook.pdf',
      readTime: '30 min',
      downloads: 1923,
      rating: 4.8,
      featured: true,
      tags: ['Ransomware', 'Incident Response', 'NIST', 'Playbook'],
      author: 'ERMITS IR Team',
      lastUpdated: '2024-12-10'
    },
    {
      id: 'security-policy-templates',
      title: 'Big 5 Security Policy Templates',
      description: 'Essential security policy templates covering the five most critical areas for organizational security',
      category: 'templates',
      type: 'template',
      downloadUrl: '/resources/big5-security-policies.zip',
      readTime: '25 min',
      downloads: 3156,
      rating: 4.7,
      featured: true,
      tags: ['Policies', 'Templates', 'Governance', 'Compliance'],
      author: 'CyberCaution Policy Team',
      lastUpdated: '2024-12-08'
    }
  ];

  const allResources = [
    ...featuredResources,
    {
      id: 'vendor-risk-checklist',
      title: 'Third-Party Vendor Risk Assessment Checklist',
      description: 'Comprehensive checklist for evaluating cybersecurity risks in third-party vendors and suppliers',
      category: 'templates',
      type: 'checklist',
      downloadUrl: '/resources/vendor-risk-checklist.pdf',
      readTime: '15 min',
      downloads: 1456,
      rating: 4.6,
      featured: false,
      tags: ['Vendor Risk', 'Supply Chain', 'Assessment', 'Checklist'],
      author: 'Supply Chain Security Team',
      lastUpdated: '2024-12-05'
    },
    {
      id: 'backup-strategy-guide',
      title: 'Ransomware-Resilient Backup Strategy Guide',
      description: 'Best practices for implementing backup strategies that can withstand ransomware attacks',
      category: 'guides',
      type: 'guide',
      downloadUrl: '/resources/backup-strategy-guide.pdf',
      readTime: '35 min',
      downloads: 2234,
      rating: 4.8,
      featured: false,
      tags: ['Backup', 'Ransomware', 'Recovery', 'Best Practices'],
      author: 'Data Protection Team',
      lastUpdated: '2024-12-03'
    },
    {
      id: 'phishing-training-kit',
      title: 'Phishing Awareness Training Kit',
      description: 'Complete training materials for phishing awareness including slides, scenarios, and assessment tools',
      category: 'templates',
      type: 'template',
      downloadUrl: '/resources/phishing-training-kit.zip',
      readTime: '60 min',
      downloads: 1789,
      rating: 4.5,
      featured: false,
      tags: ['Phishing', 'Training', 'Awareness', 'Education'],
      author: 'Security Training Team',
      lastUpdated: '2024-11-28'
    }
  ];

  const filteredResources = allResources.filter(resource => {
    const matchesSearch = searchTerm === '' || 
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesType = selectedType === 'all' || resource.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const handleDownload = (resource) => {
    // Create downloadable content
    const content = `${resource.title}\n\n${resource.description}\n\nGenerated by CyberCaution Resources Center on ${new Date().toLocaleDateString()}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resource.title.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleViewResource = (resource) => {
    setViewingResource(resource);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <PageHeader
        title="CyberCaution Resources Center"
        description="Comprehensive library of security tools, documentation, guides, and templates to strengthen your cybersecurity posture"
        badge={{
          text: "Professional Security Resources",
          icon: BookOpen
        }}
        gradient="from-primary/10 to-accent/10"
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" onClick={() => setSelectedCategory('tools')}>
            <Wrench className="mr-2 h-5 w-5" />
            Explore Security Tools
          </Button>
          <Button variant="outline" size="lg" onClick={() => setSelectedCategory('guides')}>
            <BookOpen className="mr-2 h-5 w-5" />
            Browse Guides
          </Button>
        </div>
      </PageHeader>

      <div className="container mx-auto py-12">
        {/* Search and Filter Section */}
        <AnimatedSection type="fadeIn" delay={0.1}>
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search resources, tools, and documentation..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-3 w-full border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <div className="flex gap-2">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {resourceCategories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name} ({category.count})
                    </option>
                  ))}
                </select>
                
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {resourceTypes.map(type => (
                    <option key={type.id} value={type.id}>
                      {type.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              {resourceCategories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-primary text-white'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  <category.icon className="w-4 h-4 mr-2" />
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Featured Resources */}
        <AnimatedSection type="fadeIn" delay={0.2}>
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-foreground">Featured Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredResources.map((resource, index) => (
                <AnimatedItem key={resource.id} delay={index * 0.1}>
                  <Card className="h-full hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="bg-primary/10 p-2 rounded-lg">
                          <Star className="h-5 w-5 text-primary" />
                        </div>
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                          Featured
                        </span>
                      </div>
                      
                      <h3 className="text-lg font-semibold mb-2 text-foreground">{resource.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{resource.description}</p>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {resource.readTime}
                        </span>
                        <span className="flex items-center">
                          <Download className="w-3 h-3 mr-1" />
                          {resource.downloads.toLocaleString()}
                        </span>
                        <span className="flex items-center">
                          <Star className="w-3 h-3 mr-1 text-yellow-500" />
                          {resource.rating}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mb-4">
                        {resource.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <Button 
                        onClick={() => handleViewResource(resource)}
                        className="w-full"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Read Guide
                      </Button>
                    </CardContent>
                  </Card>
                </AnimatedItem>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* All Resources */}
        <AnimatedSection type="fadeIn" delay={0.3}>
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">
                {selectedCategory === 'all' ? 'All Resources' : resourceCategories.find(c => c.id === selectedCategory)?.name}
                <span className="text-muted-foreground ml-2">({filteredResources.length})</span>
              </h2>
              
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Advanced Filters
                </Button>
              </div>
            </div>

            {filteredResources.length > 0 ? (
              <div className="space-y-4">
                {filteredResources.map((resource, index) => (
                  <AnimatedItem key={resource.id} delay={index * 0.05}>
                    <Card className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex flex-col lg:flex-row items-start gap-4">
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="text-lg font-semibold text-foreground">{resource.title}</h3>
                              {resource.featured && (
                                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full flex items-center">
                                  <Star className="w-3 h-3 mr-1" />
                                  Featured
                                </span>
                              )}
                            </div>
                            
                            <p className="text-muted-foreground mb-3">{resource.description}</p>
                            
                            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                              <span className="flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {resource.readTime}
                              </span>
                              <span className="flex items-center">
                                <Download className="w-3 h-3 mr-1" />
                                {resource.downloads.toLocaleString()} downloads
                              </span>
                              <span className="flex items-center">
                                <Star className="w-3 h-3 mr-1 text-yellow-500" />
                                {resource.rating}
                              </span>
                              <span className="flex items-center">
                                <Users className="w-3 h-3 mr-1" />
                                {resource.author}
                              </span>
                            </div>
                            
                            <div className="flex flex-wrap gap-2">
                              {resource.tags.map(tag => (
                                <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          <div className="flex flex-col gap-2 w-full lg:w-auto">
                            <Button 
                              onClick={() => handleViewResource(resource)}
                              className="w-full lg:w-auto"
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              Read Resource
                            </Button>
                            <Button variant="outline" size="sm" className="w-full lg:w-auto">
                              <Download className="w-4 h-4 mr-2" />
                              Download
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </AnimatedItem>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No resources found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search terms or filters
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                    setSelectedType('all');
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </AnimatedSection>

        {/* Quick Access Section */}
        <AnimatedSection type="fadeIn" delay={0.4}>
          <div className="bg-muted/30 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-center text-foreground">Quick Access</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="text-center hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <Wrench className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Security Toolkit</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Professional security tools and utilities
                  </p>
                  <a href="/toolkit">
                    <Button variant="outline" size="sm" className="w-full">
                      View Tools
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </a>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <FileText className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Documentation</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Technical documentation and API references
                  </p>
                  <a href="/documentation">
                    <Button variant="outline" size="sm" className="w-full">
                      View Docs
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </a>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <Shield className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Security Guides</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Implementation guides and best practices
                  </p>
                  <a href="/guides">
                    <Button variant="outline" size="sm" className="w-full">
                      View Guides
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </a>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <ExternalLink className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Main Platform</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Access the full CyberCaution platform
                  </p>
                  <a href="https://cybercaution.com" target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm" className="w-full">
                      Go to Platform
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Content Viewer Modal */}
      <ContentViewer
        isOpen={!!viewingResource}
        onClose={() => setViewingResource(null)}
        resource={viewingResource || {}}
      />
    </div>
  );
};

export default ResourcesLanding;