import { EmailList } from './components/mail-list/MailList'
import { mockEmails } from './lib/data'

const Mail = () => {
  return (
    <main className='flex h-screen flex-col bg-white dark:bg-slate-900'>
      <EmailList emails={mockEmails} />
    </main>
  )
}

export default Mail
