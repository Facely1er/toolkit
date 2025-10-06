import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import PageHeader from '../../components/PageHeader';
import SEOHead from '../../components/SEOHead';
import { 
  Headphones, 
  Mail, 
  MessageSquare, 
  Book, 
  ExternalLink,
  Clock,
  CheckCircle,
  AlertTriangle,
  Info,
  HelpCircle,
  FileText,
  Users,
  Zap
} from 'lucide-react';

const SupportPage: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const supportChannels = [
    {
      icon: Book,
      title: 'Documentation',
      description: 'Comprehensive guides and API documentation',
      action: 'Browse Docs',
      href: '/documentation',
      estimatedTime: 'Self-service',
      availability: '24/7'
    },
    {
      icon: MessageSquare,
      title: 'Community Forum',
      description: 'Get help from the community and experts',
      action: 'Visit Forum',
      href: 'https://community.cybercaution.com',
      external: true,
      estimatedTime: '< 2 hours',
      availability: '24/7'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Direct support for technical issues',
      action: 'Send Email',
      href: 'mailto:support@cybercaution.com',
      estimatedTime: '< 24 hours',
      availability: 'Business hours'
    },
    {
      icon: Headphones,
      title: 'Priority Support',
      description: 'Premium support for enterprise customers',
      action: 'Contact Sales',
      href: 'https://cybercaution.com/contact',
      external: true,
      estimatedTime: '< 4 hours',
      availability: 'Business hours'
    }
  ];

  const faqItems = [
    {
      question: 'How do I get started with the CyberCaution toolkit?',
      answer: 'Visit our toolkit page and explore the available security tools. Most tools require no setup and can be used immediately. For detailed guidance, check out our getting started guide in the documentation section.',
      category: 'Getting Started'
    },
    {
      question: 'Are the security tools really free to use?',
      answer: 'Yes! All tools in the CyberCaution Resources Center are completely free with no usage limits. Some advanced enterprise features may require a subscription to the main platform.',
      category: 'Pricing'
    },
    {
      question: 'Can I integrate these tools with my existing security infrastructure?',
      answer: 'Many of our tools support integration through APIs and standard protocols. Check the specific tool documentation for integration details and supported formats.',
      category: 'Integration'
    },
    {
      question: 'How often are the tools and documentation updated?',
      answer: 'We continuously update our tools and documentation. Security tools receive regular updates, and documentation is reviewed monthly. Critical security updates are applied immediately.',
      category: 'Updates'
    },
    {
      question: 'What support is available for technical issues?',
      answer: 'We offer multiple support channels including documentation, community forums, and direct email support. Enterprise customers receive priority support with faster response times.',
      category: 'Support'
    },
    {
      question: 'Can I use these tools for commercial purposes?',
      answer: 'Yes, our tools are available for both personal and commercial use. Enterprise customers may access additional features and support through our main platform.',
      category: 'Licensing'
    }
  ];

  const troubleshootingGuides = [
    {
      title: 'Tool Not Loading',
      description: 'Common issues with tool loading and browser compatibility',
      steps: [
        'Clear your browser cache and cookies',
        'Disable browser extensions temporarily',
        'Try using an incognito/private window',
        'Ensure JavaScript is enabled',
        'Check if your browser is supported (Chrome, Firefox, Safari, Edge)'
      ]
    },
    {
      title: 'Data Export Issues',
      description: 'Problems with exporting reports and data',
      steps: [
        'Check that pop-ups are allowed for this site',
        'Ensure you have sufficient browser permissions',
        'Try a different file format (PDF, JSON, CSV)',
        'Verify you have write permissions to the download folder'
      ]
    },
    {
      title: 'Integration Problems',
      description: 'Issues connecting tools to external systems',
      steps: [
        'Verify API credentials and permissions',
        'Check network connectivity and firewall settings',
        'Ensure the target system supports the required protocols',
        'Review the integration documentation for specific requirements'
      ]
    }
  ];

  const handleSubmitSupport = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Reset form
      setEmail('');
      setMessage('');
      setSelectedTopic('');
      
      alert('Support request submitted successfully! We\'ll get back to you within 24 hours.');
    } catch (error) {
      alert('Failed to submit support request. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Support & Help"
        description="Get help with CyberCaution Resources Center tools and documentation. Access community support, documentation, and technical assistance."
        keywords="cybersecurity support, technical help, documentation, community forum, security tools help"
      />

      {/* Header */}
      <PageHeader
        title="How can we help you?"
        description="Find answers, get support, and learn how to make the most of CyberCaution Resources Center"
        badge={{
          text: "Support & Help Center",
          icon: Headphones
        }}
        gradient="from-purple-50 to-indigo-50 dark:from-purple-950/30 dark:to-indigo-950/30"
      />

      <div className="container mx-auto py-12">
        {/* Support Channels */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Get Support</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportChannels.map((channel, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="bg-primary/10 rounded-full p-4 inline-block mb-4">
                    <channel.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{channel.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{channel.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Response time:</span>
                      <span className="font-medium">{channel.estimatedTime}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Availability:</span>
                      <span className="font-medium">{channel.availability}</span>
                    </div>
                  </div>
                  
                  <a
                    href={channel.href}
                    target={channel.external ? '_blank' : '_self'}
                    rel={channel.external ? 'noopener noreferrer' : undefined}
                    className="block"
                  >
                    <Button className="w-full">
                      {channel.action}
                      {channel.external && <ExternalLink className="ml-2 h-4 w-4" />}
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Mail className="h-5 w-5 mr-2" />
                Quick Contact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitSupport} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                    placeholder="your@email.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Topic
                  </label>
                  <select
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  >
                    <option value="">Select a topic</option>
                    <option value="tool-issue">Tool Issue</option>
                    <option value="integration">Integration Help</option>
                    <option value="documentation">Documentation</option>
                    <option value="feature-request">Feature Request</option>
                    <option value="bug-report">Bug Report</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Message
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    rows={4}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                    placeholder="Describe your issue or question..."
                  />
                </div>
                
                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* System Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="h-5 w-5 mr-2" />
                System Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-foreground">Toolkit Services</span>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    <span className="text-green-600 font-medium">Operational</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-foreground">Documentation</span>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    <span className="text-green-600 font-medium">Operational</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-foreground">Resource Downloads</span>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    <span className="text-green-600 font-medium">Operational</span>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-border">
                  <a
                    href="https://status.cybercaution.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline text-sm flex items-center"
                  >
                    View detailed status page
                    <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqItems.map((faq, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <HelpCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
                      <span className="inline-block mt-2 px-2 py-1 bg-muted text-muted-foreground rounded text-xs">
                        {faq.category}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Troubleshooting Guides */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Troubleshooting Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {troubleshootingGuides.map((guide, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <FileText className="h-5 w-5 mr-2 text-orange-600" />
                    {guide.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">{guide.description}</p>
                  <div className="space-y-2">
                    {guide.steps.map((step, stepIndex) => (
                      <div key={stepIndex} className="flex items-start space-x-2">
                        <span className="bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                          {stepIndex + 1}
                        </span>
                        <span className="text-sm text-foreground">{step}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <Card className="bg-muted/30">
          <CardHeader>
            <CardTitle className="text-center">Still need help?</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground mb-6">
              Our support team is here to help with any questions about CyberCaution Resources Center
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:support@cybercaution.com">
                <Button>
                  <Mail className="mr-2 h-4 w-4" />
                  Email Support
                </Button>
              </a>
              <a href="https://cybercaution.com/contact" target="_blank" rel="noopener noreferrer">
                <Button variant="outline">
                  <Users className="mr-2 h-4 w-4" />
                  Contact Sales
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SupportPage;