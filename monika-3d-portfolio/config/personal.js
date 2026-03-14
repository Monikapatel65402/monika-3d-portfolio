/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║           PERSONAL INFORMATION CONFIG                       ║
 * ║  Edit this file to update your info across the entire site  ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

export const PERSONAL = {
  name: "Monika Patel",
  firstName: "Monika",
  lastName: "Patel",
  title: "Data Scientist & AI Engineer",
  tagline: "I build intelligent AI systems that turn complex data into real-world impact.",
  location: "New York, USA",
  email: "monikapatel65402@gmail.com",
  phone: "443-713-7877",
  phoneTel: "tel:+14437137877",

  linkedin: "https://www.linkedin.com/in/monika-patel-844b34228/",
  github: "https://github.com/Monikapatel65402",
  resumeFile: "/Monika_Patel_Resume.pdf",

  roles: [
    "Data Scientist",
    "Machine Learning Engineer",
    "Generative AI Developer",
    "LLM Systems Builder",
    "MLOps Engineer",
  ],

  stats: [
    { value: "3.5+", label: "Years Experience" },
    { value: "92%", label: "Chatbot Accuracy" },
    { value: "40%", label: "Fraud Reduction" },
    { value: "30%", label: "Throughput Increase" },
  ],

  about: `I'm a Data Scientist and AI Engineer with 3.5+ years building production-grade intelligent systems across the full ML lifecycle. Currently at PTC Inc., I engineer RAG pipelines and AI copilots using LangChain and LlamaIndex, while developing time-series forecasting models for IIoT predictive maintenance. I specialize in LLMs, real-time ML pipelines, and cloud-native MLOps — bridging cutting-edge research with production reality.`,
}

export const SEO = {
  title: "Monika Patel — Data Scientist & AI Engineer",
  description:
    "Portfolio of Monika Patel — Data Scientist, ML Engineer & AI Engineer specializing in LLMs, RAG systems, and production ML pipelines. Based in New York, USA.",
  keywords:
    "Data Scientist, AI Engineer, Machine Learning, LLM, RAG, Python, Portfolio, New York",
  author: "Monika Patel",
  url: "https://monika-patel.vercel.app",
}

export const SKILLS = [
  {
    category: "Programming",
    color: "#9b7fd4",
    icon: "🐍",
    items: ["Python", "SQL", "R", "Pandas", "NumPy", "SciPy"],
  },
  {
    category: "Machine Learning",
    color: "#c4b5e8",
    icon: "🧬",
    items: ["Scikit-learn", "TensorFlow", "XGBoost", "LightGBM", "LSTM", "CNN", "SHAP", "LIME"],
  },
  {
    category: "Generative AI / LLMs",
    color: "#e8739a",
    icon: "✨",
    items: ["LangChain", "LlamaIndex", "RAG", "HuggingFace", "LoRA", "QLoRA", "AutoGen"],
  },
  {
    category: "Data Engineering",
    color: "#7fb0e8",
    icon: "⚡",
    items: ["Apache Kafka", "PySpark", "Airflow", "PostgreSQL", "MongoDB", "FAISS", "Pinecone"],
  },
  {
    category: "Cloud & MLOps",
    color: "#b8d4f0",
    icon: "☁️",
    items: ["AWS SageMaker", "Azure ML", "GCP Vertex AI", "Docker", "Kubernetes", "MLflow", "FastAPI"],
  },
  {
    category: "Visualization",
    color: "#f0c2d4",
    icon: "📊",
    items: ["Tableau", "Power BI", "Plotly", "Matplotlib", "Seaborn", "Streamlit"],
  },
]

export const PROJECTS = [
  {
    id: 1,
    emoji: "⚡",
    title: "Real-Time ML Pipeline for Demand Forecasting",
    problem: "Build a production-grade forecasting system handling streaming and historical data with automated drift monitoring.",
    description:
      "End-to-end ML pipeline with Kafka ingestion, Spark processing, Scikit-learn models, MLflow tracking, and REST API predictions. Includes automated drift detection and Tableau dashboards.",
    tech: ["Kafka", "PySpark", "Scikit-learn", "MLflow", "Airflow", "FastAPI", "Tableau"],
    impact: "Real-time predictions via REST · Automated drift detection · Business dashboards",
    color: "#9b7fd4",
    github: "https://github.com/Monikapatel65402",
  },
  {
    id: 2,
    emoji: "🤖",
    title: "LLM-Based Hybrid Recommender System",
    problem: "Combine collaborative filtering and LLM content understanding to dramatically improve e-commerce personalization.",
    description:
      "Systematic review of 50+ papers; implemented hybrid recommendation using GPT, BERT, T5, and LLaMA with feature extraction, similarity modeling, and ranking logic.",
    tech: ["GPT", "BERT", "T5", "LLaMA", "Collaborative Filtering", "PyTorch"],
    impact: "25–40% improvement in precision and recall",
    color: "#e8739a",
    github: "https://github.com/Monikapatel65402",
  },
  {
    id: 3,
    emoji: "💬",
    title: "Intelligent Customer Support Chatbot (RAG)",
    problem: "Deliver accurate, context-aware support across 20+ categories while eliminating hallucinations at high volume.",
    description:
      "RAG architecture with Sentence-BERT dense embeddings, FAISS vector retrieval, query classification, and intent detection for production customer support.",
    tech: ["RAG", "Sentence-BERT", "FAISS", "LangChain", "FastAPI", "NLP"],
    impact: "92% query accuracy · 20+ support categories · Production scale",
    color: "#7fb0e8",
    github: "https://github.com/Monikapatel65402",
  },
]

export const EXPERIENCE = [
  {
    role: "Data Scientist",
    company: "PTC Inc.",
    period: "Feb 2026 – Present",
    location: "Remote, USA",
    color: "#9b7fd4",
    points: [
      "Building predictive maintenance & time-series forecasting with Python, PySpark, and XGBoost for IIoT solutions.",
      "Engineering production RAG pipelines and internal copilots using LangChain, LlamaIndex, and Hugging Face Transformers.",
      "Deploying model inference on AWS SageMaker and Kubernetes with MLflow and W&B experiment tracking.",
      "Orchestrating high-throughput Kafka and Airflow pipelines on PostgreSQL and MongoDB.",
    ],
    tech: ["LangChain", "AWS SageMaker", "PySpark", "Kafka", "Kubernetes", "MLflow"],
  },
  {
    role: "ML Research Assistant",
    company: "Tungsten Automation",
    period: "Feb 2025 – Nov 2025",
    location: "Remote, USA",
    color: "#e8739a",
    points: [
      "Developed supervised learning models with XGBoost and SHAP explainability for non-technical stakeholders.",
      "Prototyped RAG pipelines using LangChain and Pinecone for semantic document retrieval.",
      "Containerized inference with Docker and tracked experiments via MLflow.",
      "Built Tableau dashboards for model drift and A/B test monitoring.",
    ],
    tech: ["XGBoost", "SHAP", "LangChain", "Pinecone", "Docker", "MLflow", "Tableau"],
  },
  {
    role: "Data Scientist",
    company: "Sigma Infosolutions Ltd.",
    period: "Jun 2021 – Nov 2023",
    location: "Mumbai, India",
    color: "#7fb0e8",
    points: [
      "Built real-time fraud detection with AWS Kinesis & Lambda — 40% fewer false positives, sub-second response for 1M+ daily transactions.",
      "Developed predictive models improving technology planning accuracy by 25%, deployed via Docker/Kubernetes.",
      "Drove 20% rise in analytics-driven decision adoption through interactive dashboards.",
      "Contributed to 30% throughput increase via manufacturing efficiency forecasting.",
    ],
    tech: ["AWS Kinesis", "Lambda", "Docker", "Kubernetes", "TensorFlow", "Power BI"],
  },
]

export const PUBLICATION = {
  title: "Complementary Product Recommendation using Siamese Neural Networks",
  description:
    "Enhanced recommendation accuracy and personalization by designing a Siamese Neural Network-based recommender system that learns similarity representations between complementary products. Presented at Aavishkar Inter-college Research Convention.",
  tags: ["Siamese Networks", "NLP", "Embeddings", "Recommender Systems", "Deep Learning"],
  link: "https://ieeexplore.ieee.org/document/10104621",
  venue: "IEEE Xplore",
}

export const EDUCATION = [
  {
    degree: "Master of Science",
    field: "Information Systems",
    school: "Pace University",
    period: "Jan 2024 – Dec 2025",
    location: "New York, NY",
    color: "#9b7fd4",
    emoji: "🎓",
  },
  {
    degree: "Bachelor of Engineering",
    field: "Electronics & Telecommunication",
    school: "St. Francis Institute of Technology",
    period: "Jul 2019 – May 2023",
    location: "Mumbai, India",
    color: "#e8739a",
    emoji: "🏛️",
  },
]

export const CERTIFICATIONS = [
  "Python Data Structures",
  "R for Data Science: Analysis & Visualization",
  "Java Object-Oriented Programming",
  "Quantum Data Analytics Job Simulation",
  "PwC Switzerland Power BI Job Simulation",
  "Customer Churn Analysis Simulation",
  "Data Analytics Job Simulation",
  "Power BI Job Simulation",
  "Data Science Job Simulation",
]
