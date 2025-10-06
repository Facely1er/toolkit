import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import PageHeader from '../../components/PageHeader';
import AnimatedSection from '../../utils/AnimatedSection';
import AnimatedItem from '../../utils/AnimatedItem';
import ContentViewer from '../../components/ContentViewer';
import {
  Shield,
  AlertTriangle,
  Lock,
  Users,
  Network,
  Database,
  FileText,
  Download,
  Eye,
  Star,
  Clock,
  Search,
  Filter,
  CheckCircle,
  Target,
  Award,
  BookOpen,
  Lightbulb
} from 'lucide-react';

const SecurityGuides = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFramework, setSelectedFramework] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [viewingGuide, setViewingGuide] = useState(null);

  const frameworks = [
    { id: 'all', name: 'All Frameworks' },
    { id: 'nist', name: 'NIST Framework' },
    { id: 'cisa', name: 'CISA Guidance' },
    { id: 'iso27001', name: 'ISO 27001' },
    { id: 'soc2', name: 'SOC 2' },
    { id: 'pci', name: 'PCI DSS' }
  ];

  const difficultyLevels = [
    { id: 'all', name: 'All Levels' },
    { id: 'beginner', name: 'Beginner' },
    { id: 'intermediate', name: 'Intermediate' },
    { id: 'advanced', name: 'Advanced' },
    { id: 'expert', name: 'Expert' }
  ];

  const securityGuides = [
    {
      id: 'nist-csf-implementation',
      title: 'NIST CSF 2.0 Implementation Guide',
      description: 'Step-by-step guide to implementing the NIST Cybersecurity Framework 2.0 in your organization',
      framework: 'nist',
      difficulty: 'intermediate',
      readTime: '45 min',
      downloads: 3245,
      rating: 4.9,
      lastUpdated: '2024-12-15',
      featured: true,
      tags: ['NIST CSF', 'Implementation', 'Framework', 'Best Practices'],
      icon: Shield,
      color: 'blue',
      author: 'CyberCaution Security Team'
    },
    {
      id: 'ransomware-protection',
      title: 'Comprehensive Ransomware Protection Guide',
      description: 'Complete guide to protecting your organization from ransomware attacks using CISA recommendations',
      framework: 'cisa',
      difficulty: 'intermediate',
      readTime: '40 min',
      downloads: 2891,
      rating: 4.8,
      lastUpdated: '2024-12-12',
      featured: true,
      tags: ['Ransomware', 'CISA', 'Protection', 'Incident Response'],
      icon: AlertTriangle,
      color: 'red',
      author: 'ERMITS IR Team'
    },
    {
      id: 'zero-trust-architecture',
      title: 'Zero Trust Architecture Implementation',
      description: 'Practical guide to implementing zero trust security architecture in enterprise environments',
      framework: 'nist',
      difficulty: 'advanced',
      readTime: '60 min',
      downloads: 1876,
      rating: 4.7,
      lastUpdated: '2024-12-10',
      featured: true,
      tags: ['Zero Trust', 'Architecture', 'NIST SP 800-207', 'Security'],
      icon: Lock,
      color: 'green',
      author: 'CyberCaution Architecture Team'
    },
    {
      id: 'security-awareness-program',
      title: 'Building a Security Awareness Program',
      description: 'Guide to creating and maintaining an effective security awareness and training program',
      framework: 'nist',
      difficulty: 'beginner',
      readTime: '30 min',
      downloads: 2134,
      rating: 4.6,
      lastUpdated: '2024-12-08',
      featured: false,
      tags: ['Training', 'Awareness', 'Human Factor', 'Education'],
      icon: Users,
      color: 'purple',
      author: 'CyberCaution Training Team'
    },
    {
      id: 'network-segmentation',
      title: 'Network Segmentation Best Practices',
      description: 'Comprehensive guide to implementing effective network segmentation for security',
      framework: 'nist',
      difficulty: 'advanced',
      readTime: '50 min',
      downloads: 1567,
      rating: 4.5,
      lastUpdated: '2024-12-05',
      featured: false,
      tags: ['Network Security', 'Segmentation', 'Architecture', 'Defense'],
      icon: Network,
      color: 'indigo',
      author: 'Network Security Team'
    },
    {
      id: 'data-protection-guide',
      title: 'Data Protection and Privacy Guide',
      description: 'Best practices for protecting sensitive data and ensuring privacy compliance',
      framework: 'iso27001',
      difficulty: 'intermediate',
      readTime: '35 min',
      downloads: 1823,
      rating: 4.7,
      lastUpdated: '2024-12-03',
      featured: false,
      tags: ['Data Protection', 'Privacy', 'GDPR', 'Compliance'],
      icon: Database,
      color: 'teal',
      author: 'Data Protection Office'
    },
    {
      id: 'incident-response-planning',
      title: 'Incident Response Planning Guide',
      description: 'Complete guide to developing and maintaining an effective incident response capability',
      framework: 'nist',
      difficulty: 'intermediate',
      readTime: '55 min',
      downloads: 2456,
      rating: 4.8,
      lastUpdated: '2024-12-01',
      featured: false,
      tags: ['Incident Response', 'Planning', 'NIST SP 800-61', 'Procedures'],
      icon: Target,
      color: 'orange',
      author: 'Incident Response Team'
    },
    {
      id: 'supply-chain-security',
      title: 'Supply Chain Security Assessment',
      description: 'Guide to assessing and managing cybersecurity risks in your supply chain',
      framework: 'nist',
      difficulty: 'advanced',
      readTime: '40 min',
      downloads: 1345,
      rating: 4.6,
      lastUpdated: '2024-11-28',
      featured: false,
      tags: ['Supply Chain', 'Risk Management', 'Third Party', 'Assessment'],
      icon: Network,
      color: 'blue',
      author: 'Supply Chain Security Team'
    }
  ];

  const filteredGuides = securityGuides.filter(guide => {
    const matchesSearch = searchTerm === '' || 
      guide.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guide.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guide.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFramework = selectedFramework === 'all' || guide.framework === selectedFramework;
    const matchesDifficulty = selectedDifficulty === 'all' || guide.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesFramework && matchesDifficulty;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'intermediate': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'advanced': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300';
      case 'expert': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  const handleViewGuide = (guide) => {
    setViewingGuide(guide);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <PageHeader
        title="Security Guides"
        description="Practical implementation guides and best practices for cybersecurity frameworks and controls"
        badge={{
          text: "Security Implementation Guides",
          icon: BookOpen
        }}
        gradient="from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30"
      />

      <div className="container mx-auto py-12">
        {/* Search and Filter Section */}
        <AnimatedSection type="fadeIn" delay={0.1}>
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search security guides..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-3 w-full border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              
              <div className="flex gap-2">
                <select
                  value={selectedFramework}
                  onChange={(e) => setSelectedFramework(e.target.value)}
                  className="px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  {frameworks.map(framework => (
                    <option key={framework.id} value={framework.id}>
                      {framework.name}
                    </option>
                  ))}
                </select>
                
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  {difficultyLevels.map(level => (
                    <option key={level.id} value={level.id}>
                      {level.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Featured Guides */}
        <AnimatedSection type="fadeIn" delay={0.2}>
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-foreground">Featured Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {securityGuides.filter(guide => guide.featured).map((guide, index) => (
                <AnimatedItem key={guide.id} delay={index * 0.1}>
                  <Card className="h-full hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className={`p-2 rounded-lg bg-${guide.color}-100 dark:bg-${guide.color}-900/30`}>
                          <guide.icon className={`h-6 w-6 text-${guide.color}-600 dark:text-${guide.color}-400`} />
                        </div>
                        <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full flex items-center">
                          <Star className="w-3 h-3 mr-1" />
                          Featured
                        </span>
                      </div>
                      
                      <h3 className="text-lg font-semibold mb-2 text-foreground">{guide.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{guide.description}</p>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {guide.readTime}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(guide.difficulty)}`}>
                          {guide.difficulty}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mb-4">
                        {guide.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          <Eye className="w-4 h-4 mr-2" />
                          Preview
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </AnimatedItem>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* All Guides */}
        <AnimatedSection type="fadeIn" delay={0.3}>
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">
                All Security Guides
                <span className="text-muted-foreground ml-2">({filteredGuides.length})</span>
              </h2>
            </div>

            {filteredGuides.length > 0 ? (
              <div className="space-y-4">
                {filteredGuides.map((guide, index) => (
                  <AnimatedItem key={guide.id} delay={index * 0.05}>
                    <Card className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex flex-col lg:flex-row items-start gap-4">
                          <div className={`p-3 rounded-lg bg-${guide.color}-100 dark:bg-${guide.color}-900/30`}>
                            <guide.icon className={`h-8 w-8 text-${guide.color}-600 dark:text-${guide.color}-400`} />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="text-lg font-semibold text-foreground">{guide.title}</h3>
                              {guide.featured && (
                                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full flex items-center ml-2">
                                  <Star className="w-3 h-3 mr-1" />
                                  Featured
                                </span>
                              )}
                            </div>
                            
                            <p className="text-muted-foreground mb-3">{guide.description}</p>
                            
                            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                              <span className="flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {guide.readTime}
                              </span>
                              <span className="flex items-center">
                                <Download className="w-3 h-3 mr-1" />
                                {guide.downloads.toLocaleString()} downloads
                              </span>
                              <span className="flex items-center">
                                <Star className="w-3 h-3 mr-1 text-yellow-500" />
                                {guide.rating}
                              </span>
                              <span>Updated: {guide.lastUpdated}</span>
                            </div>
                            
                            <div className="flex items-center gap-2 mb-3">
                              <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(guide.difficulty)}`}>
                                {guide.difficulty}
                              </span>
                              <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                                {frameworks.find(f => f.id === guide.framework)?.name}
                              </span>
                            </div>
                            
                            <div className="flex flex-wrap gap-2">
                              {guide.tags.map(tag => (
                                <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          <div className="flex flex-col gap-2 w-full lg:w-auto">
                            <Button onClick={() => handleViewGuide(guide)} className="w-full lg:w-auto">
                              <BookOpen className="w-4 h-4 mr-2" />
                              Read Guide
                            </Button>
                            <Button variant="outline" size="sm" className="w-full lg:w-auto">
                              <Download className="w-4 h-4 mr-2" />
                              Download PDF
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
                <h3 className="text-lg font-medium text-foreground mb-2">No guides found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search terms or filters
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedFramework('all');
                    setSelectedDifficulty('all');
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </AnimatedSection>

        {/* Quick Tips Section */}
        <AnimatedSection type="fadeIn" delay={0.4}>
          <div className="bg-muted/30 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-center text-foreground">Implementation Tips</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-green-100 dark:bg-green-900/30 rounded-full p-4 inline-block mb-4">
                  <Lightbulb className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Start Small</h3>
                <p className="text-sm text-muted-foreground">
                  Begin with foundational controls before implementing advanced features
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-blue-100 dark:bg-blue-900/30 rounded-full p-4 inline-block mb-4">
                  <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Involve Teams</h3>
                <p className="text-sm text-muted-foreground">
                  Engage stakeholders across IT, security, and business units
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-purple-100 dark:bg-purple-900/30 rounded-full p-4 inline-block mb-4">
                  <Target className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Measure Progress</h3>
                <p className="text-sm text-muted-foreground">
                  Use metrics and KPIs to track implementation success
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-orange-100 dark:bg-orange-900/30 rounded-full p-4 inline-block mb-4">
                  <Award className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Stay Updated</h3>
                <p className="text-sm text-muted-foreground">
                  Regularly review and update security practices
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Content Viewer Modal */}
      <ContentViewer
        isOpen={!!viewingGuide}
        onClose={() => setViewingGuide(null)}
        resource={viewingGuide || {}}
      />
    </div>
  );
};

export default SecurityGuides;