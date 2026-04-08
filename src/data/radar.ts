export interface RadarGroup {
  id: string
  name: string
  url: string
  status: 'active' | 'paused'
  lastScanned: string
  jobCount: number
}

export const mockRadarGroups: RadarGroup[] = [
  {
    id: '1',
    name: 'LinkedIn React Jobs',
    url: 'https://linkedin.com/jobs/react-vietnam',
    status: 'active',
    lastScanned: '2024-01-15 14:30',
    jobCount: 45
  },
  {
    id: '2',
    name: 'TopDev Frontend',
    url: 'https://topdev.vn/frontend',
    status: 'active',
    lastScanned: '2024-01-15 14:00',
    jobCount: 28
  },
  {
    id: '3',
    name: 'VietnamWorks IT',
    url: 'https://vietnamworks.com/it-software',
    status: 'paused',
    lastScanned: '2024-01-14 10:00',
    jobCount: 67
  },
  {
    id: '4',
    name: 'ITviec Senior',
    url: 'https://itviec.com/it-jobs/senior',
    status: 'active',
    lastScanned: '2024-01-15 13:45',
    jobCount: 33
  }
]

export interface ScanLog {
  id: string
  timestamp: string
  groupName: string
  status: 'success' | 'failed' | 'running'
  message: string
}

export const mockScanLogs: ScanLog[] = [
  {
    id: '1',
    timestamp: '2024-01-15 14:30:22',
    groupName: 'LinkedIn React Jobs',
    status: 'success',
    message: 'Found 12 new jobs'
  },
  {
    id: '2',
    timestamp: '2024-01-15 14:00:15',
    groupName: 'TopDev Frontend',
    status: 'success',
    message: 'Found 5 new jobs'
  },
  {
    id: '3',
    timestamp: '2024-01-15 13:45:08',
    groupName: 'ITviec Senior',
    status: 'failed',
    message: 'Connection timeout'
  },
  {
    id: '4',
    timestamp: '2024-01-15 13:30:00',
    groupName: 'LinkedIn React Jobs',
    status: 'success',
    message: 'Found 8 new jobs'
  },
  {
    id: '5',
    timestamp: '2024-01-15 13:00:12',
    groupName: 'TopDev Frontend',
    status: 'running',
    message: 'Scanning in progress...'
  }
]

export const mockJobDetail = {
  id: '1',
  title: 'Senior Frontend Developer',
  company: 'Tech Corp Vietnam',
  location: 'Ho Chi Minh City, Vietnam',
  type: 'Full-time',
  experience: '3-5 years',
  salary: '35-50M VND',
  techStack: ['React', 'TypeScript', 'Next.js', 'TailwindCSS', 'GraphQL'],
  postedDate: '2024-01-15',
  source: 'LinkedIn',
  sourceUrl: 'https://linkedin.com/jobs/123',
  description: `We are looking for a Senior Frontend Developer to join our growing team. You will be responsible for building and maintaining our web applications using modern technologies.

**Responsibilities:**
- Develop new user-facing features using React and Next.js
- Build reusable components and front-end libraries
- Optimize applications for maximum speed and scalability
- Collaborate with backend developers and designers
- Participate in code reviews and mentor junior developers

**Requirements:**
- 3+ years of experience with React and TypeScript
- Strong understanding of modern CSS and responsive design
- Experience with state management (Redux, Zustand, or similar)
- Familiarity with RESTful APIs and GraphQL
- Good communication skills in English`,
  benefits: [
    'Competitive salary and bonuses',
    'Health insurance for you and family',
    '13th month salary',
    '20 days annual leave',
    'Remote work flexibility',
    'Learning and development budget'
  ],
  matchAnalysis: {
    score: 92,
    matchedSkills: ['React', 'TypeScript', 'Next.js', 'TailwindCSS'],
    missingSkills: ['GraphQL'],
    suggestions: [
      'Your React experience is a strong match for this role',
      'Consider learning GraphQL basics to improve your match',
      'Your TypeScript skills align well with their requirements'
    ]
  }
}
