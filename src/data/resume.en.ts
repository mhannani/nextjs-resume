// Base resume: neutral AI Engineer profile.
// This is the source of truth — application-specific JSONs in /applications/{Company}/
// tilt this content per job (FDE for Zauber, AI Enablement for Raisin, etc).
// Certificates section intentionally omitted: at 4+ yrs with shipped work, certs weaken senior positioning.
import { ResumeData } from '@/types/resume'

export const resumeData: ResumeData = {
  BasicInfo: {
    FirstName: 'Mohamed',
    LastName: 'HANNANI',
    Role: 'AI Engineer',
    Photo: '/img/avatar.jpeg',
    Contacts: [
      {
        Title: 'Phone Number',
        Icon: 'fas fa-phone',
        Info: '+49 15510 400211',
      },
      {
        Title: 'E-mail 1',
        Icon: 'fa-solid fa-envelope',
        Info: 'mohamed_hannani@yahoo.com',
        Url: 'mailto:mohamed_hannani@yahoo.com',
      },
      {
        Title: 'GitHub',
        Icon: 'fab fa-github',
        Info: 'mhannani',
        Url: 'https://github.com/mhannani/',
      },
      {
        Title: 'LinkedIn',
        Icon: 'fa-brands fa-linkedin-in',
        Info: 'mhannani',
        Url: 'https://linkedin.com/in/mhannani/',
      },
      {
        Title: 'Portfolio',
        Icon: 'fa-solid fa-earth-africa',
        Info: 'mhannani.me',
        Url: 'https://mhannani.me/',
      },
    ],
  },
  Profile:
    'AI engineer with 4+ years of experience delivering generative AI (GenAI) and machine learning (ML) systems to production, from use-case definition with business teams to deployment on AWS. Specialized in conversational AI, retrieval augmented generation (RAG), large language model (LLM) agents and voice AI. Technical lead of a 3-person ML team, and sole engineer of two products built end to end, one live in both app stores. Experienced in turning business problems into technical solutions together with non-technical stakeholders.',
  Experience: [
    {
      Employer: 'Empfio & Beistio (own products)',
      Positions: [
        {
          Title: 'AI Engineer',
          company: 'Empfio / Beistio',
          location: 'Siegen, Germany',
          Date: 'Mar 2026 - Present',
          Details: [
            'Architected and built Empfio, a multi-tenant conversational AI front desk for class-based studios, with LLM agents (Pydantic AI, OpenAI) handling phone calls, WhatsApp and web chat in 11 languages.',
            'Engineered a real-time voice pipeline on self-hosted LiveKit with Soniox speech recognition, ElevenLabs synthesis, inbound and outbound calls over Telnyx SIP, mid-call language switching and warm transfer to a human.',
            'Implemented RAG over per-tenant knowledge bases on Qdrant, with GDPR-compliant deletion of stored data.',
            'Selected gpt-4.1-mini for all agents through time-to-first-token benchmarks: 584 ms against 2,109 ms for gpt-4o.',
            'Launched Beistio, a multi-tenant back office for German care services with a web dashboard and iOS/Android apps in both stores: scheduling, EN 16931 e-invoicing and GDPR compliance.',
            'Deployed both products on AWS with Docker and GitHub Actions CI/CD.',
          ],
          Badges: [
            'Python',
            'FastAPI',
            'Pydantic AI',
            'OpenAI',
            'LiveKit',
            'Qdrant',
            'PostgreSQL',
            'Redis',
            'TypeScript',
            'Next.js',
            'AWS',
          ],
        },
      ],
    },
    {
      Employer: 'Healthcare Manufaktur GmbH',
      Positions: [
        {
          Title: 'AI/ML Consultant',
          company: 'Healthcare Manufaktur GmbH',
          location: 'Siegen-Wittgenstein, Germany',
          Date: 'Nov 2024 - Feb 2026',
          Details: [
            'Delivered GenAI solutions end to end: RAG and structured document extraction with LangChain and Qdrant across 200+ healthcare facilities, reducing manual processing effort by 40%.',
            'Collaborated with business stakeholders to identify and prioritize AI use cases and bring the highest-value ones into daily production use.',
            'Established MLOps practices for GenAI: model and prompt versioning, evaluation harnesses, tracing and monitoring.',
            'Developed KPI dashboards in React and D3.js for non-technical teams, reducing ad-hoc reporting requests by 60%.',
            'Provisioned AWS infrastructure with Terraform and GitHub Actions CI/CD, running 50+ Docker services with zero-downtime deployments.',
          ],
          Badges: [
            'GenAI',
            'RAG',
            'LangChain',
            'Qdrant',
            'MLOps',
            'Evaluation',
            'AWS',
            'Terraform',
            'Python',
          ],
        },
      ],
    },
    {
      Employer: 'Uni Siegen/ZESS Lab',
      Positions: [
        {
          Title: 'Data Scientist & AI Researcher',
          company: 'University of Siegen',
          location: 'Siegen, Germany',
          Date: 'Nov 2023 - Oct 2024',
          Details: [
            'Engineered LLM reasoning pipelines (GPT-4, LLaMA 2) for machine translation with prompt engineering and chain-of-thought, improving BLEU by 25%.',
            'Designed evaluation frameworks to compare prompts, contexts and models systematically.',
          ],
          Badges: ['LLMs', 'Prompt Engineering', 'Evaluation', 'Python'],
        },
      ],
    },
    {
      Employer: 'InDataCore',
      Positions: [
        {
          Title: 'ML Engineer & Data Scientist',
          company: 'Indatacore',
          location: 'Casablanca, Morocco',
          Date: 'Mar 2022 - Jul 2023',
          Details: [
            'Led a 3-person team as technical lead, building ML document-processing pipelines for 156+ document types in the banking sector and cutting integration effort per new format by 30%.',
            'Architected REST APIs connecting ML models to business workflows, handling 10,000+ monthly transactions at 99.2% uptime on AWS with Docker and Kubernetes.',
          ],
          Badges: [
            'Technical Lead',
            'Document AI',
            'ML Pipelines',
            'REST APIs',
            'Kubernetes',
            'Python',
          ],
        },
      ],
    },
  ],
  Projects: [],
  Certificates: [],
  Education: [
    {
      Diploma: 'Master of Data Science',
      School: 'Cadi Ayyad University',
      Place: 'Marrakech, Morocco',
      Date: '2020 – 2022',
    },
    {
      Diploma: 'Bachelor of Computer Science',
      School: 'Cadi Ayyad University',
      Place: 'Marrakech, Morocco',
      Date: '2017 – 2020',
    },
  ],
  Skills: [
    'GenAI and LLMs: RAG, LLM agents, tool calling, conversational AI, voice AI, prompt and context engineering, evaluation',
    'Machine learning: PyTorch, Transformers, fine-tuning of BERT and LLaMA models, scikit-learn',
    'MLOps and cloud: AWS, Docker, Kubernetes, Terraform, GitHub Actions CI/CD, model and prompt versioning, monitoring',
    'Backend and frontend: Python (expert), FastAPI, PostgreSQL, Redis, Celery; TypeScript, React, Next.js',
    'Leadership: technical lead of a 3-person team, use-case workshops with business stakeholders, client-facing communication',
  ],
  Technologies: [
    { Family: 'GenAI & Voice', Items: ['OpenAI', 'Pydantic AI', 'LangChain', 'LiveKit', 'Soniox', 'ElevenLabs'] },
    { Family: 'Retrieval', Items: ['Qdrant', 'Embeddings', 'Chunking'] },
    { Family: 'Backend', Items: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Celery'] },
    { Family: 'Frontend', Items: ['TypeScript', 'React', 'Next.js'] },
    { Family: 'Cloud & MLOps', Items: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'] },
  ],
  Languages: [
    { Name: 'English', Level: 'C1' },
    { Name: 'German', Level: 'A2' },
    { Name: 'French', Level: 'B2' },
    { Name: 'Arabic', Level: 'Native' },
  ],
  Diplomas: ['Computer science bachelor degree (2020)'],
  Interests: ['Traveling', 'Reading', 'Guitar', 'Design', 'Languages'],
  SoftSkills: [
    'End-to-end ownership',
    'Technical leadership',
    'Stakeholder communication',
    'Pragmatic trade-offs',
  ],
}
