export const personal = {
  name: 'Muhammad Fahad',
  email: 'fahadabid545@gmail.com',
  phone: '+92 302 0032202',
  location: 'Karachi, Pakistan',
  links: {
    linkedin: 'https://www.linkedin.com/in/fahadabid545/',
    github: 'https://github.com/fahadabid545',
    kaggle: 'https://www.kaggle.com/fahadabid545',
    tableau: 'https://public.tableau.com/app/profile/muhammad.fahad1727/vizzes',
    devto: 'https://dev.to/fahadabid545',
  },
  downloads: {
    resume:
      'https://drive.google.com/file/d/1B4_xdAFibe1_L07h38yeRXNDR_Mgwu4R/view?usp=sharing',
    academicCV:
      'https://drive.google.com/file/d/1LpYNNOnKwRQv00cFEbgA5CcJI5HqdYYQ/view?usp=sharing',
    thesis:
      'https://drive.google.com/file/d/15kaAdBeK2H18eRoXVCHuM8othpX8U4_-/view?usp=sharing',
  },
};

export const engineerData = {
  role: 'AI / ML Engineer',
  tagline:
    '2+ years building production LLM systems, RAG pipelines, and intelligent agents. Background in engineering — focused on systems that actually ship.',
  experience: [
    {
      role: 'AI Engineer',
      company: 'Arpatech (Pvt) Ltd',
      period: 'Nov 2025 – Present',
      location: 'Karachi, PK',
      points: [
        'Designed and deployed production RAG pipelines integrating LLMs with Azure AI Search, improving answer relevance ~40% over keyword-based retrieval baselines.',
        'Built and shipped a conversational AI chatbot using Microsoft Copilot Studio SDK with session management, supporting 1,000+ user conversations monthly.',
        'Engineered enterprise automation workflows with Power Automate, cutting manual process overhead by 40% across internal operations.',
        'Developed ETL pipelines and EDA modules feeding AI-driven applications, ensuring clean structured inputs for downstream LLM and NLP tasks.',
        'Integrated Hugging Face transformer models with Azure SQL backends and REST APIs; end-to-end delivery from data ingestion through production deployment.',
      ],
    },
    {
      role: 'AI/ML Engineer',
      company: 'Avennex',
      period: 'Sep 2023 – Oct 2025',
      location: 'Halifax, NS (Remote)',
      points: [
        'Led design and deployment of transformer-based NLP and classification models, cutting manual data handling by 60% through intelligent automation.',
        'Built scalable FastAPI inference services in Dockerized environments, reducing response latency by 30% and enabling high-concurrency production usage.',
        'Constructed and optimized RAG pipelines using OpenAI, FAISS, and Pinecone, boosting retrieval speed by 70% and improving answer grounding.',
        'Orchestrated LangChain agents for multimodal reasoning workflows, increasing automation efficiency by 50% across business processes.',
        'Integrated MLflow and Weights & Biases for experiment tracking and reproducibility, improving model traceability 3x and accelerating iteration cycles.',
      ],
    },
    {
      role: 'Data Analyst Intern',
      company: 'ZAGOP',
      period: 'Jun 2023 – Aug 2023',
      location: 'Karachi, PK',
      points: [
        'Built interactive Tableau and Power BI dashboards delivering real-time business insights, reducing weekly reporting time by 50%.',
        'Developed regression models improving demand forecast accuracy by 15%; ran A/B tests that increased user engagement by 20%.',
        'Optimized ETL pipelines in collaboration with engineering teams, achieving real-time data processing and cutting latency by 40%.',
      ],
    },
  ],
  projects: [
    {
      name: 'AI Learning Hub',
      badge: 'Open Source',
      tech: 'Python · GitHub Actions · GitHub REST API',
      description:
        'Auto-updating hub crawling 90+ AI/ML topics via the GitHub API. Indexes 358+ repositories across 82 topics, classified by type (tutorial, tool, research, dataset) with global deduplication — updated weekly via GitHub Actions.',
      link: 'https://github.com/fahadabid545/ai-learning-hub',
    },
    {
      name: 'Functional Model API',
      badge: 'Deep Learning',
      tech: 'Python · TensorFlow · VGG16 · Keras',
      description:
        'Multi-output image prediction system using VGG16 and the Functional API. Implements custom prediction heads for simultaneous multi-label classification from a single backbone.',
      link: 'https://github.com/fahadabid545/Functional-Model-API',
    },
    {
      name: 'ML Pipeline',
      badge: 'Production',
      tech: 'Python · Scikit-learn · Pickle · Decision Tree',
      description:
        'Complete machine learning pipeline demonstrating end-to-end model lifecycle: preprocessing, training, serialization, and reproducible deployment with Pickle. Production-minded from the start.',
      link: 'https://github.com/fahadabid545/Creating-Pipeline',
    },
  ],
  skills: {
    Languages: ['Python', 'SQL'],
    'ML & Deep Learning': [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'Scikit-learn',
      'Optuna',
      'Model Evaluation',
    ],
    'LLMs & NLP': [
      'LangChain',
      'LangGraph',
      'Hugging Face',
      'OpenAI API',
      'Claude',
      'Gemini',
      'Ollama',
      'spaCy',
      'NLTK',
      'Prompt Engineering',
    ],
    'RAG & Vector DBs': [
      'FAISS',
      'Pinecone',
      'Azure AI Search',
      'RAG Pipelines',
    ],
    'MLOps & Deployment': [
      'MLflow',
      'Weights & Biases',
      'Docker',
      'FastAPI',
      'Flask',
      'CI/CD',
      'Git',
      'GitHub Actions',
    ],
    'Cloud & Databases': [
      'Microsoft Azure',
      'GCP',
      'Azure SQL',
      'MongoDB',
      'MySQL',
      'Redis',
    ],
    'Automation & Integration': [
      'Power Automate',
      'n8n',
      'Copilot Studio',
      'REST APIs',
      'ETL',
      'Graph APIs',
    ],
    'Visualization & BI': [
      'Power BI',
      'Tableau',
      'Plotly',
      'Seaborn',
      'Matplotlib',
    ],
  },
  education: [
    {
      degree: 'MS, Data Science',
      institution: 'NED University of Engineering & Technology',
      location: 'Karachi',
      period: 'Jan 2025 – Dec 2026',
    },
    {
      degree: 'BS, Textile Engineering',
      institution: 'National Textile University',
      location: 'Faisalabad',
      period: 'Sep 2020 – Jun 2024',
    },
  ],
  certifications: [
    'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional — Oracle',
    'AI Fluency: Framework and Foundations — Anthropic',
    'Elements of AI — University of Helsinki',
    'Creating Charts and Dashboards Using Microsoft Excel — Coursera',
    'Manufacturing Resource Planning — Odoo',
  ],
};

export const researcherData = {
  role: 'ML Researcher',
  tagline:
    'Investigating iterative reasoning, hallucination mitigation, and grounded long-context generation in LLMs.',
  interests: [
    'Large Language Models (LLMs)',
    'Iterative reasoning and self-refinement',
    'Grounded long-context generation',
    'Hallucination mitigation',
    'RAG evaluation and robustness',
    'Reproducible NLP in compute-constrained settings',
  ],
  thesis: {
    title:
      'A Recursive Digestion Framework for Context-Aware Language Understanding',
    institution: 'NED University of Engineering and Technology',
    supervisor: 'Dr. Maria Andleeb, Assistant Professor',
    period: 'Jan 2025 – Expected Dec 2026',
    problem:
      'Long-context LLM generation suffers from three persistent failures: hallucination, missed content, and weak source grounding. The thesis investigates whether iterative refinement, coupled with a verbatim grounding constraint, can systematically mitigate these failures.',
    approach:
      'A recursive multi-pass refinement framework with three stages: (i) semantic clustering of source content via HDBSCAN over sentence-transformer embeddings, (ii) per-cluster refinement loops that propose additions grounded in verbatim source quotes, and (iii) a deterministic grounding guard that rejects ungrounded proposals before they enter the final answer.',
    evaluation:
      'Long-form summarization benchmarked on GovReport with a stratified sample across document lengths. Three complementary metrics against a map-reduce baseline: FActScore (atomic-claim verification), centroid-based semantic coverage, and BERTScore.',
  },
  publications: [
    {
      title:
        'A Recursive Digestion Framework for Context-Aware Language Understanding',
      authors: 'Fahad, M., & Andleeb, M.',
      status: 'In preparation',
      target: 'NLP/ML conference (TBD)',
      submission: 'Expected 2027',
    },
  ],
  artifacts: [
    {
      name: 'Recursive Refinement Framework',
      description:
        'Reproducible Python pipeline with fixed seeds and deterministic decoding; HDBSCAN-based clustering, grounding guard, and evaluation logging. Thesis codebase.',
      link: null,
    },
    {
      name: 'AI Learning Hub',
      description:
        'Automated GitHub API indexing system covering 350+ AI/ML repositories across 80+ topics with weekly reproducible updates via GitHub Actions.',
      link: 'https://github.com/fahadabid545/ai-learning-hub',
    },
  ],
  experience: [
    {
      role: 'AI Engineer',
      company: 'Arpatech (Pvt) Ltd',
      period: 'Nov 2025 – Present',
      location: 'Karachi, PK',
      points: [
        'Designed and deployed RAG pipelines integrating LLMs with Azure AI Search; replaced keyword-based retrieval to improve grounding quality.',
        'Built ETL and exploratory analysis modules feeding downstream LLM and NLP components; enforced structured-input contracts to keep generation grounded.',
        'Integrated Hugging Face transformer models with Azure SQL backends via REST APIs; end-to-end delivery from data ingestion to deployment.',
      ],
    },
  ],
  skills: {
    Languages: ['Python', 'SQL', 'Bash'],
    'LLMs & NLP': [
      'Hugging Face Transformers',
      'LangChain',
      'Ollama',
      'OpenAI API',
      'sentence-transformers',
      'spaCy',
      'NLTK',
      'Prompt Engineering',
    ],
    'RAG & Evaluation': [
      'FAISS',
      'Azure AI Search',
      'BERTScore',
      'FActScore',
      'Atomic Claim Verification',
    ],
    'ML & Deep Learning': [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'Scikit-learn',
      'Optuna',
    ],
    'Clustering & Embeddings': [
      'HDBSCAN',
      'UMAP',
      'Cosine Retrieval',
      'Density-based Topic Modeling',
    ],
    'MLOps & Deployment': [
      'Docker',
      'FastAPI',
      'Flask',
      'CI/CD',
      'Git',
      'GitHub Actions',
    ],
    'Research Practice': [
      'Reproducible pipelines',
      'Stratified sampling',
      'Ablation studies',
      'Paired statistical testing',
    ],
  },
  education: [
    {
      degree: 'MS in Data Science',
      institution: 'NED University of Engineering and Technology',
      location: 'Karachi, Pakistan',
      period: 'Jan 2025 – Dec 2026 (expected)',
      thesis:
        'A Recursive Digestion Framework for Context-Aware Language Understanding',
      supervisor: 'Dr. Maria Andleeb',
      coursework: [
        'Natural Language Processing',
        'Generative AI',
        'Machine Learning',
        'Data Mining',
        'Statistics',
        'Exploratory Data Analysis',
      ],
    },
    {
      degree: 'BS in Textile Engineering',
      institution: 'National Textile University',
      location: 'Faisalabad, Pakistan',
      period: 'Sep 2020 – Jun 2024',
    },
  ],
  certifications: [
    'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional — Oracle',
    'Elements of AI — University of Helsinki',
    'Anthropic Developer Training — AI Fluency; Claude Code in Action; Introduction to MCP; Introduction to Skills; Introduction to Subagents',
  ],
};
