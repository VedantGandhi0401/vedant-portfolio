// ─── Shared site config ──────────────────────────────────────────────────────

export const siteConfig = {
  name: "Vedant Gandhi",
  location: "Mumbai, India",
  email: "vagandhi04@gmail.com",
  github: "https://github.com/VedantGandhi04",
  linkedin: "https://www.linkedin.com/in/ivedantgandhi/",
};

// ─── Types ────────────────────────────────────────────────────────────────────

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  period?: string;
  github?: string;
  live?: string;
  featured?: boolean;
  inProgress?: boolean;
};

export type SkillGroup = {
  category: string;
  skills: string[];
};

export type ProfileData = {
  role: string;
  tagline: string;
  description: string;
  resumePdf: string;
  experiences: Experience[];
  projects: Project[];
  skillGroups: SkillGroup[];
  about: string;
};

// ─── Data Scientist profile ───────────────────────────────────────────────────

export const dataScientistProfile: ProfileData = {
  role: "Software Development Engineer",
  tagline: "Software Engineer building LLM pipelines and AI-powered applications.",
  description:
    "Software engineer with a focus on Generative AI, retrieval-augmented generation, and deep learning. Currently at Axis Mutual Fund, building enterprise RAG platforms and LLM-powered document intelligence pipelines for investment research.",
  resumePdf: "/resume-pyds.pdf",
  about:
    "I'm a software engineer with a B.Tech in Information Technology from VJTI, Mumbai. I specialize in Generative AI, retrieval-augmented generation, and deep learning — with hands-on experience building RAG platforms, LLM-powered document intelligence pipelines, and computer vision systems. Currently at Axis Mutual Fund, I build enterprise AI tooling that turns large unstructured financial corpora into actionable analyst intelligence, and instrument behavioral analytics to drive data-informed product decisions.",
  experiences: [
    {
      company: "Axis Mutual Fund",
      role: "Software Development Engineer",
      period: "Jun 2025 – Present",
      location: "Mumbai, India",
      bullets: [
        "Built an enterprise RAG platform using LlamaIndex, GPT-4o/Claude, Qdrant and Redis, applying metadata-based access control and reranking to improve retrieval precision and cut analyst research turnaround from days to minutes.",
        "Deployed LLM-powered document intelligence pipelines over large unstructured financial corpora, automating research synthesis and accelerating analyst output across every covered stock.",
        "Instrumented 200+ GA4 and Google Tag Manager events across Add-to-Cart, QuickPay, STP, SWP, Redeem and Login investor journeys, exposing funnel drop-off patterns that directly informed product decisions.",
        "Translated analytical requirements from Product and Business stakeholders into production implementations, operating end-to-end from data instrumentation to model serving.",
      ],
    },
  ],
  projects: [
    {
      title: "Investment Research Report Generator",
      description:
        "Cut analyst report-generation time from 2–3 days to under 30 minutes by building an end-to-end LLM pipeline (Amazon Bedrock, LlamaIndex, Qdrant) that ingests annual reports, earnings call transcripts, and financial data to auto-generate research reports and answer ad-hoc questions. Designed the RAG architecture end-to-end — document ingestion, chunking, vector indexing, reranking, and LLM generation — supporting structured report output and free-form Q&A over the same corpus. Architected solo on FastAPI and a serverless AWS stack.",
      tags: [
        "Python",
        "FastAPI",
        "LlamaIndex",
        "Qdrant",
        "Amazon Bedrock",
        "AWS Lambda",
        "S3",
        "API Gateway",
        "DynamoDB",
      ],
      period: "Jul 2025 – Dec 2025",
      featured: true,
    },
    {
      title: "CBASNet – Satellite Change Detection",
      description:
        "Achieved 98.53% classification accuracy on the LEVIR-CD+ satellite imagery dataset by designing a Siamese U-Net enhanced with CBAM attention and ASPP multi-scale pooling for bi-temporal urban change detection. Improved detection of small-scale urban infrastructure changes by combining spatial and channel attention with multi-scale context aggregation — evaluated using Accuracy, Precision, Recall, F1-Score, and IoU.",
      tags: ["PyTorch", "TorchVision", "OpenCV", "NumPy", "Scikit-Learn", "Matplotlib"],
      period: "Jan 2025 – Apr 2025",
    },
  ],
  skillGroups: [
    {
      category: "Languages",
      skills: ["Python", "SQL", "C++"],
    },
    {
      category: "ML / DL",
      skills: ["PyTorch", "TensorFlow", "Scikit-Learn", "XGBoost", "LightGBM", "NumPy", "Pandas", "Matplotlib"],
    },
    {
      category: "Generative AI",
      skills: ["LLMs (OpenAI, open-source)", "LlamaIndex", "RAG Pipelines", "Prompt Engineering", "Qdrant"],
    },
    {
      category: "Graph AI",
      skills: ["PyTorch Geometric", "GNN", "GCN", "GAT"],
    },
    {
      category: "Data Engineering",
      skills: ["Apache Spark", "PostgreSQL", "MongoDB", "Redis"],
    },
    {
      category: "MLOps / Infra",
      skills: ["Docker", "AWS Bedrock", "S3", "Lambda", "DynamoDB", "Git", "Linux"],
    },
    {
      category: "Concepts",
      skills: ["Feature Engineering", "Imbalanced Learning", "Model Evaluation", "Distributed Systems", "AI", "ML", "DL"],
    },
  ],
};

// ─── Software Engineer profile ────────────────────────────────────────────────

export const softwareEngineerProfile: ProfileData = {
  role: "Software Development Engineer",
  tagline: "Software Engineer building scalable backend systems and AI-powered applications.",
  description:
    "Software engineer experienced in Generative AI and cloud-native architecture, building enterprise RAG pipelines and production Java/Spring Boot APIs. Currently at Axis Mutual Fund, shipping AI-powered investment research tooling and investor-facing wealth management features.",
  resumePdf: "/resume-npci.pdf",
  about:
    "I'm a software engineer with a B.Tech in Information Technology from VJTI, Mumbai. I build scalable backend systems and AI-powered applications, with a focus on retrieval-augmented generation, cloud-native architecture, and Java/Spring Boot backend engineering. Currently at Axis Mutual Fund, I build enterprise RAG pipelines that put proprietary research in analysts' hands in seconds, ship production Java APIs powering investor-facing wealth management features, and drive performance improvements across B2B and B2C investment platforms.",
  experiences: [
    {
      company: "Axis Mutual Fund",
      role: "Software Development Engineer",
      period: "Jun 2025 – Present",
      location: "Mumbai, India",
      bullets: [
        "Built an enterprise RAG platform on LlamaIndex, GPT-4o/Claude, Qdrant and Redis with metadata-based access control, enabling analysts to securely query proprietary research without document leakage.",
        "Deployed LLM-powered document intelligence pipelines that ingest annual reports, earnings-call transcripts and financial data, cutting analyst report turnaround from days to minutes.",
        "Developing an AI-powered search engine that combines LLM-based query understanding with semantic retrieval, enabling investors to discover fund and scheme information through natural-language questions.",
        "Shipped production features across B2B and B2C investment platforms using Next.js, React.js and Spring Boot, and engineered the Java services behind SIP, Lump Sum and Goal Planning workflows in Agile releases with Product, QA and Business teams.",
        "Improved the Lighthouse Performance Score from 25 to 75 by applying SSR, Critical CSS, Akamai CDN caching and lazy loading, and instrumented 200+ GA4/GTM events across key investor journeys to expose funnel drop-offs.",
      ],
    },
    {
      company: "Wizzer Advisor Pvt. Ltd.",
      role: "Software Engineer Intern",
      period: "Jun 2024 – Aug 2024",
      location: "Mumbai, India",
      bullets: [
        "Reduced API response times by integrating Redis caching for frequently accessed investment data and migrating selected endpoints from Express to Fastify, cutting redundant database roundtrips.",
        "Built full-stack features across Vue.js frontend and Node.js backend for an investment advisory platform serving retail investors.",
        "Shipped production enhancements to investor-facing workflows within a small Agile team using Git-based code review and iterative delivery.",
      ],
    },
  ],
  projects: [
    {
      title: "Investment Research Report Generator",
      description:
        "Cut analyst report-generation time from 2–3 days to under 30 minutes by building an end-to-end LLM pipeline (Amazon Bedrock, LlamaIndex, Qdrant) that ingests annual reports, earnings call transcripts, and financial data to auto-generate research reports and answer ad-hoc questions. Architected the full system solo on FastAPI and a serverless AWS stack (Lambda, API Gateway, S3, DynamoDB), applying Redis caching and metadata-based access control to ensure performant and secure document retrieval.",
      tags: ["Next.js", "FastAPI", "Python", "AWS Bedrock", "S3", "Lambda", "API Gateway", "DynamoDB", "LlamaIndex", "Qdrant", "Redis"],
      period: "Jul 2025 – Dec 2025",
      featured: true,
    },
    {
      title: "CBASNet – Satellite Change Detection",
      description:
        "Achieved 98.53% classification accuracy on the LEVIR-CD+ satellite imagery dataset by designing a Siamese U-Net enhanced with CBAM attention and ASPP multi-scale pooling for urban change detection. Built modular, reproducible preprocessing, training, evaluation and visualization pipelines using PyTorch, OpenCV and NumPy, enabling reliable experimentation at scale.",
      tags: ["PyTorch", "TorchVision", "OpenCV", "NumPy", "Scikit-Learn", "Matplotlib"],
      period: "Jan 2025 – Apr 2025",
    },
  ],
  skillGroups: [
    {
      category: "Languages",
      skills: ["Python", "SQL", "TypeScript", "JavaScript", "Java"],
    },
    {
      category: "GenAI / LLM",
      skills: ["RAG", "LlamaIndex", "Amazon Bedrock", "GPT-4o", "Claude", "Prompt Engineering", "Qdrant (vector search)"],
    },
    {
      category: "ML / DL",
      skills: ["PyTorch", "Scikit-Learn", "NumPy", "OpenCV"],
    },
    {
      category: "Serving & Cloud",
      skills: ["FastAPI", "REST APIs", "Docker", "Kubernetes", "AWS (Bedrock, Lambda, API Gateway, S3, DynamoDB)"],
    },
    {
      category: "Data & Tools",
      skills: ["PostgreSQL", "Redis", "Git/GitHub", "Jenkins (CI/CD)", "Linux"],
    },
    {
      category: "Backend",
      skills: ["Spring Boot", "Node.js", "Microservices"],
    },
    {
      category: "Concepts",
      skills: ["System Design", "Distributed Systems", "AI", "ML", "DL"],
    },
  ],
};

// ─── Legacy named exports (used by existing components on the / route) ─────────
// Re-export from the SDE profile since / defaults to softwareEngineerProfile.
export const { experiences, projects, skillGroups } = softwareEngineerProfile;
