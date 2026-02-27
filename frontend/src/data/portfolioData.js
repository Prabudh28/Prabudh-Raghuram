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
    longDescription: "This MSc dissertation at the University of Westminster developed a novel multi-agent reinforcement learning framework using Centralized Training with Decentralized Execution (CTDE) architecture with a context layer similar to Model Context Protocol (MCP). The system was trained on 18 months of 5-minute Bloomberg OHLCV data across multiple asset classes.\n\nKey technical contributions include:\n- Transaction cost and turnover constraint integration for realistic portfolio behaviour\n- Probabilistic and deflated Sharpe ratio benchmarking against PPO and risk-based heuristics\n- Dynamic portfolio rebalancing framework designed for volatile market conditions\n\nThe framework achieved improved risk governance with more stable exposure and lower drawdowns, though no alpha gain versus simple heuristics was observed - providing valuable insights into the limitations of RL in financial markets.",
    impact: "Improved risk governance with more stable exposure and lower drawdowns vs. PPO and risk-based heuristics.",
    github: null,
    images: [
      { url: "https://images.unsplash.com/photo-1639428530618-e70b1ff28da2?crop=entropy&cs=srgb&fm=jpg&q=85", caption: "Algorithmic Trading & RL Framework" }
    ]
  },
  {
    title: "Insurance Claims Inflation & Severity Drift",
    subtitle: "Academic Project",
    stack: ["Python", "Statsmodels", "SQL"],
    category: "insurance-risk",
    description: "Modelled a 5.4% pricing adequacy gap where CPI inflation outpaced claims severity. Built a time-series model combining ONS inflation indices with simulated claims data.",
    longDescription: "This actuarial analytics project investigated the growing gap between general inflation (CPI) and insurance claims severity, a critical concern for Lloyd's syndicate portfolios and rate-setting committees.\n\nKey analyses performed:\n- Identified a 5.4% pricing adequacy gap where CPI inflation systematically outpaced claims severity growth\n- Built a time-series model combining Office for National Statistics (ONS) inflation indices with simulated claims data\n- Calculated 'Excess Inflation' and 'Lag Effects' to quantify the erosion of technical margins\n- Demonstrated direct impact on Combined Operating Ratio (COR) for a Lloyd's-style portfolio\n\nThe project delivered a 'Pricing Adequacy Dashboard' that visualises technical margin erosion over time, providing actionable insights for rate-setting committees to proactively adjust pricing strategies.",
    impact: "Deployed a Pricing Adequacy Dashboard showing technical margin erosion for Lloyd's-style rate-setting committees.",
    github: null,
    images: [
      { url: "https://images.unsplash.com/photo-1586448681913-2fc1b29c5cca?crop=entropy&cs=srgb&fm=jpg&q=85", caption: "Insurance Claims Data Analysis" }
    ]
  },
  {
    title: "Real-Time FinTech Market Sentiment & Trading Signals",
    subtitle: "Personal Project",
    stack: ["Azure Event Hubs", "Stream Analytics", "Power BI", "Python", "NLTK"],
    category: "data-engineering",
    description: "Designed an end-to-end Azure streaming pipeline to ingest simulated news/social feeds with time-windowed aggregations and sentiment scoring.",
    longDescription: "An end-to-end, real-time data engineering pipeline designed to ingest synthetic FinTech news headlines, process them in the cloud to analyze market sentiment, and visualize the results on a live, interactive dashboard.\n\nArchitecture pipeline:\n1. Data Producer: Python script generates synthetic news headlines, calculates sentiment using NLTK (VADER)\n2. Ingestion: Data sent in real-time to Azure Event Hubs\n3. Processing: Azure Stream Analytics runs SQL-like queries with time-windowed aggregations\n4. Storage: Processed data stored in Azure SQL Database\n5. Visualization: Google Looker Studio / Power BI dashboard streams live sentiment\n\nKey challenges resolved:\n- Stream Analytics output failure (table not found) - fixed with manual SQL table creation\n- Azure firewall configuration for Looker Studio connectivity\n- Power BI licensing workaround using Google Looker Studio alternative",
    impact: "Delivered a Power BI dashboard streaming sentiment shifts and trading signals within seconds.",
    github: "https://github.com/Prabudh28/Real-Time-FinTech-Sentiment-Pipeline",
    images: [
      { url: "https://github.com/Prabudh28/Real-Time-FinTech-Sentiment-Pipeline/raw/f04b6d2bf228803095bb29424d11209fe4751d9f/Images/Pipeline_Architecture.png", caption: "Pipeline Architecture Diagram" },
      { url: "https://github.com/Prabudh28/Real-Time-FinTech-Sentiment-Pipeline/raw/3a4bb893473475685628171ab7b6278583c9bb4b/Images/Live_Dashboard_1.png", caption: "Live Sentiment Dashboard - Overview" },
      { url: "https://github.com/Prabudh28/Real-Time-FinTech-Sentiment-Pipeline/raw/3a4bb893473475685628171ab7b6278583c9bb4b/Images/Live_Dashboard_2.png", caption: "Live Dashboard - Company Breakdown" },
      { url: "https://github.com/Prabudh28/Real-Time-FinTech-Sentiment-Pipeline/raw/3a4bb893473475685628171ab7b6278583c9bb4b/Images/Live_Dashboard_3.png", caption: "Live Dashboard - Sentiment Timeline" },
      { url: "https://github.com/Prabudh28/Real-Time-FinTech-Sentiment-Pipeline/raw/3a4bb893473475685628171ab7b6278583c9bb4b/Images/Streaming_Data.png", caption: "Python Producer - Streaming Data" },
      { url: "https://github.com/Prabudh28/Real-Time-FinTech-Sentiment-Pipeline/raw/3a4bb893473475685628171ab7b6278583c9bb4b/Images/Overview.png", caption: "Azure Pipeline Monitoring" }
    ]
  },
  {
    title: "E-commerce Customer Segmentation & LTV Prediction",
    subtitle: "Academic Project",
    stack: ["Databricks", "PySpark", "SQL", "Medallion Architecture", "scikit-learn"],
    category: "data-engineering",
    description: "Engineered an end-to-end data pipeline in Databricks following Medallion architecture. Built RFM segments like 'Champions' and 'At-Risk'.",
    longDescription: "A complete data engineering and data science project built on the Databricks Lakehouse Platform, analyzing a large, real-world UK e-commerce dataset to perform customer segmentation and predict customer spending.\n\nMedallion Architecture pipeline:\n- Bronze Layer: Raw data ingestion of 1,067,371 records from multi-sheet .xlsx file\n- Silver Layer: Cleaned to 824,364 valid transactions, enriched with TotalPrice calculations\n- Gold Layer: RFM (Recency, Frequency, Monetary) segmentation with NTILE(4) scoring\n\nKey outcomes:\n- Customer segments: Champions, Loyal Customers, At-Risk, and more\n- Linear Regression model trained for Customer Lifetime Value (LTV) prediction\n- Average Order Value (AOV) analysis for retention strategy\n- Overcame data ingestion challenges (Excel truncation, PySpark type errors)",
    impact: "Trained a linear regression model for Customer Lifetime Value (LTV) to guide retention strategies.",
    github: "https://github.com/Prabudh28/Databricks-ecommerce-project",
    images: [
      { url: "https://github.com/Prabudh28/Databricks-ecommerce-project/raw/13212961e9f29f174d304de78262a27badcb9b90/Images/Bronze-.png", caption: "Bronze Layer - 1,067,371 Raw Records" },
      { url: "https://github.com/Prabudh28/Databricks-ecommerce-project/raw/13212961e9f29f174d304de78262a27badcb9b90/Images/Silver_Tier.png", caption: "Silver Layer - Clean Analysis-Ready Data" },
      { url: "https://github.com/Prabudh28/Databricks-ecommerce-project/raw/13212961e9f29f174d304de78262a27badcb9b90/Images/Gold_Tier_DB.png", caption: "Gold Layer - Customer RFM Segments" },
      { url: "https://github.com/Prabudh28/Databricks-ecommerce-project/raw/13212961e9f29f174d304de78262a27badcb9b90/Images/Data_Visualization_1.png", caption: "RFM Distribution Histograms" },
      { url: "https://github.com/Prabudh28/Databricks-ecommerce-project/raw/13212961e9f29f174d304de78262a27badcb9b90/Images/Screenshot%202025-10-17%20115028.png", caption: "Model Performance - Actual vs Predicted LTV" }
    ]
  },
  {
    title: "Automated Fraud Detection Data Pipeline",
    subtitle: "Personal Project",
    stack: ["Alteryx", "Python", "ETL", "Machine Learning"],
    category: "fraud-analytics",
    description: "Built an automated Alteryx workflow for credit-card fraud detection data preparation using Fuzzy Match, Data Cleansing, Multi-Row Formula, and Summarize tools.",
    longDescription: "An end-to-end automated ETL pipeline in Alteryx Designer to prepare the Kaggle Credit Card Fraud dataset for predictive modelling. The raw dataset contains over 284,000 transactions but is highly imbalanced, with fraudulent transactions (Class '1') accounting for less than 0.2% of the data.\n\nWorkflow steps:\n1. Extract & Clean: Ingests creditcard.csv, uses Data Cleansing tool\n2. Feature Selection: Removes Time column (non-predictive)\n3. Feature Engineering: Normalizes Amount using Min-Max formula\n4. Oversampling: Uses Oversample Field tool to balance classes to 50/50\n\nKey tools used:\n- Fuzzy Match for duplicate detection\n- Data Cleansing for whitespace removal\n- Multi-Row Formula for rolling calculations\n- Summarize for aggregation statistics\n\nResult: Perfectly balanced dataset ready for fraud detection model training, reducing manual intervention by ~70%.",
    impact: "Reduced manual intervention by ~70% and strengthened fraud analytics governance.",
    github: "https://github.com/Prabudh28/-Automated-Fraud-Detection-ETL-Pipeline-using-Alteryx",
    images: [
      { url: "https://github.com/Prabudh28/-Automated-Fraud-Detection-ETL-Pipeline-using-Alteryx/raw/4a2f4fd07fd1eb11e73c7d31358bc4f2a6b78fbb/The%20How.png", caption: "Complete Alteryx ETL Workflow" },
      { url: "https://github.com/Prabudh28/-Automated-Fraud-Detection-ETL-Pipeline-using-Alteryx/raw/7211bb35576336a61cb604b8c938c7bdfb63fd1c/The%20Before.png", caption: "Before - Imbalanced Dataset (99.8% / 0.2%)" },
      { url: "https://github.com/Prabudh28/-Automated-Fraud-Detection-ETL-Pipeline-using-Alteryx/raw/7211bb35576336a61cb604b8c938c7bdfb63fd1c/The%20After.png", caption: "After - Balanced Dataset (50% / 50%)" }
    ]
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

export const statsData = [
  { value: 30, suffix: "%", label: "Workload Reduced", prefix: "" },
  { value: 99, suffix: "%", label: "Accuracy Rate", prefix: "" },
  { value: 5, suffix: "+", label: "Technical Projects", prefix: "" },
  { value: 3, suffix: "", label: "EU Regions Managed", prefix: "" },
  { value: 1, suffix: "M+", label: "Records Processed", prefix: "" }
];
