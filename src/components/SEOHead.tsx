import React from 'react';
import { useLocation } from 'react-router-dom';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  type?: string;
  noindex?: boolean;
}

const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  keywords,
  image = '/cybercaution.png',
  type = 'website',
  noindex = false
}) => {
  const location = useLocation();
  const currentUrl = `https://resources.cybercaution.com${location.pathname}`;
  
  const defaultTitle = 'CyberCaution™ Resources Center - Security Tools & Documentation';
  const defaultDescription = 'Professional security tools, comprehensive documentation, and implementation guides. Access free cybersecurity tools, NIST frameworks, and best practices.';
  const defaultKeywords = 'cybersecurity, security tools, NIST framework, security documentation, incident response, compliance, security assessment, cybersecurity resources';
  
  const finalTitle = title ? `${title} | CyberCaution Resources` : defaultTitle;
  const finalDescription = description || defaultDescription;
  const finalKeywords = keywords || defaultKeywords;

  React.useEffect(() => {
    // Update document title
    document.title = finalTitle;

    // Update meta tags
    updateMetaTag('description', finalDescription);
    updateMetaTag('keywords', finalKeywords);
    
    // Open Graph
    updateMetaTag('og:title', finalTitle, 'property');
    updateMetaTag('og:description', finalDescription, 'property');
    updateMetaTag('og:url', currentUrl, 'property');
    updateMetaTag('og:type', type, 'property');
    updateMetaTag('og:image', image, 'property');
    updateMetaTag('og:site_name', 'CyberCaution Resources Center', 'property');
    
    // Twitter Card
    updateMetaTag('twitter:card', 'summary_large_image', 'name');
    updateMetaTag('twitter:title', finalTitle, 'name');
    updateMetaTag('twitter:description', finalDescription, 'name');
    updateMetaTag('twitter:image', image, 'name');
    
    // Additional SEO
    updateMetaTag('robots', noindex ? 'noindex,nofollow' : 'index,follow');
    updateMetaTag('canonical', currentUrl, 'rel', 'link');
    
    // Structured data
    updateStructuredData(finalTitle, finalDescription, currentUrl, image);
    
  }, [finalTitle, finalDescription, finalKeywords, currentUrl, image, type, noindex]);

  return null; // This component doesn't render anything
};

const updateMetaTag = (property: string, content: string, attr: string = 'name', tagType: string = 'meta') => {
  let element = document.querySelector(`${tagType}[${attr}="${property}"]`);
  
  if (tagType === 'link') {
    if (!element) {
      element = document.createElement('link');
      element.setAttribute(attr, property);
      document.head.appendChild(element);
    }
    (element as HTMLLinkElement).href = content;
  } else {
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attr, property);
      document.head.appendChild(element);
    }
    (element as HTMLMetaElement).content = content;
  }
};

const updateStructuredData = (title: string, description: string, url: string, image: string) => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "CyberCaution Resources Center",
    "description": description,
    "url": "https://resources.cybercaution.com",
    "publisher": {
      "@type": "Organization",
      "name": "ERMITS LLC",
      "logo": {
        "@type": "ImageObject",
        "url": image
      }
    },
    "mainEntity": {
      "@type": "SoftwareApplication",
      "name": title,
      "description": description,
      "url": url,
      "applicationCategory": "SecurityApplication",
      "operatingSystem": "Web",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      }
    }
  };

  let script = document.querySelector('script[type="application/ld+json"]');
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(structuredData);
};

export default SEOHead;