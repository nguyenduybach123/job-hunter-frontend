import { FC } from 'react'
import { motion } from 'motion/react'
import { ChatMessage } from '@/hooks'
import { ContentMessageItem, ContentToolList } from './components'
type Props = {
  messages: ChatMessage[]
}

const mockToolResults = [
  {
    name: 'search_jobs',
    data: [
      {
        id: '7e1d314d-0115-4638-b378-7efdd3fa243e',
        title: 'Senior Frontend Developer',
        company: 'TechViet Solutions',
        location: 'Ho Chi Minh City, Vietnam',
        salary: '$2,000 - $3,500/month',
        requirements: 'React, TypeScript, Next.js, 3+ years experience, CSS/TailwindCSS, REST API integration, Git',
        description:
          'We are looking for a Senior Frontend Developer to join our growing team. You will build modern web applications using React and TypeScript.',
        contactEmail: 'hr@techviet.com',
        similarity: 0.7127873130314257,
        matchPercentage: 71
      },
      {
        id: 'bf6ff85e-5e28-470b-987f-056ce4c9e56a',
        title: 'Mobile Developer (React Native)',
        company: 'MoMo Wallet',
        location: 'Ho Chi Minh City, Vietnam',
        salary: '$2,200 - $3,800/month',
        requirements: 'React Native, TypeScript, iOS/Android, mobile CI/CD, REST APIs, state management, unit testing',
        description:
          'MoMo is expanding our mobile team. Work on Vietnam leading e-wallet app used by 30+ million users.',
        contactEmail: 'mobile-team@momo.vn',
        similarity: 0.6707209951974848,
        matchPercentage: 67
      },
      {
        id: '602e7fe5-a0dd-48f9-9cb8-81a340c9eb9f',
        title: 'Backend Engineer (Node.js)',
        company: 'FPT Software',
        location: 'Hanoi, Vietnam',
        salary: '$1,800 - $3,000/month',
        requirements: 'Node.js, NestJS, PostgreSQL, Docker, AWS, REST API design, microservices architecture',
        description:
          'Join FPT Software as a Backend Engineer working on enterprise-scale applications using Node.js and cloud services.',
        contactEmail: 'careers@fpt.com',
        similarity: 0.6581378767654936,
        matchPercentage: 66
      },
      {
        id: 'd97fd52f-99d7-4051-a485-9b98ceb68c5c',
        title: 'Junior Software Developer',
        company: 'KMS Technology',
        location: 'Da Nang, Vietnam',
        salary: '$800 - $1,500/month',
        requirements: 'Java or JavaScript, basic OOP, SQL, Git, willingness to learn, fresh graduate welcome',
        description:
          'KMS Technology is hiring Junior Developers. Great learning environment with mentorship program for fresh graduates.',
        contactEmail: 'fresher@kms-technology.com',
        similarity: 0.624752908886177,
        matchPercentage: 62
      },
      {
        id: '80697b40-36b6-411c-b9fb-f2fa34f4f54f',
        title: 'AI/ML Engineer',
        company: 'VinAI Research',
        location: 'Hanoi, Vietnam',
        salary: '$3,000 - $5,000/month',
        requirements:
          'Python, TensorFlow/PyTorch, NLP, Computer Vision, Machine Learning, Deep Learning, research experience',
        description:
          'VinAI Research seeks AI/ML Engineers to work on cutting-edge machine learning research and applications.',
        contactEmail: 'recruit@vinai.io',
        similarity: 0.6236882132926468,
        matchPercentage: 62
      }
    ]
  }
]

const AgentContentSection: FC<Props> = (props) => {
  const { messages: messageList } = props

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }

  // Memos
  const isUserMessage = (role?: string) => role === 'user'
  return (
    <section className='w-full pb-16'>
      <motion.div
        className='flex flex-col justify-end py-6'
        variants={containerVariants}
        initial='hidden'
        animate='visible'
      >
        {messageList.length === 0 ? (
          <div className='flex h-full items-center justify-center'>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className='text-center'
            >
              <div className='mb-3 text-4xl'>💬</div>
              <h3 className='text-foreground mb-2 text-lg font-semibold'>No messages yet</h3>
              <p className='text-muted-foreground text-sm'>Start a conversation to begin</p>
            </motion.div>
          </div>
        ) : (
          <div className='space-y-4'>
            {messageList.map((message) => {
              console.log('Rendering message:', message)
              return (
                <div className='space-y-4' key={message.id}>
                  <ContentMessageItem userMessage={isUserMessage(message.role)} message={message} />
                  <ContentToolList tools={mockToolResults} />{' '}
                </div>
              )
            })}
          </div>
        )}
      </motion.div>
    </section>
  )
}

export default AgentContentSection
