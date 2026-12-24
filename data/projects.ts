/**
 * Projects Data
 * Centralized repository of all portfolio projects
 * Organized by category with featured projects highlighted
 */

export interface ProjectOutcome {
  value: string;
  label: string;
}

export interface ProjectCaseStudy {
  problem: string;
  contribution: string[];
  architecture: string[];
  outcomes: ProjectOutcome[];
  confidentiality?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  summary?: string;
  longDescription?: string;
  technologies: string[];
  categories: ('web' | 'mobile' | 'ai' | 'fullstack' | 'data' | 'other')[];
  featured: boolean;
  showcaseRank?: number;
  caseStudy?: ProjectCaseStudy;
  imageUrl?: string;
  thumbnailUrl?: string;
  /** Gallery screenshots shown on the project detail page. */
  images?: string[];
  githubUrl?: string;
  liveUrl?: string;
  demoVideoUrl?: string;
  publicationUrl?: string;
  completedDate?: string;
  teamSize?: number;
  role?: string;
}

export const projectsData: Project[] = [
  // ===============================
  // FEATURED PROJECT - DORA
  // ===============================
  {
    id: 'dora-invoice-processor',
    title: 'Document Recognition Assistant (DORA)',
    description: 'Enterprise LLM document-extraction platform: a Gemini 2.0 (Vertex AI) pipeline that parses PDF/image invoices into 15+ structured fields with per-field confidence scoring and validation. Processes 10,000+ invoices monthly at 95%+ accuracy — my production AI-engineering work.',
    summary: 'Production invoice extraction that turns PDFs and images into validated structured data, reducing manual entry for a high-volume finance workflow.',
    showcaseRank: 1,
    caseStudy: {
      problem: 'High-volume invoice processing required manual data entry and validation across PDF and image documents, creating a slow and repetitive finance workflow.',
      contribution: [
        'Architected and built the full-stack document analyzer and reviewer end to end.',
        'Developed the Gemini extraction pipeline with per-field confidence scoring and validation.',
        'Built the Next.js review experience and FastAPI services, then deployed the system on GCP with Docker and GKE.',
        'Migrated the data layer from BigQuery to Cloud SQL PostgreSQL while maintaining service availability.',
      ],
      architecture: [
        'Next.js and PDF.js split-screen review interface with confidence-aware validation.',
        'FastAPI, SQLAlchemy, PostgreSQL, and Cloud Storage for document and workflow services.',
        'Vertex AI Gemini for structured extraction, with Microsoft Graph and SharePoint integration.',
        'Docker, GKE, Helm, and GitHub Actions for deployment and operations.',
      ],
      outcomes: [
        { value: '10,000+', label: 'invoices processed monthly' },
        { value: '95%+', label: 'field extraction accuracy' },
        { value: '70%', label: 'reduction in manual data entry' },
      ],
      confidentiality: 'Enterprise project for Albertsons Philtech. Source code and the live internal system are confidential; this case study focuses on architecture, contribution, and verified outcomes.',
    },
    longDescription: `Enterprise AI-powered invoice processing platform that automates document extraction, validation, and export workflows. Successfully processes 10,000+ invoices monthly with 95%+ accuracy using Google Cloud AI (Gemini 2.0).

**Key Achievements:**
• AI-Powered Invoice Extraction: Extracts 15+ fields from PDF/image invoices with intelligent parsing and confidence scoring
• Zero-Downtime Database Migration: Migrated from BigQuery to Cloud SQL PostgreSQL maintaining 100% uptime
• SharePoint Integration: Automated file synchronization via Microsoft Graph API with batch processing
• Professional Excel Export: Oracle EBS integration-ready format with auto-formatting
• Advanced UI/UX: Split-screen PDF viewer with dark/light theme and keyboard shortcuts

**Technical Highlights:**
• Processing Speed: 50-100 invoices/minute
• Accuracy: 95%+ field extraction confidence
• Uptime: 99.9% during migration period
• User Efficiency: 70% reduction in manual data entry
• Monthly Volume: 10,000+ invoices processed

**Architecture:**
Backend: FastAPI (Python 3.11), SQLAlchemy, PostgreSQL (Cloud SQL), BigQuery
Frontend: Next.js 14 (App Router), shadcn/ui, Tailwind CSS, PDF.js
AI/ML: Google Vertex AI (Gemini 2.0 Flash)
Infrastructure: GCP, Docker, Cloud Run, Kubernetes (GKE), Helm, GitHub Actions`,
    technologies: [
      'FastAPI',
      'Python 3.11',
      'PostgreSQL',
      'BigQuery',
      'Google Vertex AI',
      'Gemini 2.0',
      'Next.js 14',
      'React',
      'TypeScript',
      'shadcn/ui',
      'Tailwind CSS',
      'PDF.js',
      'SQLAlchemy',
      'Docker',
      'Kubernetes',
      'Helm',
      'GitHub Actions',
      'Google Cloud Platform',
      'Cloud Run',
      'Microsoft Graph API'
    ],
    categories: ['fullstack', 'ai'],
    featured: true,
    thumbnailUrl: '/images/projects/dora/dora-1.png',
    imageUrl: '/images/projects/dora/dora-1.png',
    images: [
      '/images/projects/dora/dora-1.png',
      '/images/projects/dora/dora-2.png',
      '/images/projects/dora/dora-3.png',
      '/images/projects/dora/dora-4.png',
    ],
    githubUrl: 'RESTRICTED',
    liveUrl: 'RESTRICTED',
    completedDate: '2025-12',
    teamSize: 1,
    role: 'Full Stack Developer & AI Engineer',
  },

  // ===============================
  // PROFESSIONALLY YOU - AI DIGITAL TWIN CHATBOT - FEATURED
  // ===============================
  {
    id: 'professionally-you-digital-twin',
    title: 'Professionally You - AI Career Digital Twin',
    description: 'An AI-powered career chatbot that acts as your professional digital twin, answering questions about your background as *you*. Built on Google Gemini (Vertex AI) with RAG grounding over your LinkedIn profile, an LLM-as-judge guardrail + evaluator loop, tool-based lead capture, and a token-gated admin dashboard.',
    longDescription: `An AI-powered career chatbot that acts as your professional digital twin. It answers questions about your background, skills, and experience as *you*, backed by Google Gemini (Vertex AI) and grounded in your LinkedIn profile and career summary via retrieval.

**What it does:**
Visitors chat with a persona that represents you professionally to potential employers or clients. Replies stream token-by-token in a distinctive terminal-style "session log" UI (\`you ›\` / \`allen ›\` labels, hairline dividers, a mono receipt line like \`[ok · 1.2s · gemini-2.5-pro]\`) — no generic chat bubbles.

**Agentic architecture:**
• RAG Retrieval — the LinkedIn PDF is chunked, embedded, and only query-relevant snippets are pulled into each prompt instead of dumping the whole document every turn. The index builds automatically on first startup.
• Bounded tool-calling loop — the backend runs a tool-calling loop against Gemini, retrieving relevant profile context per question and persisting each conversation.
• Tool-based lead & question capture — tool calls record interested visitors' contact details and questions the twin can't answer, persisted to the database and pushed to your phone.

**Guardrail + Evaluator (LLM-as-judge):**
• An input guardrail blocks off-topic or abusive messages with a redirect.
• An output evaluator checks each reply for on-persona accuracy and retries once with feedback if it fails.
• Both fail open if the judge call errors, so the chat never hard-breaks.

**Admin & Operations:**
• Token-gated admin dashboard to review captured leads, unanswered questions, and full conversation transcripts, edit your profile, and rebuild the RAG index from the browser.
• Push notifications via Pushover for real-time lead alerts (optional).
• Per-IP rate limiting on the chat endpoints.

**Architecture:**
Next.js frontend (chat UI + admin dashboard) streams \`POST /api/chat/stream\` (Server-Sent Events) directly from a FastAPI backend. The backend talks to Vertex AI via its OpenAI-compatible endpoint for chat and its native embeddings API, with credentials from Application Default Credentials (cached, refreshed only on expiry). The RAG index is a plain JSON file — no vector DB.

**Tech Highlights:**
• Frontend: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
• Backend: FastAPI, Python 3.12, SQLAlchemy 2.0, Pydantic v2
• AI/ML: Google Vertex AI (Gemini 2.5), native embeddings, RAG over LinkedIn
• Storage: Postgres in the container stack; SQLite by default when running locally
• Runtime: Containerized with Podman/Docker via \`podman-compose.yml\` (web + api + Postgres) for one-command self-hosted deployment
• Testing: Fully offline backend test suite (Vertex AI and Pushover mocked)`,
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'FastAPI',
      'Python 3.12',
      'SQLAlchemy 2.0',
      'Pydantic v2',
      'Google Vertex AI',
      'Gemini 2.5',
      'RAG',
      'Embeddings',
      'LLM-as-Judge',
      'Server-Sent Events',
      'PostgreSQL',
      'SQLite',
      'Pushover',
      'Podman',
      'Docker',
    ],
    categories: ['ai', 'fullstack'],
    featured: true,
    thumbnailUrl: '/images/projects/ai-me/me0.jpeg',
    imageUrl: '/images/projects/ai-me/me0.jpeg',
    images: [
      '/images/projects/ai-me/me0.jpeg',
      '/images/projects/ai-me/me1.jpeg',
      '/images/projects/ai-me/me2.jpeg',
      '/images/projects/ai-me/me3.jpeg',
      '/images/projects/ai-me/me4.jpeg',
      '/images/projects/ai-me/me5.jpeg',
      '/images/projects/ai-me/me6.jpeg',
      '/images/projects/ai-me/me7.jpeg',
    ],
    githubUrl: 'https://github.com/AllenDiaz/Professionally-You',
    liveUrl: 'RESTRICTED',
    completedDate: '2025-09',
    teamSize: 1,
    role: 'Full Stack Developer & AI Engineer',
  },

  // ===============================
  // ALBERTSONS CCAI VOICEBOT - ENTERPRISE CONVERSATIONAL AI - FEATURED
  // ===============================
  {
    id: 'albertsons-ccai-voicebot',
    title: 'Contact Center AI Voicebot (Albertsons)',
    description: "Enterprise conversational AI voice bots for Albertsons' Contact Center, built with Google Cloud CCAI and serving 2,200+ stores. Turned rigid rule-based IVR workflows into natural, conversational AI, backed by APIs and backend services that power the voice automation platform. Production work with the AI Team (INCITE).",
    summary: 'Conversational contact-center automation that replaces rigid phone menus with intent-driven voice experiences across a large retail footprint.',
    showcaseRank: 2,
    caseStudy: {
      problem: 'Rule-based IVR menus made contact-center interactions rigid and difficult to navigate, while the automation platform needed to support a large retail operation.',
      contribution: [
        'Designed and developed APIs and backend services for the voice automation platform as part of the AI Team (INCITE).',
        'Helped migrate rule-based call workflows into intent-driven conversational experiences with Dialogflow CX.',
        'Used LLM-assisted design, implementation, debugging, and documentation workflows to accelerate delivery.',
      ],
      architecture: [
        'Google Cloud Contact Center AI and Dialogflow CX for intents, flows, and conversational state.',
        'Backend APIs and services connect conversational workflows with enterprise systems.',
        'Escalation paths preserve a route to human agents when automation cannot resolve a request.',
      ],
      outcomes: [
        { value: '2,200+', label: 'retail stores supported' },
        { value: 'IVR → AI', label: 'rule-based flows modernized' },
      ],
      confidentiality: 'Production enterprise work delivered with the AI Team (INCITE). Source code, live systems, and implementation details beyond this overview are confidential.',
    },
    longDescription: `Production conversational-AI voice bots built for Albertsons' Contact Center on Google Cloud's Contact Center AI (CCAI) platform, serving 2,200+ retail stores. This is enterprise work delivered with the AI Team (INCITE — Innovation & Continuous Improvement Team), replacing brittle rule-based phone workflows with natural, intent-driven conversational experiences.

**What it does:**
• Handles inbound Contact Center calls with conversational AI instead of rigid, menu-driven IVR trees
• Understands caller intent and routes, resolves, or escalates automatically across a 2,200+ store footprint
• Backed by APIs and backend services that power the voice automation platform and integrate with enterprise systems

**How it was built:**
• Google Cloud CCAI (Dialogflow CX) for intent modeling, flows, and conversational state
• Designed and developed the APIs and backend services that drive the voice automation systems
• Leveraged Claude and other LLMs across the delivery lifecycle — prompt engineering, solution design, code generation, debugging, and documentation — to accelerate delivery
• Migrated rule-based call workflows into maintainable conversational AI experiences

**Impact:**
• Serves 2,200+ Albertsons Companies stores in production
• Converts rule-based Contact Center workflows into conversational AI, improving caller experience and deflecting routine calls from human agents
• Part of a broader enterprise modernization effort by the AI Team (INCITE)

*Enterprise/proprietary project — source code and live system are internal to Albertsons and cannot be shared publicly.*`,
    technologies: [
      'Google Cloud CCAI',
      'Dialogflow CX',
      'Conversational AI',
      'Claude',
      'LLMs',
      'Prompt Engineering',
      'Node.js',
      'REST APIs',
      'Backend Services',
      'Google Cloud Platform',
    ],
    categories: ['ai'],
    featured: true,
    thumbnailUrl: '/images/projects/ccai/voice.jpeg',
    imageUrl: '/images/projects/ccai/voice.jpeg',
    images: [
      '/images/projects/ccai/voice.jpeg',
    ],
    githubUrl: 'RESTRICTED',
    liveUrl: 'RESTRICTED',
    completedDate: '2026-04',
    role: 'AI Engineer / Full Stack Developer',
  },

  // ===============================
  // PROMPTFIT - MODEL-AWARE PROMPT TUNER - FEATURED
  // ===============================
  {
    id: 'promptfit-prompt-tuner',
    title: 'PromptFit - Model-Aware Prompt Tuner',
    description: 'Write one prompt, tune it for any model, and see exactly why it got better. PromptFit rewrites a prompt to match the prompting conventions of the model you ship to — Claude Opus, ChatGPT/GPT, Gemini, or Azure OpenAI — and names every rule it applied. One fixed engine (Gemini 2.5 Flash on Vertex AI) does the rewriting; the target you pick only selects which conventions get applied.',
    summary: 'An inspectable prompt-tuning tool that rewrites for a target model, explains every applied rule, and exposes the trade-offs in its evaluation design.',
    showcaseRank: 3,
    caseStudy: {
      problem: 'A prompt that works well for one model can underperform on another, while most rewrite tools hide the conventions and reasoning behind their output.',
      contribution: [
        'Designed and built the stateless FastAPI and Next.js product end to end.',
        'Implemented model-specific rulebooks, a LangGraph rewrite node, word-level diffs, and explicit rule explanations.',
        'Added an out-of-band promptfoo evaluation setup and documented the limits of using one engine for rewriting and previewing.',
      ],
      architecture: [
        'A fixed Gemini 2.5 Flash engine performs every rewrite; target providers select rulebooks rather than live provider connections.',
        'Plain Python rulebooks keep model conventions readable and make additional targets inexpensive to add.',
        'A stateless API avoids databases and prompt persistence; the UI presents diffs, rule chips, and optional side-by-side previews.',
        'Promptfoo provides independent offline A/B evaluation outside the product path.',
      ],
      outcomes: [
        { value: '4 targets', label: 'model-specific rulebooks' },
        { value: '0', label: 'prompts persisted by design' },
        { value: 'Public', label: 'source and evaluation config' },
      ],
    },
    longDescription: `A stateless, single-shot prompt-optimization tool. "Good prompt" isn't universal — it's model-specific. What makes Claude Opus reliable (XML-tagged structure, an explicit role, a "think before answering" nudge) isn't what makes GPT reliable (system-role weighting, Markdown, few-shot examples), and neither matches what Gemini rewards (front-loaded instructions, the question placed right before generation). PromptFit turns that trial-and-error into a repeatable, inspectable step.

**What it does:**
• Paste a prompt, pick a target model, and get back an improved prompt with a word-level diff against your original — so you can see exactly what changed.
• See the reasoning as rule chips: each one a named, target-specific convention with a fixed, pre-written explanation of why it matters for that model — not an LLM improvising after the fact.
• Optionally run both prompts live through the engine side by side (a sample input is substituted for any \`{{input}}\` token) to preview the shape of the output — clearly labeled as a Gemini-engine preview, not a run against the real target provider.

**Key design decisions:**
• The engine never changes. Every rewrite is generated by Gemini 2.5 Flash on Vertex AI, regardless of the target selected. Claude Opus, GPT, Gemini, and Azure OpenAI are rulebooks, not live connections — the app never calls their providers directly.
• The rewrite graph is target-agnostic. It's a one-node LangGraph pipeline that reads whichever rulebook matches the request and asks the engine to apply the rules that genuinely help. Adding a fifth target is a new rulebook file — zero changes to the graph, the API, or the engine client.
• Rulebooks are the actual product. They live at \`backend/app/rulebooks/<target>.py\` as plain, readable Python — no config DSL. Azure OpenAI aliases the ChatGPT rulebook rather than duplicating it.
• Stateless by design. No database, no session store, no disk writes for prompts. Refresh the page and it's gone — intentional for v1.

**Validating that the rewrites actually help:**
Empirical A/B comparison is deliberately kept out of the app and delegated to promptfoo, which A/Bs the original prompt against its PromptFit rewrite, scored by an independent \`gemini-2.5-pro\` judge under a rubric designed to ignore length/formatting bias. Honest limitation, stated up front: the delivered config runs both sides through the same Gemini engine that wrote the rewrite — it proves the rewrite is different and structurally sound, not that it wins on the actual target provider. Closing that gap is the top of the v2 list.

**Architecture:**
Backend: Python 3.12 (uv for env/deps), FastAPI with Pydantic models at every boundary, LangGraph for the rewrite pipeline, Vertex AI (\`google-genai\`) as the engine client.
Frontend: Next.js 15 (App Router), React 19, TypeScript 5 (strict), Tailwind CSS v4 + shadcn/ui.
Validation: promptfoo with an independent \`gemini-2.5-pro\` judge, run out-of-band.`,
    technologies: [
      'FastAPI',
      'Python 3.12',
      'LangGraph',
      'Pydantic',
      'Google Vertex AI',
      'Gemini 2.5 Flash',
      'Next.js 15',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'shadcn/ui',
      'promptfoo',
      'uv',
      'Prompt Engineering',
    ],
    categories: ['ai', 'fullstack'],
    featured: true,
    thumbnailUrl: '/images/projects/ai-prompt/ai1.jpeg',
    imageUrl: '/images/projects/ai-prompt/ai1.jpeg',
    images: [
      '/images/projects/ai-prompt/ai1.jpeg',
      '/images/projects/ai-prompt/ai2.jpeg',
      '/images/projects/ai-prompt/ai3.jpeg',
    ],
    githubUrl: 'https://github.com/AllenDiaz/AI-Prompt',
    liveUrl: 'RESTRICTED',
    completedDate: '2026-09',
    teamSize: 1,
    role: 'Full Stack Developer & AI Engineer',
  },

  // ===============================
  // CHURCH WEBSITE PROJECT
  // ===============================
  {
    id: 'friends-connection-ministry',
    title: 'Friends Connection Baptist Church Website',
    description: 'A comprehensive church website built with Next.js 15, TypeScript, and Tailwind CSS. Features 9 complete pages including an interactive event calendar with past and upcoming events, ministries showcase, and full church information system.',
    longDescription: `A modern, full-featured church website built with Next.js 15, TypeScript, and Tailwind CSS. Comprises 9 complete pages with responsive design, interactive navigation, and comprehensive church information system.

**9 Complete Pages:**
• Home - Landing page with church introduction and mission
• About - Church history, beliefs, and leadership
• Services - Worship service times and details
• Ministries - Ministry programs and activities showcase
• Events - Interactive calendar with past and upcoming events
• Contact - Contact information and inquiry form
• Gallery - Photo gallery of church events and activities
• Resources - Sermons, bulletins, and downloadable materials
• Give - Online giving and donation information

**Key Features:**
• Interactive Event Calendar: Dynamic event management with calendar view, filtering by month/year
• Past Events Archive: Comprehensive archive of previous church events with photos and details
• Upcoming Events Display: Featured upcoming events with countdown timers and registration links
• Responsive Navigation: Mobile hamburger menu with smooth transitions
• Server-Side Rendering: Optimized performance with Next.js App Router
• TypeScript Integration: Full type safety across all components
• Modern UI/UX: Clean design with Tailwind CSS utilities
• Optimized Font Loading: Geist font family for modern aesthetics
• SEO Optimized: Meta tags and structured data for search engines

**Event Management System:**
The event page features a sophisticated calendar system that allows users to:
• View events in calendar format with monthly navigation
• Filter events by category (worship, fellowship, outreach, youth)
• See detailed event information including time, location, and description
• Browse past events archive with photo galleries
• Register for upcoming events with integrated forms
• Export events to personal calendars (iCal/Google Calendar)

**Design Features:**
• Mobile-first responsive design approach
• Clean white/gray palette with blue accents for CTAs
• Consistent typography with Geist font family
• Sticky navbar with smooth scroll behavior
• Card-based layouts for content organization
• Hover effects and smooth transitions
• Semantic HTML and ARIA labels for accessibility
• Dark mode support with system preference detection

**Technical Implementation:**
• Component-based architecture with reusable UI elements
• Client and Server Components optimization
• Image optimization with Next.js Image component
• Form validation with real-time feedback
• Loading states and error handling
• Progressive Web App (PWA) capabilities

**Learning Outcomes:**
• Next.js 15 App Router architecture
• TypeScript in React applications
• Tailwind CSS utility-first approach
• Component-based design patterns
• Responsive web design principles
• Modern React patterns (Server Components)
• Event management system implementation
• Calendar UI/UX design patterns

**Performance Metrics:**
• Fast page loads with Next.js SSR
• 100% TypeScript coverage
• 9 fully responsive pages
• Mobile-first design
• Latest Next.js 15 & React 19
• Lighthouse score: 95+ across all categories`,
    technologies: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'ESLint',
      'PostCSS'
    ],
    categories: ['web', 'fullstack'],
    featured: false,
    thumbnailUrl: '/images/projects/fc/fc1.png',
    imageUrl: '/images/projects/fc/fc1.png',
    images: [
      '/images/projects/fc/fc1.png',
      '/images/projects/fc/fc2.png',
      '/images/projects/fc/fc3.png',
      '/images/projects/fc/fc4.png',
      '/images/projects/fc/fc5.png',
      '/images/projects/fc/fc6.png',
    ],
    githubUrl: 'https://github.com/AllenDiaz/Friends-Connection-Baptist-Church',
    liveUrl: 'https://www.friendsconnection.org/',
    completedDate: '2024-12',
    teamSize: 1,
    role: 'Full Stack Developer',
  },

  // ===============================
  // PHIRECORD - HEALTHCARE MANAGEMENT SYSTEM - FEATURED
  // ===============================
  {
    id: 'phirecord-healthcare-system',
    title: 'PhiRecord - Healthcare Management System',
    description: 'Enterprise-grade healthcare management system for medical records management in rural health facilities across the Philippines. Features multi-role authentication, HIPAA-compliant data handling, and inter-hospital referral system. Published in IEEE 2024 ISCI.',
    longDescription: `Comprehensive healthcare management system designed to streamline medical records management across hospitals, healthcare professionals, and patients in the Philippines. Built with security and scalability at its core, facilitating secure management of Protected Health Information (PHI) with HIPAA-compliant data handling.

**Academic Recognition:**
Published and presented at 2024 IEEE 6th Symposium on Computers & Informatics (ISCI)
IEEE Publication: https://ieeexplore.ieee.org/document/10668022

**Multi-Role Authentication System:**
• Role-Based Access Control (RBAC) for 4 user types: Admin, Hospital, Doctor, and Patient
• Two-Factor Authentication (2FA) via Email (PHPMailer) and SMS (Twilio)
• Secure Session Management with CSRF protection
• Pending Approval Workflow for new registrations with ID verification
• Session Fixation Prevention with session regeneration on login

**Medical Records Management:**
• Admission Forms - Complete patient admission records with vital signs tracking
• Prenatal Checkup Forms - Specialized maternal healthcare records with gravida/para tracking
• Medical Certificates - Digital certificate generation and management
• Prescription Management - Doctor-issued prescriptions linked to patient records
• Soft Deletes - Archive system for historical records with audit trail

**Hospital Management Dashboard:**
• Patient Management - Track active, pending, and archived patient records
• Doctor Management - Verify and manage healthcare providers
• Inter-Hospital Referral System - Transfer patient records between facilities
• Real-time Analytics - Dashboard metrics for administrative oversight
• Role-specific dashboards with intuitive navigation

**Document Management:**
• PDF Generation - Export medical records and certificates (DomPDF/TCPDF)
• Secure File Upload - Document verification with League Flysystem
• Profile Management - User profile pictures and ID document storage
• MIME type and size restrictions for security

**Communication System:**
• Email Notifications - Automated emails for registration approval and login codes
• SMS Verification - Phone-based OTP for enhanced security (Twilio SDK)
• Request System - Patient requests for medical documents with approval workflow
• Real-time validation with client-side form validation

**Architecture Highlights:**
• Clean Architecture Principles - Separation of Concerns with Controllers, Services, Entities, and Repositories
• Design Patterns - Repository, Service Layer, Factory, Provider, Middleware, and DTOs
• Dependency Injection - Constructor injection with PHP-DI 6 for testability
• PSR Standards - PSR-4 autoloading, PSR-7 HTTP messages
• Normalized Database Schema - 3NF design with proper entity relationships

**Security Implementation:**
• Role-Based Middleware - Route protection per user role
• CSRF Token Validation - Form tampering prevention
• XSS Protection - Output escaping and input sanitization
• SQL Injection Prevention - Prepared statements via Doctrine ORM
• Password Hashing - bcrypt/Argon2 secure hashing
• File Upload Validation - MIME type and size restrictions

**Project Metrics:**
• 15,000+ Lines of PHP Code
• 50+ Database Migrations (version-controlled)
• 20+ Specialized Controllers
• 17+ Doctrine Entities
• 19+ Business Logic Services
• 15+ Custom Middleware Components
• 100+ RESTful API Routes

**Business Impact:**
• Reduces administrative overhead by 60%
• Improves patient data accessibility by 80%
• Enables seamless inter-hospital collaboration
• Ensures compliance with healthcare data regulations
• Digital record management eliminates physical storage needs
• Faster patient processing with quick medical history access

**Technical Challenges Solved:**
• Multi-Tenant Architecture - Isolated hospital data with shared infrastructure
• Complex Permissions - Granular access control for sensitive medical data
• Document Generation - Dynamic PDF creation from database records
• Two-Factor Authentication - Multi-channel verification system (Email/SMS)
• Zero-Downtime Database Migrations - Version-controlled schema updates
• Session Security - Protection against hijacking and fixation
• Optimized Database Queries - Eager loading to prevent N+1 queries

**Deployment & DevOps:**
• Dockerized Infrastructure - Easy deployment across environments with Docker Compose
• Nginx Configuration - High-performance web server setup
• MySQL Container - Production database with InnoDB engine
• Asset Optimization - Minified CSS/JS with Webpack Encore
• PHPUnit Testing - Unit testing framework for code quality`,
    technologies: [
      'PHP 8.1',
      'Slim Framework 4',
      'Doctrine ORM 2',
      'Doctrine DBAL 3',
      'PHP-DI 6',
      'MySQL 8.0',
      'Bootstrap 5.3',
      'jQuery',
      'DataTables',
      'Webpack Encore',
      'Docker',
      'Docker Compose',
      'Nginx',
      'Twilio SDK',
      'PHPMailer',
      'DomPDF',
      'TCPDF',
      'Symfony Console',
      'PHPUnit',
      'Composer',
      'Git'
    ],
    categories: ['fullstack', 'data'],
    featured: true,
    thumbnailUrl: '/images/projects/pr/pr1.jpeg',
    imageUrl: '/images/projects/pr/pr1.jpeg',
    images: [
      '/images/projects/pr/pr1.jpeg',
      '/images/projects/pr/pr2.jpeg',
      '/images/projects/pr/pr3.jpeg',
      '/images/projects/pr/pr4.jpeg',
      '/images/projects/pr/pr5.jpeg',
      '/images/projects/pr/pr6.jpeg',
      '/images/projects/pr/pr7.jpeg',
      '/images/projects/pr/pr8.jpeg',
    ],
    githubUrl: 'https://github.com/AllenDiaz/Phirecord',
    liveUrl: 'RESTRICTED',
    publicationUrl: 'https://ieeexplore.ieee.org/document/10668022',
    completedDate: '2024-08',
    teamSize: 1,
    role: 'Full Stack Developer & System Architect',
  },

  // ===============================
  // 3D INTERACTIVE PORTFOLIO - FEATURED
  // ===============================
  {
    id: '3d-interactive-portfolio',
    title: '3D Interactive Portfolio with React Three Fiber',
    description: 'Recruiter-first AI and full-stack portfolio pairing outcome-led case studies with a procedural React Three Fiber office. Includes a poster-first cinematic preview, adaptive rendering tiers, a three-stop tour, and keyboard-friendly access to all important content.',
    longDescription: `A recruiter-first engineering portfolio that combines outcome-led case studies with an optional procedural 3D office. Built with Next.js 16, React 19, TypeScript, React Three Fiber, and Three.js.

**Portfolio Experience:**
• Server-rendered project index and statically generated case-study pages
• Structured problem, contribution, architecture, and outcome sections for selected AI and full-stack work
• Cinematic homepage preview that starts from a lightweight poster and enables live 3D only on capable desktop devices
• Dedicated interactive office with a three-stop tour, free exploration, and a keyboard-friendly content directory
• Immediate content opening while camera flights run in the background

**Procedural 3D Engineering:**
• Office, furniture, characters, robots, and desk objects built from Three.js primitives
• Canvas-generated monitor textures with tier-controlled live terminal updates
• Custom GLSL binary walls, reflective flooring, dynamic lighting, and cinematic camera movement
• Preview and interactive scene modes share the same procedural scene composition
• No external 3D model files

**Accessibility and Resilience:**
• Focus-managed shared dialogs with keyboard trapping, Escape handling, focus restoration, and scroll locking
• Reduced-motion support for camera and interface movement
• Muted-by-default procedural audio that initializes only after explicit unmute
• Office directory and project links remain available when WebGL cannot render
• Semantic server-rendered content for visitors who prefer conventional pages

**Performance Architecture:**
• High, medium, and low quality tiers control DPR, shadows, reflections, particles, post-processing, and screen redraw rates
• Robot counts scale from five on high to three on medium and two on low; low-tier robots remain static
• Homepage rendering pauses when offscreen or when the document is hidden
• Adaptive runtime quality reduction and explicit canvas texture disposal
• Dynamic client-only loading isolates Three.js from server rendering

**Technical Architecture:**
• Next.js App Router with server components for core content and client components for interaction
• Zustand connects 3D objects, camera state, project data, and DOM overlays
• GSAP powers bounded cinematic and guided camera flights
• Framer Motion provides interface transitions with reduced-motion handling
• Centralized project data drives showcase ordering, search, filters, metadata, sitemap, and case-study routes`,
    technologies: [
      'Next.js 16',
      'React 19',
      'React Three Fiber',
      'Three.js',
      'TypeScript',
      'GSAP',
      'Zustand',
      '@react-three/drei',
      '@react-three/postprocessing',
      'Framer Motion',
      'Tailwind CSS',
      'WebGL',
      'GLSL Shaders',
      'Web Audio API',
      'Canvas API',
      'Vercel'
    ],
    categories: ['web', 'fullstack'],
    featured: true,
    thumbnailUrl: '/images/projects/p/p1.png',
    imageUrl: '/images/projects/p/p1.png',
    images: [
      '/images/projects/p/p1.png',
      '/images/projects/p/p2.png',
      '/images/projects/p/p3.png',
      '/images/projects/p/p4.png',
      '/images/projects/p/p5.png',
      '/images/projects/p/p6.png',
    ],
    githubUrl: 'https://github.com/AllenDiaz/my-3d-portfolio',
    liveUrl: 'https://allen-diaz-porfolio.vercel.app/',
    completedDate: '2026-02',
    teamSize: 1,
    role: 'Full Stack Developer & 3D Graphics Engineer',
  },

  // ===============================
  // YELPCAMP - FULL-STACK WEB APPLICATION - FEATURED
  // ===============================
  {
    id: 'yelpcamp-fullstack',
    title: 'YelpCamp - Campground Discovery Platform',
    description: 'Modern full-stack web application for discovering, sharing, and reviewing campgrounds. Migrated from monolithic EJS to decoupled REST API + Next.js 16 architecture with JWT authentication, MapTiler clustering, Cloudinary uploads, and Docker containerization.',
    longDescription: `A production-ready, full-stack web application that allows users to discover, share, and review campgrounds. Features a decoupled architecture with RESTful API backend and responsive Next.js frontend, demonstrating advanced web development skills including authentication, cloud services integration, interactive mapping, and containerization.

**Architecture Migration Achievement:**
Successfully migrated from monolithic server-rendered architecture (Express + EJS + Passport.js sessions) to modern decoupled architecture (Express REST API + Next.js + JWT) demonstrating ability to refactor and modernize legacy codebases.

**User Authentication & Authorization:**
• JWT-based Stateless Authentication - Token-based auth with automatic refresh and logout
• Secure Password Hashing - bcrypt implementation with salt rounds
• Protected Routes - Role-based access control for campground authors
• Persistent Authentication State - Token management with Zustand state
• Authorization Middleware - Express middleware for protected API endpoints
• Automatic Token Expiration - Secure session management with token refresh

**Campground Management System:**
• Full CRUD Operations - Create, read, update, and delete campgrounds
• Multi-Image Upload - Support for multiple images per campground via Cloudinary SDK
• Interactive Image Carousel - Gallery with navigation controls
• Automatic Geocoding - Convert text addresses to coordinates with MapTiler API
• Author Authorization - Only campground creators can edit/delete their listings
• Form Validation - Client-side (React Hook Form) and server-side (Joi) validation
• Image Management - Upload, preview, and delete functionality

**Interactive Mapping Features:**
• Dynamic Cluster Map - MapTiler SDK with real-time clustering of nearby campgrounds
• Individual Location Maps - Preview map for each campground detail page
• Interactive Markers - Clickable markers with popup campground information
• Zoom Controls - Full navigation with zoom and pan capabilities
• Geospatial Queries - MongoDB geospatial indexing for location-based searches
• Custom Styling - Teal-themed map markers matching brand identity

**Review & Rating System:**
• Star Rating System - 1-5 star visual rating with user feedback
• Text Reviews - Detailed user reviews with author attribution
• Review Authorization - Users can only delete their own reviews
• Aggregate Ratings - Display average ratings per campground
• Review Counts - Total review statistics per location
• Chronological Display - Newest reviews first with timestamps

**Modern UI/UX Design:**
• Dark Mode Support - Three theme options (Light, Dark, System) with localStorage persistence
• Responsive Design - Mobile-first approach working seamlessly on all devices
• Toast Notifications - User feedback for actions (success, error, info)
• Loading States - Skeleton screens and spinners for better UX
• Error Handling - Comprehensive error messages with recovery options
• Form Validation Feedback - Real-time validation with error messages
• Smooth Animations - Tailwind CSS transitions and hover effects

**API Architecture & Security:**
• RESTful API Design - 12+ endpoints following REST principles
• Interactive Swagger Documentation - OpenAPI 3.0 specs at /api-docs
• JWT Token Management - Secure stateless authentication
• NoSQL Injection Prevention - Express Mongo Sanitize middleware
• XSS Protection - sanitize-html for user input
• Security Headers - Helmet middleware for HTTP headers
• CORS Configuration - Cross-origin resource sharing setup
• Request Logging - Morgan HTTP request logger
• Schema Validation - Joi validation for all API requests

**Database Design & Optimization:**
• MongoDB with Mongoose ODM - NoSQL database with schema validation
• Normalized Schema Design - User → Campground → Review relationships
• Referenced Relationships - Population for efficient queries
• Virtual Properties - Computed fields for dynamic data
• Cascade Delete Operations - Automatic cleanup of related documents
• Geospatial Indexing - 2dsphere index for location queries
• Compound Indexes - Optimized query performance

**Cloud Services Integration:**
• Cloudinary SDK - Cloud-based image storage and transformation
• Image Upload Pipeline - Multer middleware for file handling
• Image Optimization - Automatic compression and format conversion
• CDN Delivery - Fast image loading via Cloudinary CDN
• Storage Management - Programmatic image deletion
• Multiple Upload Support - Batch image processing

**Frontend Architecture:**
• Next.js 16 App Router - Modern React framework with server components
• TypeScript - Full type safety with interfaces and types
• Zustand State Management - Lightweight global state
• TanStack Query - Data fetching, caching, and synchronization
• React Hook Form - Declarative form validation
• Axios with Interceptors - HTTP client with token injection
• Custom Hooks - Reusable logic for auth, API calls, and theme
• Component Library - 15+ reusable UI components

**Backend Architecture:**
• Node.js + Express.js - RESTful API server
• Middleware Pattern - Authentication, validation, error handling
• Controller Pattern - Separation of route handlers
• Model Pattern - Mongoose schemas and methods
• Service Layer - Business logic abstraction
• Error Handling Middleware - Centralized error management
• Async Error Wrapper - Clean async/await error handling

**DevOps & Containerization:**
• Docker Containerization - Multi-container setup with Docker Compose
• Development Dockerfile - Hot-reload with nodemon and volume mounting
• Production Dockerfile - Optimized multi-stage builds
• MongoDB Container - Persistent volume for database
• Environment Configuration - Separate dev/prod environment variables
• Container Orchestration - Service communication and networking
• Health Checks - Container readiness and liveness probes

**Development Workflow:**
• Git Version Control - Feature branches and meaningful commits
• Environment Variables - Configuration management with .env
• Seed Data - Testing data for development
• API Testing - Swagger UI for endpoint testing
• Hot Module Replacement - Fast development iteration
• Error Logging - Comprehensive logging for debugging

**Key Features Showcase:**
• Landing Page - Hero section with call-to-action and featured campgrounds
• Browse Gallery - Grid view with images, ratings, and quick info
• Cluster Map Page - Explore campgrounds geographically with clustering
• Campground Details - Full information with reviews, images, and location map
• User Dashboard - Manage your campground listings
• Create/Edit Forms - Multi-step forms with validation
• Review Management - Add, view, and delete reviews
• Theme Persistence - User preferences saved across sessions
• Mobile Navigation - Hamburger menu with smooth transitions

**Technical Challenges Solved:**
• JWT Migration - Converted from session-based Passport.js to stateless JWT authentication
• Token Management - Implemented automatic token refresh and expiration handling
• Image Pipeline - Built complete upload, storage, and deletion workflow with Cloudinary
• Map Integration - Integrated MapTiler SDK with clustering and geocoding
• State Synchronization - Managed global state across multiple components
• Docker Networking - Configured multi-container communication
• CORS Issues - Resolved cross-origin authentication challenges
• Type Safety - Implemented comprehensive TypeScript interfaces

**Security Implementations:**
• Password Encryption - bcrypt with configurable salt rounds
• JWT Secret Management - Environment variable security
• Input Sanitization - Prevention of NoSQL injection and XSS
• HTTP Security Headers - Helmet middleware configuration
• CSRF Protection - Token-based form security
• Rate Limiting - API endpoint throttling (future enhancement)
• Secure Cookie Handling - httpOnly and secure flags

**Performance Optimizations:**
• Image CDN - Cloudinary for fast image delivery
• Database Indexing - Optimized query performance
• API Caching - TanStack Query caching strategy
• Lazy Loading - Code splitting with Next.js dynamic imports
• Optimized Bundle Size - Tree shaking and minification
• Geospatial Queries - Efficient location-based searches

**Project Metrics:**
• 5,000+ Lines of Code
• 12+ RESTful API Endpoints
• 15+ React Components
• 3 Database Models (User, Campground, Review)
• 20+ Implemented Features
• Comprehensive Swagger API Documentation
• Docker Multi-Container Setup
• Full TypeScript Coverage

**Learning Outcomes:**
• Architectural refactoring from monolithic to microservices-ready
• JWT authentication and token lifecycle management
• RESTful API design and documentation
• Docker containerization and orchestration
• Cloud services integration (Cloudinary, MapTiler)
• TypeScript for type-safe development
• Modern React patterns with Next.js 16
• Database design and optimization
• Security best practices implementation
• DevOps workflow and deployment strategies`,
    technologies: [
      'Next.js 16',
      'Express.js',
      'TypeScript',
      'React',
      'Node.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Bcrypt',
      'Zustand',
      'TanStack Query',
      'React Hook Form',
      'Axios',
      'Tailwind CSS 4',
      'MapTiler SDK',
      'Cloudinary',
      'Multer',
      'Joi',
      'Swagger',
      'Docker',
      'Docker Compose',
      'Helmet',
      'Morgan',
      'Git'
    ],
    categories: ['fullstack', 'web'],
    featured: true,
    thumbnailUrl: '/images/projects/camp/camp1.png',
    imageUrl: '/images/projects/camp/camp1.png',
    images: [
      '/images/projects/camp/camp1.png',
      '/images/projects/camp/camp2.png',
      '/images/projects/camp/camp3.png',
      '/images/projects/camp/camp4.png',
      '/images/projects/camp/camp5.png',
    ],
    githubUrl: 'https://github.com/AllenDiaz/YelpCamp-Replicate',
    liveUrl: 'RESTRICTED',
    completedDate: '2024-11',
    teamSize: 1,
    role: 'Full Stack Developer',
  },

  // ===============================
  // SIGNAL DESK - AGENTIC RESEARCH ASSISTANT
  // ===============================
  {
    id: 'signal-desk-research-assistant',
    title: 'Signal Desk - Agentic Research Assistant',
    description: 'An agentic research assistant with a visible reasoning trace. Ask a question, watch a planner and a team of Claude researchers work it in parallel, then read the cited report they write together — live, over SSE, with every step on screen. Built on Claude (Sonnet 5 + Opus 4.8) via Vertex AI, FastAPI, and Next.js 16.',
    longDescription: `An agentic research assistant that makes the reasoning process legible. Instead of a black-box chatbot, you watch a planner decompose your question, a team of researchers work sub-questions in parallel, and a writer synthesize the findings into a cited report — every step streamed to the browser as a typed event.

**How it works (three-agent pipeline):**
1. **Plan** — an LLM decomposes your question into a handful of independently researchable sub-questions and a report outline.
2. **Research** — one agent per sub-question runs *in parallel* (\`asyncio.gather\`), each looping over \`web_search\` / \`fetch_url\` tools until it has enough evidence. A failed researcher doesn't take down the run — the report is written with whatever came back, and the UI surfaces the failure honestly.
3. **Write** — a final agent synthesizes every finding into a cited markdown report, streamed token-by-token back to the browser.

**Key design decisions:**
• **Visible trace, not a black box** — every planner step, researcher tool call, and writer token is emitted as a typed SSE event and rendered live in a trace tree beside the report.
• **Model selection matches the job** — Claude Sonnet 5 for the parallel researchers (fast, cheap, run many at once), Claude Opus 4.8 for the planner and writer (quality where it counts). Both via Vertex AI (\`AnthropicVertex\` / \`AsyncAnthropicVertex\`) — no direct Anthropic key, ADC only.
• **Graceful degradation is a feature** — tool calls will fail and researchers will time out. Every tool call is wrapped in retry-with-backoff; on final failure the orchestrator emits an \`error\` event and the writer produces a partial-but-honest report, rather than crashing the whole run.
• **Persist the trace as you emit it** — every SSE event is written to Postgres as it streams, so a run survives a disconnect and any report is shareable at a permanent \`/r/{id}\` URL.
• **Typed contracts end to end** — SSE event types are Pydantic on the API and mirrored TypeScript on the web; no untyped dicts cross the API boundary.
• **Intentional visual design** — a dark "console" for the live signal (mono type, amber accent) contrasted with a warm "paper" dispatch for the finished report. The split itself narrates the product's thesis: raw signal resolving into synthesized knowledge.

**Try it without any API keys:**
The UI works against seeded example reports with no LLM/search credentials required — the seed script inserts three example dispatches (including one with a failed research thread, to show the degrade-gracefully path).

**Architecture:**
Backend: FastAPI (fully async), \`anthropic\` SDK via \`AnthropicVertex\`/\`AsyncAnthropicVertex\`, \`tavily-python\` for web search, \`httpx\` + \`trafilatura\` for fetching, SQLAlchemy 2 (async) + Alembic + Postgres 16, \`sse-starlette\` for the streaming endpoint.
Frontend: Next.js 16 (App Router) + React 19 + TypeScript, Tailwind v4 (hand-built components, no UI kit), \`react-markdown\`, TanStack Query, native \`EventSource\`.
Infra: docker-compose, uv (Python), pnpm (JS). Playwright e2e on the web, pytest (fully mocked — no live LLM/DB) on the API.`,
    technologies: [
      'FastAPI',
      'Python 3.12',
      'Anthropic Claude',
      'Claude Sonnet 5',
      'Claude Opus 4.8',
      'Google Vertex AI',
      'Tavily',
      'httpx',
      'SQLAlchemy 2',
      'Alembic',
      'PostgreSQL',
      'Server-Sent Events',
      'sse-starlette',
      'asyncio',
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'TanStack Query',
      'Playwright',
      'Docker',
      'uv',
      'pnpm',
    ],
    categories: ['ai', 'fullstack'],
    featured: false,
    thumbnailUrl: '/images/projects/ai-research/home.png',
    imageUrl: '/images/projects/ai-research/home.png',
    images: [
      '/images/projects/ai-research/home.png',
      '/images/projects/ai-research/dispatch.png',
    ],
    githubUrl: 'https://github.com/AllenDiaz/AI-Assistant',
    liveUrl: 'RESTRICTED',
    completedDate: '2026-09',
    teamSize: 1,
    role: 'Full Stack Developer & AI Engineer',
  },
];

// ===============================
// UTILITY FUNCTIONS
// ===============================

/**
 * Get all featured projects
 */
export const getFeaturedProjects = (): Project[] => {
  return projectsData.filter(project => project.featured);
};

export const getShowcaseProjects = (): Project[] => {
  return projectsData
    .filter((project) => project.showcaseRank !== undefined)
    .sort((a, b) => (a.showcaseRank ?? Infinity) - (b.showcaseRank ?? Infinity));
};

/**
 * Get projects by category
 */
export const getProjectsByCategory = (category: 'web' | 'mobile' | 'ai' | 'fullstack' | 'data' | 'other'): Project[] => {
  return projectsData.filter(project => project.categories.includes(category));
};

/**
 * Get project by ID
 */
export const getProjectById = (id: string): Project | undefined => {
  return projectsData.find(project => project.id === id);
};

/**
 * Search projects by title, description, or technologies
 */
export const searchProjects = (query: string): Project[] => {
  const lowercaseQuery = query.toLowerCase();
  return projectsData.filter(project => 
    project.title.toLowerCase().includes(lowercaseQuery) ||
    project.description.toLowerCase().includes(lowercaseQuery) ||
    project.technologies.some(tech => tech.toLowerCase().includes(lowercaseQuery))
  );
};

/**
 * Get all unique categories
 */
export const getAllCategories = (): ('web' | 'mobile' | 'ai' | 'fullstack' | 'data' | 'other')[] => {
  return ['web', 'mobile', 'ai', 'fullstack', 'data', 'other'];
};

/**
 * Get all unique technologies across projects
 */
export const getAllTechnologies = (): string[] => {
  const techSet = new Set<string>();
  projectsData.forEach(project => {
    project.technologies.forEach(tech => techSet.add(tech));
  });
  return Array.from(techSet).sort();
};

/**
 * Get projects count by category
 */
export const getProjectsCountByCategory = (): Record<string, number> => {
  return projectsData.reduce((acc, project) => {
    project.categories.forEach(category => {
      acc[category] = (acc[category] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>);
};
