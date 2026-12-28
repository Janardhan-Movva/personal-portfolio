/* =====================================================================
   PORTFOLIO CONTENT
   ---------------------------------------------------------------------
   Edit everything on the site from this one file. No layout or code
   changes needed. Leave an optional field "" (or a list []) to hide it.
   ===================================================================== */
window.PORTFOLIO = {
  meta: {
    title: "Janardhan Movva | AI Engineer and Python Full-Stack Developer",
    description: "Janardhan Movva is an AI engineer and Python full-stack developer with 5 years of experience building enterprise applications in healthcare and financial services."
  },

  profile: {
    name: "Janardhan Movva",
    alias: "MJ",                       // shown in the nav logo
    photo: "",                         // e.g. "assets/me.png"; shows in About once added
    roles: [                           // the first one is the headline
      "AI Engineer and Python Full\u2011Stack Developer"  // \u2011 is a hyphen that won't break across lines
    ],
    tagline: "I build production Gen AI systems and full-stack applications for regulated healthcare and financial services.",
    location: "New Jersey",
    availability: "",                  // e.g. "Open to new roles"
    email: "janardhanmovva.ai@gmail.com",
    linkedin: "https://www.linkedin.com/in/janardhan-movva-ai",
    linkedinLabel: "janardhan-movva-ai",
    github: "https://github.com/Janardhan-Movva",
    githubLabel: "Janardhan-Movva",
    resume: "https://drive.google.com/file/d/1C99B4PsAJXHbwW0HBjGeLnZbY9Jl_9__/view?usp=sharing",
    resumeLabel: "Download Resume"
  },

  // Headings shown under each section key
  sections: {
    about: "A little about me",
    skills: "Tools I work with",
    experience: "Where I've worked",
    projects: "Selected work",
    education: "Where I studied",
    certifications: "Certifications I hold",
    contact: "Get in touch"
  },

  about: {
    paragraphs: [
      "I'm an AI engineer and Python full-stack developer with 5 years of experience building enterprise-scale applications across regulated healthcare and financial services.",
      "I specialize in production Gen AI systems (LLMs, RAG, and LangGraph agents) on Azure OpenAI and AWS Bedrock.",
      "Alongside that, I work with FastAPI, React, and event-driven data pipelines, deployed on AWS and Azure with Docker, Kubernetes, and CI/CD."
    ],
    learning: []                       // optional "Currently learning" list
  },

  // Each category is one row. A skill can have a small logo before its name.
  // icon: an image path or URL, e.g. "assets/icons/python.svg" or
  //   "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
  // Leave icon "" (or omit it) to show the name alone.
  skills: [
    {
      category: "Languages",
      items: [
        { name: "Python" },
        { name: "JavaScript" },
        { name: "TypeScript" },
        { name: "SQL" },
        { name: "Shell Scripting" }
      ]
    },
    {
      category: "AI and machine learning",
      items: [
        { name: "Large Language Models (LLMs)" },
        { name: "RAG" },
        { name: "AI Agents" },
        { name: "LangChain" },
        { name: "LangGraph" },
        { name: "Tool Calling" },
        { name: "MCP" },
        { name: "Embeddings" },
        { name: "Vector Databases" },
        { name: "Multimodal AI" },
        { name: "Azure OpenAI" },
        { name: "Azure AI Foundry" },
        { name: "AWS Bedrock" },
        { name: "Fine-Tuning" },
        { name: "Pandas" },
        { name: "NumPy" },
        { name: "scikit-learn" },
        { name: "Streamlit" },
        { name: "Gradio" }
      ]
    },
    {
      category: "Backend and security",
      items: [
        { name: "FastAPI" },
        { name: "Django" },
        { name: "Flask" },
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "Pydantic" },
        { name: "SQLAlchemy" },
        { name: "Microservices" },
        { name: "RESTful APIs" },
        { name: "gRPC" },
        { name: "GraphQL" },
        { name: "OAuth2" },
        { name: "JWT" },
        { name: "RBAC" },
        { name: "Microsoft Entra ID" }
      ]
    },
    {
      category: "Frontend",
      items: [
        { name: "React.js" },
        { name: "Next.js" },
        { name: "Vue.js" },
        { name: "HTML5" },
        { name: "CSS3" }
      ]
    },
    {
      category: "Data and databases",
      items: [
        { name: "PostgreSQL" },
        { name: "Azure SQL Server" },
        { name: "MySQL" },
        { name: "MongoDB" },
        { name: "Redis" },
        { name: "Qdrant" },
        { name: "PySpark" },
        { name: "Apache Kafka" },
        { name: "ETL" },
        { name: "Azure Blob Storage" }
      ]
    },
    {
      category: "Cloud, DevOps and tools",
      items: [
        { name: "AWS (S3, EC2, RDS, SQS, Textract)" },
        { name: "Microsoft Azure" },
        { name: "Docker" },
        { name: "Kubernetes" },
        { name: "Helm" },
        { name: "Jenkins" },
        { name: "GitHub Actions" },
        { name: "CI/CD" },
        { name: "Grafana" },
        { name: "PyTest" },
        { name: "Jest" },
        { name: "Git" },
        { name: "GitHub" },
        { name: "GitLab" },
        { name: "Postman" },
        { name: "Swagger" },
        { name: "GitHub Copilot" },
        { name: "Claude Code" }
      ]
    }
  ],

  // A job has either "bullets", or "projects" that each have a name and bullets.
  experience: [
    {
      role: "AI Full Stack Engineer",
      company: "Johnson & Johnson",
      period: "Mar 2024 – Present",
      projects: [
        {
          name: "Intelligent Chat – Generative AI Chat Application",
          bullets: [
            "Co-engineered an internal Gen AI chat platform in React, Python, and FastAPI supporting real-time streaming responses across Azure OpenAI and AWS Bedrock, enabling secure LLM access for a 138,000+ employee organization.",
            "Built an asynchronous Retrieval-Augmented Generation (RAG) pipeline using Qdrant, embeddings, and Azure Blob Storage to ingest and isolate user-uploaded PDF, Word, and Excel files per session, improving answer accuracy by 30% on internal evaluation benchmarks.",
            "Orchestrated multi-tool AI agents with LangChain and LangGraph to automate web search, multimodal generation (image generation, editing, and text-to-speech), and no-code Excel/CSV analysis via LLM-generated SQL and SQLAlchemy against session-scoped tables with read-only guardrails.",
            "Secured application access with Microsoft Entra ID (OAuth2/JWT SSO) and implemented a two-stage PII protection pipeline using Azure Language Service redaction triggered by risk classification within the enterprise boundary, cutting redaction API costs by 40%.",
            "Deployed containerized FastAPI services to Azure Kubernetes Service (AKS) with Helm and tuned HPA stabilization windows (scaling 2–25 pods without churn), while standardizing Jenkins CI/CD pipelines across 3 environments to cut release time by 50%.",
            "Modeled token consumption, per-model cost attribution, and chat history in Azure SQL Server to support usage tracking and chargeback reporting across all integrated LLM providers."
          ]
        },
        {
          name: "ATARA – Batch Release Application",
          bullets: [
            "Automated multi-source document intake, processing 4,500+ files per month across 10 document types and 2 upstream sources, by building an event-driven Python pipeline on AWS with Amazon S3 and Amazon SQS.",
            "Saved 20 hours of manual data entry per week while achieving 98% extraction accuracy on scanned and digital PDFs by developing modular Python classification and JSON extraction processors integrated with Amazon Textract OCR.",
            "Prevented downstream pipeline failures from malformed or unsupported files across all 10 ingested document types by implementing automated file validation, structured exception handling, and email alerting.",
            "Maintained production incident resolution in under an hour by instrumenting Grafana log monitoring to trace failed files end-to-end across Amazon S3, SQS, and parsed JSON outputs.",
            "Standardized production deployments with repeatable, zero-drift releases by containerizing the Python processing service with Docker and automating build and release workflows in Jenkins CI/CD."
          ]
        }
      ]
    },
    {
      role: "Python Developer",
      company: "Wells Fargo",
      period: "May 2020 – Jul 2022",
      bullets: [
        "Reduced API latency by 40% across high-volume financial transaction services by engineering asynchronous Python microservices with FastAPI, Django, and optimized database connection pooling.",
        "Streamlined end-of-day regulatory reporting over terabytes of banking logs by building distributed ETL pipelines with PySpark and Apache Kafka, using Pandas for downstream summary validation.",
        "Cut database read load and improved API response times by 30% on PostgreSQL and SQL Server by introducing Redis caching strategies alongside targeted SQL index and query-plan tuning.",
        "Protected sensitive client financial data across RESTful APIs by enforcing OAuth2, RBAC, strict input validation, and audit logging aligned with OWASP Top 10 security standards.",
        "Improved deployment reliability and prevented production regressions by containerizing services with Docker and Kubernetes and enforcing automated PyTest quality gates in GitHub Actions CI/CD.",
        "Reduced operational overhead by 25% while improving workload scalability by migrating legacy on-premise batch jobs to AWS (EC2, S3, and RDS) using Python and Shell Scripting."
      ]
    }
  ],

  // The first project gets the large lead card.
  // image, live and repo are optional; leave "" to hide them.
  projects: [
    {
      title: "ATARA",
      summary: "Batch release application at Johnson & Johnson that automates document intake and data extraction for 4,500+ files per month.",
      tags: ["Python", "Amazon S3", "Amazon SQS", "Amazon Textract", "Docker", "Jenkins", "Grafana"],
      image: "",
      live: "",
      repo: "",
      problem: "Documents of 10 types arrived from 2 upstream sources and needed manual data entry. Malformed or unsupported files could cause failures downstream.",
      approach: "Built an event-driven Python pipeline on Amazon S3 and SQS, with modular classification and JSON extraction processors integrated with Amazon Textract OCR. Added file validation, structured exception handling, email alerting, and Grafana log monitoring to trace failed files end-to-end.",
      outcome: "Saved 20 hours of manual data entry per week with 98% extraction accuracy on scanned and digital PDFs, and kept production incident resolution under an hour."
    },
    {
      title: "Intelligent Chat",
      summary: "Internal Gen AI chat platform giving a 138,000+ employee organization secure access to LLMs.",
      tags: ["React", "FastAPI", "LangGraph", "Azure OpenAI", "AWS Bedrock", "Qdrant", "AKS"],
      image: "",
      live: "",
      repo: "",
      problem: "Johnson & Johnson needed secure, internal access to LLMs, with user files isolated per session and PII protected within the enterprise boundary.",
      approach: "Co-engineered a streaming chat platform across Azure OpenAI and AWS Bedrock, with an asynchronous RAG pipeline, multi-tool LangGraph agents, Microsoft Entra ID SSO, and two-stage PII redaction. Deployed on AKS with Helm.",
      outcome: "Improved answer accuracy by 30% on internal evaluation benchmarks, cut redaction API costs by 40%, and cut release time by 50%."
    },
    {
      title: "Multi-Purpose RAG with Redaction",
      summary: "Proof of concept that combines document summarization, follow-up Q&A, knowledge quizzes, and PII redaction in one workspace.",
      tags: ["Python", "LangChain", "Azure OpenAI", "Gradio", "Qdrant", "Amazon Comprehend", "PostgreSQL"],
      image: "",
      live: "",
      repo: "",
      problem: "Working with sensitive shared documents called for search across PDF and Word files, including text embedded in images, along with a way to redact PII.",
      approach: "Built a Python RAG assistant with LangChain, Azure OpenAI, and Gradio. Combined PyMuPDF and Amazon Textract OCR with vector embeddings in Qdrant, and integrated Amazon Comprehend for automated and user-defined redaction.",
      outcome: "Unified summarization, Q&A, and quizzes in a single workspace with downloadable redacted files, and centralized redaction audit logs and session metadata in PostgreSQL on Amazon RDS."
    },
    {
      title: "Application Support Agent",
      summary: "Proof of concept for a multi-agent assistant that helps support engineers triage L1/L2 incidents.",
      tags: ["Python", "LangGraph", "AI Agents", "Human-in-the-loop"],
      image: "",
      live: "",
      repo: "",
      problem: "Triage and root-cause investigation span application defects and upstream data dependencies, and any help has to keep production data safe.",
      approach: "Built a multi-agent assistant with LangGraph and a chat interface, using specialized agents to analyze support cases. Connected it to user stories, API integration specs, database schemas, and design documents. Human-in-the-loop workflows only recommend read-only SQL queries.",
      outcome: "Demonstrated faster L1/L2 incident triage during pilot testing and shortened root-cause investigation, while keeping support engineers in control."
    }
  ],

  education: [
    {
      title: "Master's in Computer Science",
      institution: "University of Missouri-Kansas City",
      period: "Aug 2022 – Dec 2023",
      details: "GPA: 3.68 / 4.00. Kansas City, MO"
    },
    {
      title: "Bachelor's in Computer Science and Engineering",
      institution: "SRM University",
      period: "Jul 2018 – May 2022",
      details: "GPA: 3.60 / 4.00. Amaravati, AP, India"
    }
  ],

  // period and details are optional; leave "" to hide them.
  certifications: [
    {
      title: "AWS Certified Solutions Architect – Associate",
      institution: "Amazon Web Services",
      period: "",
      details: ""
    },
    {
      title: "Microsoft Certified: Azure AI Fundamentals",
      institution: "Microsoft",
      period: "",
      details: ""
    },
     {
      title: "Programming with Python Professional Certificate",
      institution: "OpenEDG Python Institute",
      period: "",
      details: ""
    },
    {
      title: "Nebius Certified Agentic AI Builder – Associate",
      institution: "Nebius",
      period: "",
      details: ""
    },
    {
      title: "Prompt Engineering",
      institution: "IBM",
      period: "",
      details: ""
    }
  ],

  contact: {
    heading: "Send me a message",
    text: "Have a role or project in mind? I'd be glad to hear about it."
  },

  footer: {
    note: "Built with HTML, CSS, and vanilla JavaScript"
  }
};
