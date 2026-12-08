export interface EducationEntry {
  id: string
  level: string
  institution: string
  location?: string
  program: string
  period?: string
  status: string
  metricLabel: string
  metricValue: string
  highlights: string[]
}

export const EDUCATION: EducationEntry[] = [
  {
    id: 'sece-be',
    level: 'Undergraduate Degree',
    institution: 'Sri Eshwar College of Engineering',
    location: 'Coimbatore, Tamil Nadu',
    program: 'B.E. Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
    period: '2025–2029',
    status: 'Currently Pursuing · Second Year',
    metricLabel: 'CGPA',
    metricValue: '8.15',
    highlights: [
      'Specializing in Artificial Intelligence, Machine Learning, and software systems engineering.',
      'Building applied projects across autonomous cloud operations, satellite geospatial analysis, computer vision, and embedded IoT.',
    ],
  },
  {
    id: 'hlc-12',
    level: 'Higher Secondary Education — Class XII',
    institution: 'Model Matriculation Higher Secondary School',
    program: 'Higher Secondary Certificate (HLC · Class XII)',
    status: 'Completed',
    metricLabel: 'Score',
    metricValue: '93%',
    highlights: [
      'Strong academic foundation in mathematics, physics, and computer science.',
    ],
  },
  {
    id: 'sslc-10',
    level: 'Secondary Education — Class X',
    institution: 'Model Matriculation Higher Secondary School',
    program: 'Secondary School Leaving Certificate (SSLC · Class X)',
    status: 'Completed',
    metricLabel: 'Score',
    metricValue: '91%',
    highlights: [
      'Consistent academic performance establishing analytical and problem-solving fundamentals.',
    ],
  },
]
