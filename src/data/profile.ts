export interface ProfileConfig {
  fullName: string
  brand: string
  monogram: string
  degree: string
  college: string
  academicPeriod: string
  currentYear: string
  expectedGraduation: string
  cgpa: string
  location: string
  email: string
  github: string
  linkedin: string
  heroLabel: string
  heroHeadlineLine1: string
  heroHeadlineLine2: string
  heroSubheadline: string
  professionalTitle: string
  supportingIntro: string
  aboutIntro: string[]
  philosophy: string
  philosophySteps: Array<{
    step: string
    caption: string
    icon: 'search' | 'compass' | 'cpu' | 'shield'
  }>
  careerInterests: Array<{
    title: string
    description: string
  }>
  heroMetrics: Array<{
    value: number
    prefix?: string
    suffix?: string
    decimals?: number
    label: string
    detail: string
  }>
  /**
   * Drop a privacy-safe résumé PDF (without phone number) at
   * `public/documents/VARUN_NS_RESUME.pdf` and set this path when ready.
   * Keep null until a privacy-safe PDF is explicitly approved for public hosting.
   */
  resumePdfPath: string | null
  footerSignature: string
}

export const PROFILE: ProfileConfig = {
  fullName: 'Varun N S',
  brand: 'VARUN N S.',
  monogram: 'VARUN.',
  degree: 'B.E. Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
  college: 'Sri Eshwar College of Engineering, Coimbatore',
  academicPeriod: '2025–2029',
  currentYear: 'Second-Year Engineering Student',
  expectedGraduation: '2029',
  cgpa: '8.15',
  location: 'Chennai, Tamil Nadu, India',
  email: 'varunns2007@gmail.com',
  github: 'https://github.com/varunns2007',
  linkedin: 'https://www.linkedin.com/in/varun-n-s-1b3070373/',
  heroLabel: 'AI ENGINEERING / AUTONOMOUS SYSTEMS / INNOVATION',
  heroHeadlineLine1: 'Engineering Intelligence.',
  heroHeadlineLine2: 'Building What Comes Next.',
  heroSubheadline:
    "I'm an AI & ML engineering student building intelligent systems across artificial intelligence, autonomous infrastructure, computer vision and real-world automation.",
  professionalTitle: 'AI & ML Engineering Student | Agentic AI | Cloud & DevOps Enthusiast',
  supportingIntro:
    "I'm Varun N S, an Artificial Intelligence and Machine Learning engineering student passionate about building intelligent, autonomous and scalable systems. My work explores the intersection of AI, cloud infrastructure, software engineering and real-world innovation.",
  aboutIntro: [
    "I'm Varun N S, a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Sri Eshwar College of Engineering. I enjoy exploring how intelligent software, autonomous decision-making and connected technologies can solve practical engineering challenges.",
    'My projects span autonomous cloud operations, satellite-based forest intelligence, AI-driven waste logistics and embedded healthcare technology. I am particularly interested in Agentic AI, Generative AI and building reliable, scalable intelligent systems.',
  ],
  philosophy: 'Understand deeply. Engineer intelligently. Build purposefully. Verify continuously.',
  philosophySteps: [
    {
      step: 'Understand',
      caption: 'Deconstruct failure modes, telemetry constraints, and physical domain signals.',
      icon: 'search',
    },
    {
      step: 'Design',
      caption: 'Architect deterministic guardrails alongside adaptive AI pipelines.',
      icon: 'compass',
    },
    {
      step: 'Build',
      caption: 'Implement end-to-end across models, APIs, embedded firmware, and UI.',
      icon: 'cpu',
    },
    {
      step: 'Verify',
      caption: 'Validate recovery, model metrics, and edge cases before trusting automation.',
      icon: 'shield',
    },
  ],
  careerInterests: [
    {
      title: 'Artificial Intelligence & Machine Learning',
      description: 'Applied computer vision, anomaly detection, and interpretable risk modeling.',
    },
    {
      title: 'Generative AI & Large Language Models',
      description: 'Evidence-grounded LLM diagnostics paired with deterministic validation.',
    },
    {
      title: 'Agentic AI & Autonomous Systems',
      description: 'Closed-loop perception, memory-adaptive routing, and policy-gated action.',
    },
    {
      title: 'Cloud Computing & DevOps',
      description: 'Containerized microservices, telemetry pipelines, and self-healing operations.',
    },
  ],
  heroMetrics: [
    {
      value: 4,
      prefix: '0',
      label: 'Completed Featured Projects',
      detail: 'Cloud Ops · Smart Logistics · Geospatial AI · Healthcare IoT',
    },
    {
      value: 1050,
      suffix: '+',
      label: 'Coding Problems Solved',
      detail: '250+ LeetCode · 800+ SkillRack',
    },
    {
      value: 6,
      prefix: '0',
      label: 'Certifications',
      detail: 'NPTEL · Udemy · Simplilearn',
    },
    {
      value: 8.15,
      decimals: 2,
      label: 'Current CGPA',
      detail: 'B.E. CSE (AI & ML) · 2025–2029',
    },
  ],
  resumePdfPath: null,
  footerSignature: 'Designed with purpose. Engineered with intelligence.',
}
