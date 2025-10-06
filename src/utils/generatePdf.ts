import jsPDF from 'jspdf';
import 'jspdf-autotable';

interface PDFGenerationOptions {
  title: string;
  subtitle?: string;
  author?: string;
  subject?: string;
  keywords?: string[];
  creator?: string;
}

export const generatePolicyPdf = (policyContent: string, options: PDFGenerationOptions) => {
  try {
    const doc = new jsPDF();
    
    // Set document properties
    doc.setProperties({
      title: options.title,
      subject: options.subject || 'CyberCaution Security Policy',
      author: options.author || 'CyberCaution Resources Center',
      keywords: options.keywords?.join(', ') || 'cybersecurity, policy, compliance',
      creator: options.creator || 'CyberCaution Policy Generator'
    });

    // Header
    doc.setFontSize(20);
    doc.setFont(undefined, 'bold');
    doc.text(options.title, 20, 30);
    
    if (options.subtitle) {
      doc.setFontSize(14);
      doc.setFont(undefined, 'normal');
      doc.text(options.subtitle, 20, 45);
    }

    // Generated timestamp
    doc.setFontSize(10);
    doc.setTextColor(128, 128, 128);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 60);
    doc.text('Powered by CyberCaution Resources Center', 20, 68);

    // Content
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'normal');
    
    // Split content into lines that fit the page width
    const pageWidth = doc.internal.pageSize.width - 40; // 20px margin on each side
    const lines = doc.splitTextToSize(policyContent, pageWidth);
    
    let yPosition = 85;
    const lineHeight = 7;
    const pageHeight = doc.internal.pageSize.height - 40; // Leave margin at bottom

    lines.forEach((line: string) => {
      if (yPosition > pageHeight) {
        doc.addPage();
        yPosition = 30;
      }
      
      doc.text(line, 20, yPosition);
      yPosition += lineHeight;
    });

    // Footer on last page
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(128, 128, 128);
      doc.text(
        `Page ${i} of ${pageCount} | CyberCaution Resources Center | resources.cybercaution.com`,
        20,
        doc.internal.pageSize.height - 15
      );
    }

    return doc;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw new Error('Failed to generate PDF document');
  }
};

export const generateOnboardingGuidePdf = (
  title: string,
  version: string,
  lastUpdated: string,
  estimatedReadTime: string,
  roleTitle: string
) => {
  const content = `
${title}

Version: ${version}
Last Updated: ${lastUpdated}
Estimated Read Time: ${estimatedReadTime}
Role: ${roleTitle}

OVERVIEW
Welcome to CyberCaution Resources Center! This comprehensive guide will help you maximize the value of our security tools and resources.

GETTING STARTED
1. Explore the Toolkit - Browse our collection of professional security tools
2. Access Documentation - Review technical documentation and API references
3. Security Guides - Implementation guides for cybersecurity frameworks
4. Resource Library - Templates, checklists, and downloadable resources

KEY FEATURES
- Professional Security Tools
- Comprehensive Documentation
- Implementation Guides
- Resource Templates
- Community Support

SUPPORT
For additional help and support:
- Documentation: resources.cybercaution.com/documentation
- Support: support@cybercaution.com
- Community: community.cybercaution.com

© 2024 ERMITS LLC. All rights reserved.
  `;

  const options: PDFGenerationOptions = {
    title,
    subtitle: `User Onboarding Guide - ${roleTitle}`,
    author: 'CyberCaution Resources Center',
    subject: 'User Onboarding and Training Guide',
    keywords: ['onboarding', 'training', 'cybersecurity', 'user guide'],
    creator: 'CyberCaution Resources Center'
  };

  const doc = generatePolicyPdf(content, options);
  
  // Download the PDF
  doc.save(`${title.replace(/\s+/g, '_')}_${roleTitle.replace(/\s+/g, '_')}.pdf`);
};