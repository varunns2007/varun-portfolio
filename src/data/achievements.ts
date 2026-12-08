export interface AchievementItem {
  id: string
  title: string
  highlight: string
  metricValue?: number
  metricSuffix?: string
  subtitle: string
  description: string
  badge: string
  accent: string
  icon: 'trophy' | 'code' | 'terminal' | 'award'
  /**
   * Optional profile URL to be configured by the owner later. Kept null to avoid inventing links.
   */
  profileUrl: string | null
}

export const COMBINED_PROBLEM_SOLVING = {
  total: 1050,
  suffix: '+',
  label: 'Combined Algorithmic Problems Solved',
  breakdown: '250+ LeetCode + 800+ SkillRack (reported figures)',
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'pec-hacks',
    title: 'PEC HACKS 4.0',
    highlight: 'Finalist',
    subtitle: 'National Hackathon Recognition',
    description:
      'Selected as a Finalist at PEC HACKS 4.0 through competitive technical prototyping and system architecture presentation.',
    badge: 'Hackathon Finalist',
    accent: '#F59E0B',
    icon: 'trophy',
    profileUrl: null,
  },
  {
    id: 'leetcode',
    title: 'LeetCode',
    highlight: '250+ Problems',
    metricValue: 250,
    metricSuffix: '+',
    subtitle: 'Data Structures & Algorithms',
    description:
      'Consistent algorithmic problem solving across arrays, trees, graphs, dynamic programming, and sliding-window patterns.',
    badge: 'Reported Practice Milestone',
    accent: '#F59E0B',
    icon: 'code',
    profileUrl: null,
  },
  {
    id: 'skillrack',
    title: 'SkillRack',
    highlight: '800+ Problems',
    metricValue: 800,
    metricSuffix: '+',
    subtitle: 'Structured Programming Practice',
    description:
      'Broad problem-solving foundation covering C, C++, Java, and Python implementation challenges and logical reasoning.',
    badge: 'Reported Practice Milestone',
    accent: '#22D3EE',
    icon: 'terminal',
    profileUrl: null,
  },
  {
    id: 'nptel-dt',
    title: 'NPTEL Design Thinking',
    highlight: 'Top 5%',
    metricValue: 81,
    metricSuffix: '%',
    subtitle: 'National Certification Distinction',
    description:
      'Awarded Top 5% national distinction with an 81% score in NPTEL Design Thinking — A Primer.',
    badge: 'Score: 81% · Top 5%',
    accent: '#8B5CF6',
    icon: 'award',
    profileUrl: null,
  },
]
