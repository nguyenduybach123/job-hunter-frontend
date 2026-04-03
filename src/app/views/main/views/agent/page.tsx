import { useState, useRef, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Send,
  Upload,
  FileText,
  Bot,
  User,
  Loader2,
  Briefcase,
  Mail,
  CheckCircle2,
  Sparkles,
  Search,
} from 'lucide-react'
import axios from 'axios'
import baseConfig from '@/configs/base'
import { toast } from 'sonner'

/**
 * DEMO_USER_ID phải khớp với user.id được seed trong DB (prisma/seed.ts).
 * Seed script tạo: prisma.user.upsert({ where: { id: 'demo-user-id' }, ... })
 *
 * Để dùng userId động (production): sau upload CV thành công, gọi:
 *   setUserId(res.data.data.userId) — nếu CV API trả về userId trong response.
 */
const DEMO_USER_ID = 'demo-user-id' // Matches seed: prisma/seed.ts → id = 'demo-user-id'

interface Message {
  role: 'user' | 'assistant' | 'system'
  content: string
  toolCalls?: ToolCallEvent[]
}

interface ToolCallEvent {
  type: string
  tool: string
  content: string
  data?: any
}

interface CvData {
  id: string
  fileName: string
  skills: string[]
  experience: string
  education: string
  desiredRole: string
}

const AgentPage = () => {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [cvData, setCvData] = useState<CvData | null>(null)
  // For demo: userId is fixed to match seed data. For production: update from auth/login.
  // To use dynamic userId: replace useState below with: const [userId, setUserId] = useState(DEMO_USER_ID)
  // then call setUserId(res.data.data.userId) after successful CV upload.
  const [userId] = useState(DEMO_USER_ID)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  // CV Upload via drag and drop
  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (!file) return

    if (file.type !== 'application/pdf') {
      toast.error('Chỉ chấp nhận file PDF!')
      return
    }

    setIsUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('userId', userId)

      const res = await axios.post(`${baseConfig.backendCoreDomain}/api/cv/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      setCvData(res.data.data)
      toast.success(`CV "${file.name}" đã được phân tích thành công!`)
      
      // Add system message about CV
      setMessages((prev) => [
        ...prev,
        {
          role: 'system',
          content: `✅ CV "${file.name}" đã được upload và phân tích.\n\n**Skills:** ${res.data.data.skills.join(', ')}\n**Desired Role:** ${res.data.data.desiredRole || 'Chưa xác định'}\n\nBạn có thể yêu cầu tôi tìm việc phù hợp ngay bây giờ!`,
        },
      ])
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Upload CV thất bại!')
    } finally {
      setIsUploading(false)
    }
  }, [userId])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    disabled: isUploading,
  })

  // Send message to agent
  const sendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = { role: 'user', content: input.trim() }
    const newMessages = [...messages, userMessage]
    setMessages(newMessages)
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch(`${baseConfig.backendCoreDomain}/api/agent/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.filter(m => m.role !== 'system').map((m) => ({
            role: m.role,
            content: m.content,
          })),
          userId,
        }),
      })

      if (!response.ok) throw new Error('Agent request failed')

      const reader = response.body?.getReader()
      if (!reader) throw new Error('No response stream')

      const decoder = new TextDecoder()
      let assistantContent = ''
      const toolCalls: ToolCallEvent[] = []

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        const lines = chunk.split('\n')

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          try {
            const data = JSON.parse(line.slice(6))

            if (data.type === 'status') {
              // Show status indicator
            } else if (data.type === 'tool_call' || data.type === 'tool_result') {
              toolCalls.push(data)
              setMessages((prev) => {
                const updated = [...prev]
                const lastIdx = updated.length - 1
                if (lastIdx >= 0 && updated[lastIdx].role === 'assistant') {
                  updated[lastIdx] = { ...updated[lastIdx], toolCalls: [...toolCalls] }
                } else {
                  updated.push({ role: 'assistant', content: '', toolCalls: [...toolCalls] })
                }
                return updated
              })
            } else if (data.type === 'text') {
              assistantContent = data.content
              setMessages((prev) => {
                const updated = [...prev]
                const lastIdx = updated.length - 1
                if (lastIdx >= 0 && updated[lastIdx].role === 'assistant') {
                  updated[lastIdx] = { ...updated[lastIdx], content: assistantContent }
                } else {
                  updated.push({ role: 'assistant', content: assistantContent, toolCalls })
                }
                return updated
              })
            } else if (data.type === 'error') {
              toast.error(data.content)
            }
          } catch {
            // Skip invalid JSON
          }
        }
      }
      
      scrollToBottom()
    } catch (err: any) {
      toast.error('Không thể kết nối với Agent!')
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Xin lỗi, đã có lỗi xảy ra. Vui lòng thử lại!' },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] max-w-4xl mx-auto">
      {/* CV Upload Zone */}
      {!cvData && (
        <div
          {...getRootProps()}
          className={`mb-6 border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 ${
            isDragActive
              ? 'border-blue-500 bg-blue-500/10 scale-[1.02]'
              : 'border-border hover:border-blue-400 hover:bg-muted/30'
          }`}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center gap-3">
            {isUploading ? (
              <>
                <Loader2 className="h-10 w-10 text-blue-500 animate-spin" />
                <p className="text-sm text-muted-foreground">Đang phân tích CV...</p>
              </>
            ) : (
              <>
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                  <Upload className="h-7 w-7 text-blue-500" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Upload CV của bạn (PDF)</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Kéo thả file hoặc click để chọn • AI sẽ phân tích skills & kinh nghiệm
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* CV Summary Badge */}
      {cvData && (
        <div className="mb-4 p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/20">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0">
              <FileText className="h-5 w-5 text-emerald-500" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-sm text-foreground truncate">{cvData.fileName}</p>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {cvData.skills.slice(0, 5).map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-[10px] px-1.5 py-0 bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                    {skill}
                  </Badge>
                ))}
                {cvData.skills.length > 5 && (
                  <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                    +{cvData.skills.length - 5}
                  </Badge>
                )}
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCvData(null)}
              className="text-xs text-muted-foreground shrink-0"
            >
              Re-upload
            </Button>
          </div>
        </div>
      )}

      {/* Messages */}
      <ScrollArea className="flex-1 pr-2">
        <div className="space-y-4 pb-4">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-4">
                <Sparkles className="h-8 w-8 text-blue-500" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">Job Hunter AI Agent</h2>
              <p className="text-sm text-muted-foreground max-w-md">
                Upload CV rồi nói với tôi bạn muốn tìm việc gì. Tôi sẽ phân tích CV, tìm job phù hợp và soạn email ứng tuyển cho bạn!
              </p>
              <div className="flex gap-2 mt-6">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setInput('Tìm việc phù hợp với CV của tôi')}
                  className="text-xs"
                >
                  <Search className="h-3 w-3 mr-1" /> Tìm việc phù hợp
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setInput('Tìm việc remote cho tôi')}
                  className="text-xs"
                >
                  <Briefcase className="h-3 w-3 mr-1" /> Việc Remote
                </Button>
              </div>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
              {msg.role !== 'user' && (
                <div className={`h-8 w-8 rounded-lg shrink-0 flex items-center justify-center ${
                  msg.role === 'system' ? 'bg-emerald-500/20' : 'bg-gradient-to-br from-blue-500/20 to-purple-500/20'
                }`}>
                  {msg.role === 'system' ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Bot className="h-4 w-4 text-blue-500" />
                  )}
                </div>
              )}
              <div className={`max-w-[75%] ${msg.role === 'user' ? 'order-first' : ''}`}>
                {/* Tool Calls */}
                {msg.toolCalls && msg.toolCalls.length > 0 && (
                  <div className="space-y-2 mb-3">
                    {msg.toolCalls.map((tc, tcIdx) => (
                      <Card key={tcIdx} className={`border ${
                        tc.type === 'tool_call' ? 'border-amber-500/30 bg-amber-500/5' :
                        tc.tool === 'search_jobs' ? 'border-blue-500/30 bg-blue-500/5' :
                        'border-purple-500/30 bg-purple-500/5'
                      }`}>
                        <CardContent className="p-3">
                          <div className="flex items-center gap-2 mb-1">
                            {tc.tool === 'search_jobs' ? (
                              <Search className="h-3.5 w-3.5 text-blue-500" />
                            ) : (
                              <Mail className="h-3.5 w-3.5 text-purple-500" />
                            )}
                            <span className="text-xs font-medium">{tc.content}</span>
                          </div>
                          {tc.data && tc.type === 'tool_result' && tc.tool === 'search_jobs' && (
                            <div className="mt-2 space-y-1.5">
                              {(tc.data as any[]).slice(0, 5).map((job: any, jIdx: number) => (
                                <div key={jIdx} className="flex items-center justify-between text-xs p-2 rounded-lg bg-background/50">
                                  <div>
                                    <span className="font-medium">{job.title}</span>
                                    <span className="text-muted-foreground ml-1">@ {job.company}</span>
                                  </div>
                                  <Badge className="text-[10px] bg-blue-500/20 text-blue-400 border-blue-500/30">
                                    {job.matchPercentage}%
                                  </Badge>
                                </div>
                              ))}
                            </div>
                          )}
                          {tc.data && tc.type === 'tool_result' && tc.tool === 'draft_email' && (
                            <div className="mt-2 text-xs p-2 rounded-lg bg-background/50">
                              <p className="font-medium">{tc.data.jobTitle} @ {tc.data.company}</p>
                              <p className="text-muted-foreground mt-0.5">Subject: {tc.data.subject}</p>
                              {tc.data.matchScore > 0 && (
                                <Badge className="mt-1 text-[10px] bg-purple-500/20 text-purple-400 border-purple-500/30">
                                  Match: {tc.data.matchScore}%
                                </Badge>
                              )}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Message Content */}
                {msg.content && (
                  <div className={`rounded-2xl px-4 py-3 ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white'
                      : msg.role === 'system'
                      ? 'bg-emerald-500/10 border border-emerald-500/20'
                      : 'bg-muted/50'
                  }`}>
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                  </div>
                )}
              </div>
              {msg.role === 'user' && (
                <div className="h-8 w-8 rounded-lg bg-blue-600 shrink-0 flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center shrink-0">
                <Bot className="h-4 w-4 text-blue-500" />
              </div>
              <div className="bg-muted/50 rounded-2xl px-4 py-3">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
                  <span className="text-sm text-muted-foreground">Agent đang xử lý...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="mt-4 border-t border-border pt-4">
        <div className="flex gap-3 items-end">
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={cvData ? 'Nhập yêu cầu tìm việc...' : 'Upload CV trước rồi nhập yêu cầu...'}
              disabled={isLoading}
              rows={1}
              className="w-full resize-none rounded-xl border border-border bg-muted/30 px-4 py-3 pr-12 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 disabled:opacity-50 transition-all"
            />
          </div>
          <Button
            onClick={sendMessage}
            disabled={!input.trim() || isLoading}
            className="h-11 w-11 rounded-xl bg-blue-600 hover:bg-blue-700 shrink-0"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default AgentPage
