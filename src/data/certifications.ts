export interface CertificationItem {
  id: string
  title: string
  issuer: 'NPTEL' | 'Udemy' | 'Simplilearn'
  score?: string
  distinction?: string
  category: string
  /**
   * Populate with a relative path in `public/certificates/...` or verified issuer URL once supplied.
   * View Certificate controls render only when one of these fields is present.
   */
  certificateFile: string | null
  verificationUrl: string | null
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-design-thinking',
    title: 'Design Thinking',
    issuer: 'NPTEL',
    score: '81%',
    distinction: 'Top 5%',
    category: 'Product & Systems Thinking',
    certificateFile: null,
    verificationUrl: null,
  },
  {
    id: 'nptel-joy-python',
    title: 'The Joy of Computing using Python',
    issuer: 'NPTEL',
    score: '87%',
    category: 'Programming Foundations',
    certificateFile: null,
    verificationUrl: null,
  },
  {
    id: 'nptel-incubation',
    title: 'Incubation and Entrepreneurship',
    issuer: 'NPTEL',
    score: '93%',
    category: 'Innovation & Venture Building',
    certificateFile: null,
    verificationUrl: null,
  },
  {
    id: 'udemy-dsa',
    title: 'Mastering Data Structures & Algorithms using C and C++',
    issuer: 'Udemy',
    category: 'Algorithms & Memory Systems',
    certificateFile: null,
    verificationUrl: null,
  },
  {
    id: 'simplilearn-c',
    title: 'C Programming Basics',
    issuer: 'Simplilearn',
    category: 'Core Systems Language',
    certificateFile: null,
    verificationUrl: null,
  },
  {
    id: 'simplilearn-cyber',
    title: 'Introduction to Cyber Security',
    issuer: 'Simplilearn',
    category: 'Security Fundamentals',
    certificateFile: null,
    verificationUrl: null,
  },
]
