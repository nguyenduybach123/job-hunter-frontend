import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { motion } from 'motion/react'

const StatCard = ({ icon: Icon, label, value, description, progress }: any) => (
  <motion.div
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ type: 'spring', stiffness: 100, damping: 20 }}
  >
    <Card className='border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 transition-colors hover:border-blue-500/30'>
      <CardContent className='pt-6'>
        <div className='mb-4 flex items-start justify-between'>
          <div>
            <p className='mb-1 text-sm text-slate-400'>{label}</p>
            <p className='text-3xl font-bold text-slate-50'>{value}</p>
            {description && <p className='mt-1 text-xs text-slate-500'>{description}</p>}
          </div>
          <div className='rounded-lg bg-blue-500/10 p-3'>
            <Icon className='h-6 w-6 text-blue-400' />
          </div>
        </div>
        {progress !== undefined && (
          <div className='space-y-2'>
            <Progress value={progress} className='h-2 bg-slate-700' />
            <p className='text-xs text-slate-400'>{progress}% Success Rate</p>
          </div>
        )}
      </CardContent>
    </Card>
  </motion.div>
)

export default StatCard
