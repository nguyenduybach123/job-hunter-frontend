import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Mail,
  Send,
  CheckCircle2,
  XCircle,
  Clock,
  Edit3,
  Building2,
  Briefcase,
  MapPin,
  DollarSign,
  Loader2,
  RefreshCw,
  FileText,
  AlertCircle,
  Sparkles,
} from 'lucide-react'
import axios from 'axios'
import baseConfig from '@/configs/base'
import { toast } from 'sonner'

interface EmailDraft {
  id: string
  jobPostId: string
  cvId: string
  toEmail: string
  subject: string
  content: string
  matchScore: number | null
  state: 'DRAFT' | 'APPROVED' | 'SENT' | 'FAILED'
  createdAt: string
  jobPost: {
    id: string
    title: string
    company: string
    location: string | null
    salary: string | null
  }
}

const stateConfig = {
  DRAFT: { label: 'Bản nháp', icon: Clock, color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
  APPROVED: { label: 'Đã duyệt', icon: CheckCircle2, color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  SENT: { label: 'Đã gửi', icon: Send, color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
  FAILED: { label: 'Thất bại', icon: XCircle, color: 'bg-red-500/20 text-red-400 border-red-500/30' },
}

const DraftsPage = () => {
  const [drafts, setDrafts] = useState<EmailDraft[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedDraft, setSelectedDraft] = useState<EmailDraft | null>(null)
  const [editContent, setEditContent] = useState('')
  const [editSubject, setEditSubject] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isApproving, setIsApproving] = useState(false)

  const fetchDrafts = async () => {
    setIsLoading(true)
    try {
      const res = await axios.get(`${baseConfig.backendCoreDomain}/api/email/drafts`)
      setDrafts(res.data.data || [])
    } catch (err) {
      toast.error('Không thể tải danh sách email nháp!')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchDrafts()
  }, [])

  const handleSelect = (draft: EmailDraft) => {
    setSelectedDraft(draft)
    setEditContent(draft.content)
    setEditSubject(draft.subject)
    setIsEditing(false)
  }

  const handleSave = async () => {
    if (!selectedDraft) return
    setIsSaving(true)
    try {
      await axios.put(`${baseConfig.backendCoreDomain}/api/email/drafts/${selectedDraft.id}`, {
        content: editContent,
        subject: editSubject,
      })
      toast.success('Đã lưu thay đổi!')
      setIsEditing(false)
      // Update local state
      setDrafts((prev) =>
        prev.map((d) =>
          d.id === selectedDraft.id ? { ...d, content: editContent, subject: editSubject } : d,
        ),
      )
      setSelectedDraft((prev) => prev ? { ...prev, content: editContent, subject: editSubject } : null)
    } catch (err) {
      toast.error('Lưu thất bại!')
    } finally {
      setIsSaving(false)
    }
  }

  const handleApprove = async () => {
    if (!selectedDraft) return
    setIsApproving(true)
    try {
      const res = await axios.post(`${baseConfig.backendCoreDomain}/api/email/approve/${selectedDraft.id}`)
      if (res.data.success) {
        toast.success('Email đã được gửi thành công! ✉️')
        // Update local state
        setDrafts((prev) =>
          prev.map((d) =>
            d.id === selectedDraft.id ? { ...d, state: 'SENT' } : d,
          ),
        )
        setSelectedDraft((prev) => prev ? { ...prev, state: 'SENT' } : null)
      } else {
        toast.error(res.data.message || 'Gửi email thất bại!')
        setDrafts((prev) =>
          prev.map((d) =>
            d.id === selectedDraft.id ? { ...d, state: 'FAILED' } : d,
          ),
        )
        setSelectedDraft((prev) => prev ? { ...prev, state: 'FAILED' } : null)
      }
    } catch (err) {
      toast.error('Approve thất bại!')
    } finally {
      setIsApproving(false)
    }
  }

  return (
    <div className="flex h-[calc(100vh-120px)] max-w-6xl mx-auto gap-4">
      {/* Draft List */}
      <div className="w-[380px] shrink-0 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-blue-500" />
            <h2 className="text-lg font-bold text-foreground">Email Nháp</h2>
            <Badge variant="secondary" className="text-xs">{drafts.length}</Badge>
          </div>
          <Button variant="ghost" size="icon" onClick={fetchDrafts} disabled={isLoading}>
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
        </div>

        <ScrollArea className="flex-1">
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
            </div>
          ) : drafts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="h-14 w-14 rounded-2xl bg-muted/50 flex items-center justify-center mb-3">
                <FileText className="h-7 w-7 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">Chưa có email nháp nào.</p>
              <p className="text-xs text-muted-foreground mt-1">Hãy dùng Agent Chat để tạo!</p>
            </div>
          ) : (
            <div className="space-y-2 pr-2">
              {drafts.map((draft) => {
                const stCfg = stateConfig[draft.state]
                const StateIcon = stCfg.icon
                return (
                  <Card
                    key={draft.id}
                    onClick={() => handleSelect(draft)}
                    className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                      selectedDraft?.id === draft.id
                        ? 'ring-2 ring-blue-500/50 border-blue-500/30'
                        : 'hover:border-muted-foreground/30'
                    }`}
                  >
                    <CardContent className="p-3.5">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <Building2 className="h-4 w-4 text-muted-foreground shrink-0" />
                          <span className="font-semibold text-sm truncate">{draft.jobPost.company}</span>
                        </div>
                        <Badge className={`text-[10px] shrink-0 ${stCfg.color}`}>
                          <StateIcon className="h-3 w-3 mr-0.5" />
                          {stCfg.label}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground truncate flex items-center gap-1.5">
                        <Briefcase className="h-3 w-3 shrink-0" />
                        {draft.jobPost.title}
                      </p>
                      {draft.matchScore != null && draft.matchScore > 0 && (
                        <div className="mt-2 flex items-center gap-2">
                          <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-500"
                              style={{ width: `${Math.min(draft.matchScore, 100)}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-medium text-muted-foreground">{draft.matchScore}%</span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </ScrollArea>
      </div>

      {/* Draft Detail */}
      <div className="flex-1 flex flex-col min-w-0">
        {selectedDraft ? (
          <>
            {/* Header */}
            <div className="mb-4 p-4 rounded-xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 border border-border">
              <div className="flex items-start justify-between">
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-lg text-foreground truncate">{selectedDraft.jobPost.title}</h3>
                  <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Building2 className="h-3 w-3" /> {selectedDraft.jobPost.company}
                    </span>
                    {selectedDraft.jobPost.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {selectedDraft.jobPost.location}
                      </span>
                    )}
                    {selectedDraft.jobPost.salary && (
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-3 w-3" /> {selectedDraft.jobPost.salary}
                      </span>
                    )}
                  </div>
                </div>
                {selectedDraft.matchScore != null && selectedDraft.matchScore > 0 && (
                  <div className="flex items-center gap-1.5 shrink-0 ml-4">
                    <Sparkles className="h-4 w-4 text-blue-500" />
                    <span className="text-sm font-bold text-blue-500">{selectedDraft.matchScore}% Match</span>
                  </div>
                )}
              </div>
            </div>

            {/* Email Content */}
            <div className="flex-1 flex flex-col min-h-0">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">Gửi tới: {selectedDraft.toEmail}</span>
                </div>
                {selectedDraft.state === 'DRAFT' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsEditing(!isEditing)}
                    className="text-xs"
                  >
                    <Edit3 className="h-3 w-3 mr-1" />
                    {isEditing ? 'Xem trước' : 'Chỉnh sửa'}
                  </Button>
                )}
              </div>

              {/* Subject */}
              <div className="mb-3">
                <label className="text-xs text-muted-foreground mb-1 block">Tiêu đề:</label>
                {isEditing ? (
                  <input
                    value={editSubject}
                    onChange={(e) => setEditSubject(e.target.value)}
                    className="w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                ) : (
                  <p className="text-sm font-medium px-3 py-2 rounded-lg bg-muted/20">{selectedDraft.subject}</p>
                )}
              </div>

              {/* Content */}
              <ScrollArea className="flex-1 min-h-0">
                {isEditing ? (
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full h-full min-h-[300px] rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                ) : (
                  <div className="p-4 rounded-lg bg-muted/10 border border-border">
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{selectedDraft.content}</p>
                  </div>
                )}
              </ScrollArea>

              {/* Actions */}
              <div className="mt-4 flex items-center gap-3 pt-3 border-t border-border">
                {selectedDraft.state === 'DRAFT' && (
                  <>
                    {isEditing && (
                      <Button
                        variant="secondary"
                        onClick={handleSave}
                        disabled={isSaving}
                        className="text-sm"
                      >
                        {isSaving ? <Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> : <CheckCircle2 className="h-4 w-4 mr-1.5" />}
                        Lưu thay đổi
                      </Button>
                    )}
                    <Button
                      onClick={handleApprove}
                      disabled={isApproving || isEditing}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm"
                    >
                      {isApproving ? <Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> : <Send className="h-4 w-4 mr-1.5" />}
                      Approve & Send
                    </Button>
                  </>
                )}
                {selectedDraft.state === 'SENT' && (
                  <div className="flex items-center gap-2 text-emerald-500">
                    <CheckCircle2 className="h-5 w-5" />
                    <span className="text-sm font-semibold">Email đã được gửi thành công!</span>
                  </div>
                )}
                {selectedDraft.state === 'FAILED' && (
                  <div className="flex items-center gap-2 text-red-500">
                    <AlertCircle className="h-5 w-5" />
                    <span className="text-sm font-semibold">Gửi email thất bại. Vui lòng thử lại.</span>
                  </div>
                )}
                {selectedDraft.state === 'APPROVED' && (
                  <div className="flex items-center gap-2 text-blue-500">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span className="text-sm font-semibold">Đang gửi email...</span>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <div className="h-16 w-16 rounded-2xl bg-muted/50 flex items-center justify-center mb-4">
              <Mail className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-1">Chọn email nháp</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              Chọn một email nháp từ danh sách bên trái để xem chi tiết, chỉnh sửa và gửi.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default DraftsPage
