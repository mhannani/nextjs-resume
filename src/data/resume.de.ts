// Basis-Lebenslauf: Neutrales AI-Engineer-Profil.
// Dies ist die Quelle der Wahrheit — anwendungsspezifische JSONs unter /applications/{Company}/
// passen den Inhalt pro Stelle an (FDE für Zauber, AI Enablement für Raisin usw.).
// Zertifikate-Sektion bewusst weggelassen: bei 4+ Jahren mit nachgewiesener Arbeit schwächen Coursera-Zertifikate die Positionierung.
import { ResumeData } from '@/types/resume'

export const resumeData: ResumeData = {
  BasicInfo: {
    FirstName: 'Mohamed',
    LastName: 'HANNANI',
    Role: 'AI Engineer',
    Photo: '/img/avatar.jpeg',
    Contacts: [
      {
        Title: 'Telefonnummer',
        Icon: 'fas fa-phone',
        Info: '+49 15510 400211',
      },
      {
        Title: 'E-Mail',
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
    'AI Engineer mit 4+ Jahren Erfahrung in der Entwicklung von Systemen für künstliche Intelligenz (KI), Generative AI (GenAI) und Machine Learning (ML) im Produktivbetrieb, von der Definition des Anwendungsfalls mit den Fachbereichen bis zum Deployment auf AWS. Spezialisiert auf Conversational AI, Retrieval-Augmented Generation (RAG), Agenten auf Basis von Large Language Models (LLMs) und Voice AI. Technischer Leiter eines 3-köpfigen ML-Teams und alleiniger Entwickler zweier Produkte von der Idee bis zum Betrieb, eines davon in beiden App-Stores. Erfahrung darin, geschäftliche Anforderungen gemeinsam mit nicht-technischen Stakeholdern in technische Lösungen umzusetzen.',
  Experience: [
    {
      Employer: 'Empfio & Beistio (eigene Produkte)',
      Positions: [
        {
          Title: 'AI Engineer',
          company: 'Empfio / Beistio',
          location: 'Siegen, Deutschland',
          Date: 'Mär 2026 - heute',
          Details: [
            'Architektur und Entwicklung von Empfio, einem mandantenfähigen KI-Empfang für kursbasierte Studios, mit LLM-Agenten (Pydantic AI, OpenAI) für Telefonanrufe, WhatsApp und Web-Chat in 11 Sprachen.',
            'Entwicklung einer Echtzeit-Sprachpipeline auf selbst gehostetem LiveKit mit Soniox-Spracherkennung, ElevenLabs-Sprachsynthese, ein- und ausgehenden Anrufen über Telnyx SIP, Sprachwechsel während des Anrufs und Übergabe an einen Menschen.',
            'Umsetzung von RAG über mandantengetrennte Wissensdatenbanken in Qdrant, mit DSGVO-konformer Löschung gespeicherter Daten.',
            'Auswahl von gpt-4.1-mini für alle Agenten per Time-to-First-Token-Benchmark: 584 ms gegenüber 2.109 ms bei gpt-4o.',
            'Launch von Beistio, einer mandantenfähigen Verwaltungssoftware für Pflege- und Betreuungsdienste mit Web-Dashboard und iOS/Android-Apps in beiden App-Stores: Einsatzplanung, E-Rechnung nach EN 16931 und DSGVO-Konformität.',
            'Deployment beider Produkte auf AWS mit Docker und GitHub-Actions-CI/CD.',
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
          Title: 'KI/ML-Berater',
          company: 'Healthcare Manufaktur GmbH',
          location: 'Siegen-Wittgenstein, Deutschland',
          Date: 'Nov 2024 - Feb 2026',
          Details: [
            'End-to-End-Umsetzung von GenAI-Lösungen: RAG und strukturierte Dokumentenextraktion mit LangChain und Qdrant in 200+ Gesundheitseinrichtungen, 40% weniger manueller Bearbeitungsaufwand.',
            'Identifikation und Priorisierung von KI-Anwendungsfällen gemeinsam mit den Fachbereichen und Überführung der wertvollsten in den täglichen Produktivbetrieb.',
            'Aufbau von MLOps-Praktiken für GenAI: Modell- und Prompt-Versionierung, Evaluations-Harnesses, Tracing und Monitoring.',
            'Entwicklung von KPI-Dashboards mit React und D3.js für nicht-technische Teams, 60% weniger Ad-hoc-Reporting-Anfragen.',
            'Bereitstellung der AWS-Infrastruktur mit Terraform und GitHub-Actions-CI/CD, Betrieb von 50+ Docker-Services mit Zero-Downtime-Deployments.',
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
          Title: 'Data Scientist & KI-Forscher',
          company: 'Universität Siegen',
          location: 'Siegen, Deutschland',
          Date: 'Nov 2023 - Okt 2024',
          Details: [
            'Entwicklung von LLM-Reasoning-Pipelines (GPT-4, LLaMA 2) für maschinelle Übersetzung mit Prompt Engineering und Chain-of-Thought, 25% höherer BLEU-Wert.',
            'Entwurf von Evaluationsframeworks zum systematischen Vergleich von Prompts, Kontexten und Modellen.',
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
          location: 'Casablanca, Marokko',
          Date: 'Mär 2022 - Jul 2023',
          Details: [
            'Technische Leitung eines 3-köpfigen Teams beim Aufbau von ML-Pipelines zur Dokumentenverarbeitung für 156+ Dokumenttypen im Bankensektor, 30% weniger Integrationsaufwand pro neuem Format.',
            'Architektur von REST-APIs zur Anbindung von ML-Modellen an Geschäftsprozesse: 10.000+ Transaktionen pro Monat bei 99,2% Verfügbarkeit auf AWS mit Docker und Kubernetes.',
          ],
          Badges: [
            'Technische Leitung',
            'Document AI',
            'ML-Pipelines',
            'REST-APIs',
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
      Diploma: 'Master in Data Science',
      School: 'Universität Cadi Ayyad',
      Place: 'Marrakesch, Marokko',
      Date: '2020 – 2022',
    },
    {
      Diploma: 'Bachelor in Informatik',
      School: 'Universität Cadi Ayyad',
      Place: 'Marrakesch, Marokko',
      Date: '2017 – 2020',
    },
  ],
  Skills: [
    'GenAI und LLMs: RAG, LLM-Agenten, Tool Calling, Conversational AI, Voice AI, Prompt- und Context-Engineering, Evaluation',
    'Machine Learning: PyTorch, Transformers, Fine-Tuning von BERT- und LLaMA-Modellen, scikit-learn',
    'MLOps und Cloud: AWS, Docker, Kubernetes, Terraform, GitHub-Actions-CI/CD, Modell- und Prompt-Versionierung, Monitoring',
    'Backend und Frontend: Python (Experte), FastAPI, PostgreSQL, Redis, Celery; TypeScript, React, Next.js',
    'Führung: technische Leitung eines 3-köpfigen Teams, Use-Case-Workshops mit Fachbereichen, Kundenkommunikation',
  ],
  Technologies: [
    { Family: 'GenAI & Voice', Items: ['OpenAI', 'Pydantic AI', 'LangChain', 'LiveKit', 'Soniox', 'ElevenLabs'] },
    { Family: 'Retrieval', Items: ['Qdrant', 'Embeddings', 'Chunking'] },
    { Family: 'Backend', Items: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Celery'] },
    { Family: 'Frontend', Items: ['TypeScript', 'React', 'Next.js'] },
    { Family: 'Cloud & MLOps', Items: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'] },
  ],
  Languages: [
    { Name: 'Englisch', Level: 'C1' },
    { Name: 'Deutsch', Level: 'A2' },
    { Name: 'Französisch', Level: 'B2' },
    { Name: 'Arabisch', Level: 'Muttersprache' },
  ],
  Diplomas: ['Bachelor in Informatik (2020)'],
  Interests: ['Reisen', 'Lesen', 'Gitarre', 'Design', 'Sprachen'],
  SoftSkills: [
    'End-to-End-Verantwortung',
    'Technische Führung',
    'Kommunikation mit Stakeholdern',
    'Pragmatische Abwägungen',
  ],
}
