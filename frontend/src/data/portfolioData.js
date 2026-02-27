export const experienceData = [
  {
    title: "Student Consultant",
    company: "University of Westminster x Practera",
    location: "London, UK",
    dates: "Jun 2025 - Jul 2025",
    bullets: [
      "Performed comprehensive PESTLE and SWOT analysis for Baby Bambinos, a UK-based startup, incorporating consumer behaviour and sustainability trends from 20+ industry reports and 500+ consumer data points.",
      "Facilitated a strategic growth report forecasting a 15% rise in market share.",
      "Coordinated a 7-member team for stakeholder presentations and technical business advice.",
      "Received Westminster Employability Platinum Award for project execution."
    ],
    tags: ["PESTLE", "SWOT", "Data Analysis", "Strategy"]
  },
  {
    title: "Customer Team Member",
    company: "The Co-operative Group",
    location: "London, UK",
    dates: "Feb 2025 - Present",
    bullets: [
      "Support daily store operations/logistics ensuring accuracy of POS and inventory systems.",
      "Serve 150+ customers daily with <0.01% transactional error, supporting end-of-day cash reconciliations.",
      "Provided ground-up expertise on retail data flows to ensure accuracy and integrity of store data.",
      "Recognised opportunities to implement effective logistics strategies during peak hours."
    ],
    tags: ["POS Systems", "Data Integrity", "Operations"]
  },
  {
    title: "Sustainability Innovation Fellow",
    company: "Awaji Kizuna Challenge (AYF x Pasona Group)",
    location: "Awaji Island, Japan",
    dates: "Apr 2024 - Jun 2024",
    bullets: [
      "Selected as one of the winners in a 10-week applied consulting challenge for sustainability and regional revitalisation.",
      "Co-developed 'Awaji Eco Creations': circular economy practices, artisan empowerment, and educational tourist installations.",
      "Analysed environmental and economic constraints for local artisans and tourism operators to inform solution design.",
      "Presented findings to stakeholders, aligning outcomes with Pasona's sustainability vision."
    ],
    tags: ["Consulting", "Sustainability", "Strategy"]
  },
  {
    title: "Operations Analyst",
    company: "COLT Technology Services",
    location: "Bengaluru, India",
    dates: "Sep 2022 - Dec 2023",
    bullets: [
      "Automated cross-regional billing and reconciliation workflows across 3 EU regions using Python, Oracle DB, and SAP integration.",
      "Reduced manual workload by 30% and maintained 99% accuracy rate against SLA targets.",
      "Integrated Oracle DB and SAP for auditing performance data, reducing financial reporting errors during month-end periods.",
      "Collaborated with 2+ technical teams on handling change governance and ensuring service continuity."
    ],
    tags: ["Python", "SAP", "Oracle DB", "Automation"]
  },
  {
    title: "Student Technical Coordinator",
    company: "East West Institute of Technology (VTU)",
    location: "Bengaluru, India",
    dates: "2018 - 2022",
    bullets: [
      "Provided hands-on technical support for university computer labs, troubleshooting hardware and software issues.",
      "Managed departmental website and created advertising materials (posters, magazines, logos).",
      "Served as technical support during college festivals, setting up equipment and offering on-site troubleshooting."
    ],
    tags: ["IT Support", "Web Management", "Design"]
  }
];

export const projectsData = [
  {
    title: "Multi-Agent RL for Dynamic Asset Allocation",
    subtitle: "MSc Dissertation",
    stack: ["Python", "Bloomberg", "RL", "CTDE"],
    category: "ml-quant",
    description: "Built a multi-agent reinforcement learning framework (CTDE, context layer similar to MCP) on 18 months of 5-minute Bloomberg OHLCV data. Incorporated transaction cost and turnover constraints for realistic portfolio behaviour.",
    impact: "Improved risk governance with more stable exposure and lower drawdowns vs. PPO and risk-based heuristics.",
    github: null
  },
  {
    title: "Insurance Claims Inflation & Severity Drift",
    subtitle: "Academic Project",
    stack: ["Python", "Statsmodels", "SQL"],
    category: "insurance-risk",
    description: "Modelled a 5.4% pricing adequacy gap where CPI inflation outpaced claims severity. Built a time-series model combining ONS inflation indices with simulated claims data.",
    impact: "Deployed a Pricing Adequacy Dashboard showing technical margin erosion for Lloyd's-style rate-setting committees.",
    github: null
  },
  {
    title: "Real-Time FinTech Market Sentiment & Trading Signals",
    subtitle: "Personal Project",
    stack: ["Azure Event Hubs", "Stream Analytics", "Power BI"],
    category: "data-engineering",
    description: "Designed an end-to-end Azure streaming pipeline to ingest simulated news/social feeds with time-windowed aggregations and sentiment scoring.",
    impact: "Delivered a Power BI dashboard streaming sentiment shifts and trading signals within seconds.",
    github: "https://github.com/Prabudh28/Real-Time-FinTech-Sentiment-Pipeline"
  },
  {
    title: "E-commerce Customer Segmentation & LTV Prediction",
    subtitle: "Academic Project",
    stack: ["Databricks", "PySpark", "SQL", "Medallion Architecture"],
    category: "data-engineering",
    description: "Engineered an end-to-end data pipeline in Databricks following Medallion architecture. Built RFM segments like 'Champions' and 'At-Risk'.",
    impact: "Trained a linear regression model for Customer Lifetime Value (LTV) to guide retention strategies.",
    github: "https://github.com/Prabudh28/Databricks-ecommerce-project"
  },
  {
    title: "Automated Fraud Detection Data Pipeline",
    subtitle: "Personal Project",
    stack: ["Alteryx", "Python", "ETL"],
    category: "fraud-analytics",
    description: "Built an automated Alteryx workflow for credit-card fraud detection data preparation using Fuzzy Match, Data Cleansing, Multi-Row Formula, and Summarize tools.",
    impact: "Reduced manual intervention by ~70% and strengthened fraud analytics governance.",
    github: "https://github.com/Prabudh28/-Automated-Fraud-Detection-ETL-Pipeline-using-Alteryx"
  }
];

export const educationData = [
  {
    degree: "MSc in Fintech with Business Analytics",
    grade: "Distinction",
    institution: "University of Westminster",
    location: "London, UK",
    dates: "Sep 2024 - Sep 2025",
    modules: ["Business Analytics", "Predictive Analytics", "AI/ML for Financial Services", "Blockchain Technology"],
    dissertation: "Multi Agent Reinforcement Learning Framework using MCP for Volatile Asset Allocation"
  },
  {
    degree: "Bachelor of Engineering in Computer Science",
    grade: "First Class (1:1)",
    institution: "East West Institute of Technology (VTU)",
    location: "Bengaluru, India",
    dates: "Aug 2018 - Jul 2022",
    modules: ["Big Data Analytics", "Advanced Python", "DBMS", "NoSQL", "Software Engineering"],
    dissertation: "Deep Learning Based Vehicle Rule Violation Detection and Accident Assistance System (Published in IRJET, 2022)"
  }
];

export const awardsData = [
  {
    title: "Awaji Kizuna Challenge Winner",
    org: "Awaji Youth Federation x Pasona Group",
    description: "Selected as one of the winners in a global consulting challenge for sustainability and regional revitalisation on Awaji Island, Japan."
  },
  {
    title: "Westminster Platinum Award",
    org: "University of Westminster",
    description: "Awarded for strategic implementation excellence in academic and professional development activities."
  },
  {
    title: "Westminster Employability Platinum Award",
    org: "University of Westminster x Practera",
    description: "Recognised for outstanding project execution in the Baby Bambinos consulting engagement."
  },
  {
    title: "FIBE 2025 Delegate",
    org: "Berlin, Germany",
    description: "Served as the University of Westminster representative at FIBE 2025, interacting with fintech industry leaders."
  }
];

export const certificationsData = [
  { name: "Bloomberg Market Concepts", issuer: "Bloomberg" },
  { name: "Alteryx for Financial Services", issuer: "LinkedIn Learning" },
  { name: "Microsoft Azure AI Fundamentals (AI-900)", issuer: "Microsoft" },
  { name: "Power BI Certification", issuer: "Microsoft" }
];

export const skillsData = {
  "Data & Analytics": ["Python", "SQL", "PySpark", "Databricks", "Azure", "ETL", "SAS", "R"],
  "Business Intelligence": ["Power BI", "Tableau", "Advanced Excel", "Alteryx", "SAP GUI"],
  "Cloud & Engineering": ["Azure Event Hubs", "Stream Analytics", "Databricks", "Git"],
  "Enterprise Systems": ["Oracle DB", "SAP", "SharePoint", "Power Automate"],
  "Business Analysis": ["Financial Modelling", "PESTLE", "SWOT", "LTV Analysis", "Risk Analysis"]
};

export const filterCategories = [
  { id: "all", label: "All" },
  { id: "ml-quant", label: "ML & Quant" },
  { id: "insurance-risk", label: "Insurance & Risk" },
  { id: "data-engineering", label: "Data Engineering" },
  { id: "fraud-analytics", label: "Fraud Analytics" }
];
