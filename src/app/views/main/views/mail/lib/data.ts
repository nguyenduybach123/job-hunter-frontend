import { Email } from './types'

export const mockEmails: Email[] = [
  {
    id: '1',
    recipient: {
      name: 'Sarah Anderson',
      email: 'sarah.anderson@company.com',
      avatar: 'SA'
    },
    subject: 'Q2 Marketing Campaign Review',
    preview: 'Hi Sarah, I wanted to follow up on the campaign metrics we discussed...',
    body: `Hi Sarah,

I wanted to follow up on the Q2 marketing campaign metrics we discussed in our last meeting. 

Key highlights:
- Email open rate: 28.5% (up from 24% in Q1)
- Click-through rate: 6.2%
- Conversion rate: 3.8%

The dashboard shows excellent engagement from the tech segment. I've attached the detailed analytics report for your review.

Looking forward to discussing the Q3 strategy next week.

Best regards,
Alex`,
    status: 'replied',
    sentAt: new Date('2024-01-20T09:30:00'),
    openedAt: new Date('2024-01-20T10:15:00'),
    repliedAt: new Date('2024-01-20T14:45:00')
  },
  {
    id: '2',
    recipient: {
      name: 'Michael Chen',
      email: 'michael.chen@tech.io',
      avatar: 'MC'
    },
    subject: 'Product Launch Schedule Update',
    preview: 'Michael, I wanted to share the revised timeline for our upcoming product launch...',
    body: `Hi Michael,

Following our discussion today, here's the revised timeline for the product launch:

Timeline:
- Phase 1: Beta launch - Feb 15
- Phase 2: Full rollout - March 1
- Marketing campaign - March 15

All teams should coordinate with the product manager for their specific deadlines. The engineering team has confirmed they can meet the Feb 15 beta deadline.

Please confirm your availability for the sync meeting on January 25.

Thanks,
Alex`,
    status: 'opened',
    sentAt: new Date('2024-01-19T14:20:00'),
    openedAt: new Date('2024-01-19T16:30:00')
  },
  {
    id: '3',
    recipient: {
      name: 'Emma Wilson',
      email: 'emma.wilson@design.co',
      avatar: 'EW'
    },
    subject: 'Design System Documentation',
    preview: 'Emma, the design system documentation is now live on Figma...',
    body: `Hi Emma,

Great news! The design system documentation is now live and ready for team review. You can access it here: [link]

The documentation includes:
- Component guidelines
- Color palette specs
- Typography standards
- Accessibility considerations

Please review and share any feedback by end of week. We'll incorporate suggestions into v2.

Best,
Alex`,
    status: 'opened',
    sentAt: new Date('2024-01-18T11:00:00'),
    openedAt: new Date('2024-01-18T13:45:00')
  },
  {
    id: '4',
    recipient: {
      name: 'James Rodriguez',
      email: 'james.rodriguez@analytics.com',
      avatar: 'JR'
    },
    subject: 'Monthly Analytics Report',
    preview: 'James, the January analytics report is ready for your review...',
    body: `Hi James,

The January analytics report is now complete and attached below.

Summary:
- Total users: 15,420 (↑8.3% MoM)
- Avg session duration: 5m 32s
- Bounce rate: 32.1% (↓2.1%)
- Top traffic source: Organic Search (45%)

The full detailed report with segment analysis is attached. Let me know if you need any clarifications.

Talk soon,
Alex`,
    status: 'sent',
    sentAt: new Date('2024-01-17T08:45:00'),
    attachments: [{ name: 'Analytics_Report_Jan_2024.pdf', size: '2.4 MB' }]
  },
  {
    id: '5',
    recipient: {
      name: 'Lisa Thompson',
      email: 'lisa.thompson@sales.io',
      avatar: 'LT'
    },
    subject: 'Client Proposal - TechCorp Inc',
    preview: 'Lisa, here the proposal for the TechCorp engagement we discussed...',
    body: `Hi Lisa,

I've prepared the proposal for TechCorp Inc based on the scope we discussed. The proposal includes:

Scope:
- Full digital transformation consultation
- 6-month implementation plan
- Training and support

Investment: $85,000 + expenses
Timeline: Q1 - Q2 2024

The proposal doc is attached. Please review and let me know if we need to adjust anything before sending to the client.

Thanks,
Alex`,
    status: 'opened',
    sentAt: new Date('2024-01-16T15:30:00'),
    openedAt: new Date('2024-01-16T17:20:00'),
    attachments: [{ name: 'TechCorp_Proposal_Final.pdf', size: '1.8 MB' }]
  },
  {
    id: '6',
    recipient: {
      name: 'David Park',
      email: 'david.park@engineering.dev',
      avatar: 'DP'
    },
    subject: 'API Integration Documentation',
    preview: 'David, the API integration guide has been published...',
    body: `Hi David,

The API integration documentation has been published and is available on our developer portal.

Documentation includes:
- Authentication flow
- Endpoint specifications
- Rate limiting details
- Error handling guide
- Code examples (JavaScript, Python, Go)

The sandbox environment is ready for testing. You can request API keys in the dashboard.

Any questions, feel free to reach out.

Best,
Alex`,
    status: 'replied',
    sentAt: new Date('2024-01-15T10:00:00'),
    openedAt: new Date('2024-01-15T11:15:00'),
    repliedAt: new Date('2024-01-15T15:30:00')
  },
  {
    id: '7',
    recipient: {
      name: 'Rachel Green',
      email: 'rachel.green@hr.company',
      avatar: 'RG'
    },
    subject: 'Team Offsite Planning',
    preview: 'Rachel, I wanted to discuss the agenda for our Q1 team offsite...',
    body: `Hi Rachel,

Let's finalize the Q1 team offsite planning. Here's what I'm thinking:

Dates: March 15-17, 2024
Location: Mountain View, CA

Proposed Agenda:
- Day 1: Strategy & vision discussion
- Day 2: Team building & workshops
- Day 3: Planning for Q2 initiatives

I'd like to keep it around 30 people. Can you help coordinate travel and accommodations?

Let me know your availability for a planning call.

Thanks,
Alex`,
    status: 'sent',
    sentAt: new Date('2024-01-14T13:15:00')
  },
  {
    id: '8',
    recipient: {
      name: 'Marcus Johnson',
      email: 'marcus.johnson@finance.org',
      avatar: 'MJ'
    },
    subject: 'Budget Allocation for Q1',
    preview: 'Marcus, here are the proposed budget allocations for Q1...',
    body: `Hi Marcus,

I've attached the proposed budget allocations for Q1 based on our strategic priorities.

Budget Summary:
- Marketing: $125K
- Engineering: $180K
- Operations: $65K
- Contingency: $30K

Total: $400K

This aligns with our growth targets while maintaining fiscal responsibility. Please review and get back to me by January 22.

Thanks,
Alex`,
    status: 'failed',
    sentAt: new Date('2024-01-13T09:00:00'),
    attachments: [{ name: 'Q1_Budget_Proposal.xlsx', size: '567 KB' }]
  }
]
