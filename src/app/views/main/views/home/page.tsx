import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Bot,
  Mail,
  Upload,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Briefcase,
  Send,
  FileText,
  Zap,
  TrendingUp,
  Shield,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Upload,
    title: 'Upload CV',
    description: 'Tải lên CV PDF của bạn. AI sẽ tự động phân tích kỹ năng, kinh nghiệm và mong muốn nghề nghiệp.',
    color: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    iconColor: 'text-blue-400',
  },
  {
    number: '02',
    icon: Bot,
    title: 'Agent Tìm Job',
    description: 'AI Agent dùng vector search để tìm các job phù hợp nhất với profile của bạn, kèm % match score.',
    color: 'from-violet-500 to-purple-500',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
    iconColor: 'text-violet-400',
  },
  {
    number: '03',
    icon: FileText,
    title: 'Sinh Email Nháp',
    description: 'Agent tự động soạn email ứng tuyển cá nhân hóa cho từng công ty, highlight đúng kỹ năng phù hợp.',
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    iconColor: 'text-amber-400',
  },
  {
    number: '04',
    icon: CheckCircle2,
    title: 'Review & Send',
    description: 'Bạn đọc, chỉnh sửa nội dung và nhấn "Approve & Send". Email được gửi ngay qua Gmail SMTP.',
    color: 'from-emerald-500 to-green-500',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    iconColor: 'text-emerald-400',
  },
]

const stats = [
  { value: '15+', label: 'Jobs trong Database', icon: Briefcase },
  { value: 'AI', label: 'Vector Semantic Search', icon: Sparkles },
  { value: '100%', label: 'Human-in-the-Loop', icon: Shield },
  { value: 'Real', label: 'Gmail SMTP Delivery', icon: Send },
]

const features = [
  {
    icon: Zap,
    title: 'Phân tích CV tức thì',
    desc: 'Gemini AI đọc và trích xuất skills, experience trong vài giây',
  },
  {
    icon: TrendingUp,
    title: 'Match Score chính xác',
    desc: 'pgvector cosine similarity cho kết quả match cực kỳ chính xác',
  },
  {
    icon: Shield,
    title: 'Bạn luôn kiểm soát',
    desc: 'Mọi email đều cần bạn approve trước khi gửi — Human-in-the-Loop',
  },
]

const Home = () => {
  const navigate = useNavigate()

  return (
    <div className="max-w-5xl mx-auto space-y-16 pb-16">
      {/* ── Hero ── */}
      <section className="relative text-center pt-8">
        {/* Glow blob */}
        <div className="absolute inset-0 -top-8 flex items-start justify-center pointer-events-none">
          <div className="w-[600px] h-[200px] rounded-full bg-gradient-to-r from-blue-500/15 via-violet-500/15 to-purple-500/15 blur-3xl" />
        </div>

        <div className="relative">
          <Badge
            variant="secondary"
            className="mb-5 inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20"
          >
            <Sparkles className="h-3 w-3" />
            Powered by Gemini AI + pgvector
          </Badge>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-4 leading-tight">
            Job Hunter AI
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              Trợ lý tìm việc &amp; viết email
            </span>
          </h1>

          <p className="text-base text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Upload CV một lần. AI Agent tự động tìm job phù hợp, soạn email ứng tuyển chuyên nghiệp.
            Bạn chỉ cần đọc, chỉnh sửa và nhấn gửi — chưa đến 2 phút.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white font-semibold px-6 shadow-lg shadow-blue-500/20 transition-all duration-200 hover:shadow-blue-500/30 hover:scale-[1.02]"
              onClick={() => navigate('/agent')}
            >
              <Bot className="h-4 w-4 mr-2" />
              Bắt đầu với Agent
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border hover:bg-muted/60 font-semibold px-6 transition-all duration-200 hover:scale-[1.02]"
              onClick={() => navigate('/drafts')}
            >
              <Mail className="h-4 w-4 mr-2" />
              Quản lý Email Drafts
            </Button>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-2 p-5 rounded-2xl border border-border bg-card/50 backdrop-blur text-center hover:border-blue-500/30 hover:bg-blue-500/5 transition-all duration-300"
              >
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-blue-400" />
                </div>
                <p className="text-2xl font-extrabold tracking-tight text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground leading-snug">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* ── Flow Steps ── */}
      <section>
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">Cách hoạt động</h2>
          <p className="text-sm text-muted-foreground">4 bước đơn giản — từ CV tới email được gửi</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className={`relative flex gap-4 p-5 rounded-2xl border ${step.border} ${step.bg} hover:scale-[1.01] transition-all duration-300`}
              >
                {/* Step number */}
                <div className="shrink-0">
                  <div
                    className={`h-11 w-11 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold tracking-widest text-muted-foreground">{step.number}</span>
                    <h3 className="text-sm font-bold text-foreground">{step.title}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                </div>

                {/* Arrow connector for non-last items (visible on md+) */}
                {idx < steps.length - 1 && idx % 2 === 1 && (
                  <div className="hidden md:block absolute -bottom-5 left-1/2 -translate-x-1/2 z-10">
                    <div className="h-5 w-0.5 bg-gradient-to-b from-border to-transparent mx-auto" />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* ── Features ── */}
      <section>
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">Tại sao chọn Job Hunter?</h2>
          <p className="text-sm text-muted-foreground">Công nghệ AI tiên tiến, trải nghiệm thân thiện</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <div
                key={f.title}
                className="p-5 rounded-2xl border border-border bg-card/30 hover:border-violet-500/30 hover:bg-violet-500/5 transition-all duration-300"
              >
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 flex items-center justify-center mb-3">
                  <Icon className="h-5 w-5 text-violet-400" />
                </div>
                <h3 className="text-sm font-bold text-foreground mb-1.5">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="relative overflow-hidden rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 via-violet-500/10 to-purple-500/10 p-8 text-center">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-violet-500/5 pointer-events-none" />
        <div className="relative">
          <Sparkles className="h-8 w-8 text-blue-400 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-foreground mb-2">Sẵn sàng tìm việc mơ ước?</h2>
          <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
            Upload CV ngay bây giờ và để AI lo phần còn lại. Chỉ cần vài phút để có email ứng tuyển chuyên nghiệp.
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white font-semibold px-8 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.03] transition-all duration-200"
            onClick={() => navigate('/agent')}
          >
            <Bot className="h-4 w-4 mr-2" />
            Bắt đầu ngay
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  )
}

export default Home
