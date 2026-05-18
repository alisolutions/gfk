import { Search, Wrench, ShieldCheck, Factory, Truck, Palette, BrainCircuit } from 'lucide-react';

export const services = [
  {
    id: "search",
    name: "Sourcing & Procurement",
    icon: Search,
    image: "/images/service_sourcing_1779054390671.png",
    tagline: "Finding and securing the right suppliers for your specifications",
    description: [
      "We identify the most capable manufacturing partners across Asia tailored to your specific product requirements and quality standards.",
      "Our systematic vetting process evaluates technical capabilities, financial stability, and compliance with international labor and environmental standards."
    ],
    items: [
      "Supplier identification and shortlisting",
      "Factory capability audits",
      "Background checks and compliance verification",
      "Request for Quotation (RFQ) management"
    ]
  },
  {
    id: "wrench",
    name: "Product Development",
    icon: Wrench,
    image: "/images/service_qa_1779054406308.png",
    tagline: "From concept sketch to production-ready prototypes",
    description: [
      "Transform your ideas into market-ready products with our engineering and design teams working directly with factory technicians.",
      "We manage the entire iterative prototyping phase, ensuring your specifications are perfectly understood and executed before mass production begins."
    ],
    items: [
      "CAD design and 3D modeling",
      "Material selection and sourcing",
      "Rapid prototyping",
      "Tooling and mold development"
    ]
  },
  {
    id: "shieldcheck",
    name: "Quality Assurance",
    icon: ShieldCheck,
    image: "/images/blog_2_1779054361545.png",
    tagline: "Pre-production through pre-shipment inspections, AQL-compliant",
    description: [
      "Our certified inspectors are physically present on the factory floor to ensure every batch meets your exact specifications and international standards.",
      "We implement rigorous AQL (Acceptable Quality Limit) frameworks to catch defects before your products ever leave the manufacturing facility."
    ],
    items: [
      "First Article Inspection (FAI)",
      "During Production Inspection (DUPRO)",
      "Pre-Shipment Inspection (PSI)",
      "Container Loading Check (CLC)"
    ]
  },
  {
    id: "factory",
    name: "Manufacturing Solutions",
    icon: Factory,
    image: "/images/blog_1_1779054346783.png",
    tagline: "OEM, ODM, white-label, and general production runs",
    description: [
      "Whether you are building a custom product from scratch or white-labeling existing designs, we oversee the entire production lifecycle.",
      "We act as your extended manufacturing arm, managing timelines, raw material planning, and resolving production bottlenecks in real-time."
    ],
    items: [
      "OEM and ODM project management",
      "Production timeline optimization",
      "Raw material and component sourcing",
      "Capacity planning and scale-up"
    ]
  },
  {
    id: "truck",
    name: "Logistics & Fulfillment",
    icon: Truck,
    image: "/images/service_logistics_1779054419653.png",
    tagline: "Sea/air freight, customs clearance, last-mile delivery",
    description: [
      "Navigate the complexities of global supply chains with our end-to-end logistics coordination from factory floor to your warehouse door.",
      "We optimize shipping routes and consolidate freight to reduce landed costs, while ensuring full compliance with customs regulations in Canada and Africa."
    ],
    items: [
      "Freight forwarding (FCL & LCL)",
      "Air freight and express couriers",
      "Customs brokerage and documentation",
      "Warehouse consolidation"
    ]
  },
  {
    id: "palette",
    name: "Branding & Creative",
    icon: Palette,
    image: "/images/about_story_1779054287969.png",
    tagline: "Brand identity, packaging design, product photography",
    description: [
      "Elevate your product presentation with packaging and branding that resonates with your target market while remaining cost-effective to produce.",
      "Our creative team ensures that your brand guidelines are strictly adhered to by packaging suppliers and printers across Asia."
    ],
    items: [
      "Custom packaging design",
      "Labeling and compliance artwork",
      "Instruction manuals and inserts",
      "Pre-shipment product photography"
    ]
  },
  {
    id: "braincircuit",
    name: "Advisory & Project Management",
    icon: BrainCircuit,
    image: "/images/blog_3_1779054377130.png",
    tagline: "Strategic consulting and end-to-end coordination",
    description: [
      "Benefit from our decades of combined experience in international trade. We provide the strategic oversight needed to build resilient supply chains.",
      "We serve as your dedicated project management office, providing transparent reporting and strategic guidance at every step."
    ],
    items: [
      "Supply chain risk assessment",
      "Landed cost analysis and optimization",
      "Supplier negotiation strategies",
      "Market entry consulting"
    ]
  }
];
