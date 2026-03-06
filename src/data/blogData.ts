import blogFeatured from "@/assets/blog-featured.jpg";
import blogSupplyChain from "@/assets/blog-supply-chain.jpg";
import blogQuality from "@/assets/blog-quality.jpg";
import blogTechnology from "@/assets/blog-technology.jpg";
import blogCompliance from "@/assets/blog-compliance.jpg";

export interface Article {
  slug: string;
  title: string;
  preview: string;
  content: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const categories = [
  { name: "Market Insights", count: 3 },
  { name: "Supply Chain", count: 4 },
  { name: "Compliance", count: 2 },
  { name: "Technology", count: 3 },
  { name: "Quality Assurance", count: 2 },
];

export const articles: Article[] = [
  {
    slug: "navigating-defence-procurement-eu-2026",
    title: "Navigating Defence Procurement in EU Markets 2026",
    preview: "Understanding the evolving landscape of defence procurement regulations across European Union member states and the implications for suppliers and contractors.",
    content: `The European defence procurement landscape is undergoing significant transformation in 2026. With increased defence budgets across NATO member states and evolving regulatory frameworks, suppliers and contractors face both unprecedented opportunities and complex challenges.

## Key Regulatory Changes

The EU's updated Defence Procurement Directive has introduced several important changes that affect how member states conduct procurement for defence and security equipment. These changes aim to increase competition, transparency, and cross-border collaboration.

### Increased Budget Allocations

Following geopolitical developments, most EU member states have committed to meeting or exceeding the 2% GDP defence spending target. This translates to billions of euros in new procurement opportunities across the continent.

### Cross-Border Collaboration

New frameworks encourage joint procurement initiatives between member states, creating opportunities for suppliers who can navigate multi-national requirements and compliance standards.

## Implications for Suppliers

For suppliers looking to enter or expand in European defence markets, understanding these regulatory changes is crucial. Key considerations include:

- **Compliance Requirements**: Updated certification and compliance frameworks require suppliers to invest in quality management systems and security clearances.
- **Supply Chain Transparency**: Increased emphasis on supply chain visibility means suppliers must demonstrate traceability throughout their operations.
- **Technology Standards**: New interoperability requirements demand adherence to NATO and EU technical standards.

## Looking Ahead

The defence procurement landscape will continue to evolve as geopolitical realities shape policy decisions. Suppliers who invest in understanding these dynamics and building relationships with key stakeholders will be best positioned to capitalize on emerging opportunities.`,
    category: "Market Insights",
    date: "March 15, 2026",
    author: "Anna Virtanen",
    readTime: "8 min read",
    image: blogFeatured,
    featured: true,
  },
  {
    slug: "supply-chain-resilience-defence",
    title: "Supply Chain Resilience in Defence Industry",
    preview: "Best practices for building robust supply chains that can withstand global disruptions while maintaining quality and compliance standards.",
    content: `Building resilient supply chains in the defence industry has never been more critical. Global disruptions—from pandemics to geopolitical tensions—have exposed vulnerabilities that demand strategic responses.

## The Resilience Imperative

Defence supply chains face unique challenges: stringent quality requirements, security classifications, long lead times, and limited supplier bases. These constraints make traditional resilience strategies insufficient.

## Key Strategies

### Diversified Supplier Networks
Rather than relying on single-source suppliers, organizations should develop qualified secondary and tertiary sources for critical components. This requires investment in supplier development and qualification processes.

### Digital Supply Chain Visibility
Implementing real-time monitoring systems enables organizations to identify and respond to disruptions before they impact production. Technologies like IoT sensors and blockchain-based traceability are becoming essential tools.

### Strategic Inventory Management
Balancing just-in-time efficiency with buffer stock for critical components requires sophisticated demand forecasting and risk assessment capabilities.

### Nearshoring Initiatives
European defence organizations are increasingly looking to regional suppliers to reduce dependency on distant manufacturing centers, creating opportunities for European manufacturers.

## Building for the Future

Resilience isn't a one-time investment—it's an ongoing commitment to continuous improvement, relationship building, and strategic planning. Organizations that embrace this mindset will be better positioned to meet both current challenges and future uncertainties.`,
    category: "Supply Chain",
    date: "March 10, 2026",
    author: "Rajesh Kumar",
    readTime: "6 min read",
    image: blogSupplyChain,
  },
  {
    slug: "quality-standards-defence-sourcing",
    title: "Quality Standards in Defence Components Sourcing",
    preview: "Critical quality certifications and testing protocols required for defence industry components and how to ensure compliance.",
    content: `Quality standards in defence component sourcing are non-negotiable. Understanding and meeting these requirements is essential for any supplier seeking to serve defence customers.

## Essential Certifications

### AS9100 / EN 9100
The aerospace and defence quality management standard builds upon ISO 9001 with additional requirements specific to the industry, including configuration management, risk management, and project management.

### AQAP Standards
NATO's Allied Quality Assurance Publications define quality requirements for defence procurement across NATO member states. Key standards include AQAP-2110 for quality management and AQAP-2210 for software.

### ITAR and EAR Compliance
For components with US origin or technology, International Traffic in Arms Regulations and Export Administration Regulations compliance is mandatory.

## Testing and Validation

Defence components undergo rigorous testing protocols including environmental testing, reliability analysis, and destructive/non-destructive examination. Suppliers must demonstrate their testing capabilities and maintain detailed documentation.

## Continuous Compliance

Maintaining quality certifications requires ongoing commitment to process improvement, regular audits, and investment in training and equipment. Organizations should view compliance not as a burden but as a competitive advantage that demonstrates reliability and professionalism.`,
    category: "Quality Assurance",
    date: "March 5, 2026",
    author: "Anna Virtanen",
    readTime: "7 min read",
    image: blogQuality,
  },
  {
    slug: "technology-modern-defence-procurement",
    title: "The Role of Technology in Modern Defence Procurement",
    preview: "How digital platforms and AI are transforming the way defence contractors source components and manage supplier relationships.",
    content: `Technology is revolutionizing defence procurement, from supplier discovery to contract management. Digital platforms and artificial intelligence are creating new efficiencies and capabilities.

## Digital Transformation in Procurement

### E-Procurement Platforms
Modern procurement platforms streamline the entire sourcing process, from RFQ distribution to bid evaluation. These systems reduce cycle times and improve transparency.

### AI-Powered Supplier Discovery
Artificial intelligence algorithms can analyze vast databases to identify potential suppliers based on capabilities, certifications, and track records. This dramatically expands the pool of qualified suppliers.

### Predictive Analytics
Machine learning models can forecast supply chain disruptions, price fluctuations, and demand patterns, enabling proactive decision-making.

## Cybersecurity Considerations

As procurement moves digital, cybersecurity becomes paramount. Defence organizations must ensure their digital procurement systems meet stringent security requirements, including data encryption, access controls, and compliance with frameworks like NIST and ISO 27001.

## The Human Element

While technology enhances efficiency, the human element remains crucial. Building trust-based relationships, understanding cultural nuances, and exercising judgment in complex situations are capabilities that technology augments but cannot replace.`,
    category: "Technology",
    date: "February 28, 2026",
    author: "Rajesh Kumar",
    readTime: "5 min read",
    image: blogTechnology,
  },
  {
    slug: "export-controls-compliance-guide",
    title: "Export Controls and Compliance: A Practical Guide",
    preview: "Navigating the complex world of export controls, dual-use items, and international compliance requirements in defence trade.",
    content: `Export controls are a critical aspect of international defence trade. Understanding and complying with these regulations is essential for any organization involved in cross-border defence transactions.

## Understanding Export Control Frameworks

### EU Dual-Use Regulation
The EU's updated dual-use regulation governs the export of items that can be used for both civilian and military purposes. It includes enhanced due diligence requirements and new controls on cyber-surveillance technologies.

### National Export Control Lists
Each EU member state maintains its own military list alongside the EU Common Military List. Understanding the interplay between national and EU-level controls is essential for compliance.

### Wassenaar Arrangement
This multilateral export control regime coordinates export controls among participating states for conventional arms and dual-use goods and technologies.

## Practical Compliance Steps

1. **Classification**: Determine whether your products fall under controlled categories
2. **Screening**: Verify end-users against sanctions and denied party lists
3. **Licensing**: Apply for necessary export licenses well in advance
4. **Record Keeping**: Maintain detailed records of all controlled exports
5. **Training**: Ensure all relevant staff understand their compliance obligations

## Consequences of Non-Compliance

Violations can result in severe penalties including criminal prosecution, substantial fines, debarment from government contracts, and reputational damage. Investing in robust compliance programs is not optional—it's a business imperative.`,
    category: "Compliance",
    date: "February 22, 2026",
    author: "Anna Virtanen",
    readTime: "9 min read",
    image: blogCompliance,
  },
];
