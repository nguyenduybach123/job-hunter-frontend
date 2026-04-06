import { motion } from 'motion/react'
import { Eye, CheckCircle, Target, Hash, Eye as EyeIcon, Calendar, ExternalLink, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const activityData = [
  { day: 'Mon', jobs: 12 },
  { day: 'Tue', jobs: 19 },
  { day: 'Wed', jobs: 15 },
  { day: 'Thu', jobs: 22 },
  { day: 'Fri', jobs: 28 },
  { day: 'Sat', jobs: 14 },
  { day: 'Sun', jobs: 18 }
]

const recentMatches = [
  {
    id: 1,
    title: 'Senior React Developer',
    source: 'LinkedIn',
    time: '2 hours ago',
    company: 'Tech Corp'
  },
  {
    id: 2,
    title: 'Full Stack Engineer',
    source: 'Facebook',
    time: '4 hours ago',
    company: 'StartUp Inc'
  },
  {
    id: 3,
    title: 'Frontend Developer',
    source: 'LinkedIn',
    time: '6 hours ago',
    company: 'Design Studio'
  },
  {
    id: 4,
    title: 'JavaScript Developer',
    source: 'Facebook',
    time: '8 hours ago',
    company: 'Web Solutions'
  },
  {
    id: 5,
    title: 'UI/UX Developer',
    source: 'LinkedIn',
    time: '10 hours ago',
    company: 'Creative Agency'
  }
]

const keywords = ['React', 'JavaScript', 'Frontend', 'Web Development', 'Node.js', 'TypeScript']

const StatCard = ({ icon: Icon, label, value, description, progress }: any) => (
  <motion.div
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ type: 'spring', stiffness: 100, damping: 20 }}
  >
    <Card className='rounded-none border-slate-200 bg-gradient-to-br from-white to-slate-100 transition-colors hover:border-blue-400/30'>
      <CardContent className='pt-6'>
        <div className='mb-4 flex items-start justify-between'>
          <div>
            <p className='mb-1 text-sm text-slate-600'>{label}</p>
            <p className='text-3xl font-bold text-slate-900'>{value}</p>
            {description && <p className='mt-1 text-xs text-slate-500'>{description}</p>}
          </div>
          <div className='lg bg-gray-300 p-3'>
            <Icon className='h-6 w-6 text-gray-700' />
          </div>
        </div>
        {progress !== undefined && (
          <div className='space-y-2'>
            <p className='text-xs text-slate-600'>{progress}% Success Rate</p>
          </div>
        )}
      </CardContent>
    </Card>
  </motion.div>
)

const MatchRow = ({ match }: any) => (
  <motion.tr
    initial={{ x: -10, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ type: 'spring', stiffness: 100, damping: 20 }}
  >
    <TableCell className='font-medium text-slate-900'>{match.title}</TableCell>
    <TableCell>
      <Badge variant={match.source === 'LinkedIn' ? 'default' : 'secondary'}>{match.source}</Badge>
    </TableCell>
    <TableCell className='text-slate-600'>{match.time}</TableCell>
    <TableCell>
      <Button size='sm' variant='ghost'>
        <ExternalLink className='mr-1 h-4 w-4' />
        View
      </Button>
    </TableCell>
  </motion.tr>
)

export default function Dashboard() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  return (
    <div className='min-h-screen bg-white text-slate-900'>
      <main className='mx-auto max-w-7xl space-y-8 px-6 py-8'>
        {/* Stat Cards */}
        <motion.div
          className='grid grid-cols-1 gap-4 rounded-none md:grid-cols-2 lg:grid-cols-4'
          variants={containerVariants}
          initial='hidden'
          animate='visible'
        >
          <StatCard icon={Eye} label='Total Scanned' value='2,847' description='Across all sources' />
          <StatCard icon={CheckCircle} label='Matches Found' value='384' description='This week' />
          <StatCard icon={Target} label='Success Rate' value='78%' progress={78} />
          <StatCard icon={Hash} label='Active Keywords' value={keywords.length} description='Being tracked' />
        </motion.div>

        {/* Keyword Management */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.5 }}
        >
          <Card className='rounded-none border-slate-200 bg-gradient-to-br from-white to-slate-100 transition-colors hover:border-blue-400/30'>
            <CardHeader className='border-b border-slate-200'>
              <CardTitle className='text-slate-900'>Tracking Keywords</CardTitle>
              <CardDescription className='text-slate-600'>Keywords being monitored for job posts</CardDescription>
            </CardHeader>
            <CardContent className='pt-6'>
              <div className='flex flex-wrap gap-2'>
                {keywords.map((keyword) => (
                  <motion.div
                    key={keyword}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                  >
                    <Badge className='rounded-none border'>{keyword}</Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Matches - 60% width */}
        <motion.div
          className='lg:col-span-2'
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.3 }}
        >
          <Card className='rounded-none border-slate-200 bg-gradient-to-br from-white to-slate-100 transition-colors hover:border-blue-400/30'>
            <CardHeader className='border-b border-slate-200'>
              <CardTitle className='text-slate-900'>Recent Matches</CardTitle>
              <CardDescription className='text-slate-600'>Latest job postings found</CardDescription>
            </CardHeader>
            <CardContent className='p-0'>
              <Table>
                <TableHeader>
                  <TableRow className='border-b border-slate-200 hover:bg-transparent'>
                    <TableHead className='text-slate-600'>Job Title</TableHead>
                    <TableHead className='text-slate-600'>Source</TableHead>
                    <TableHead className='text-slate-600'>Found</TableHead>
                    <TableHead className='text-slate-600'>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentMatches.map((match, index) => (
                    <MatchRow key={match.id} match={match} />
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  )
}
