import { useMemo, useState } from 'react'
import {
  ArrowDownWideNarrow,
  ArrowRight,
  Bookmark,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  ExternalLink,
  FileText,
  Heart,
  MapPin,
  Pencil,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'

const initialJobs = [
  {
    id: 1,
    title: 'SaaS 產品工程師',
    company: '雲端日常科技',
    industry: '軟體科技',
    location: '台北市・信義區',
    city: '台北市',
    salaryMin: 75000,
    salaryMax: 110000,
    salary: 'NT$ 75,000 – 110,000／月',
    leaveType: '週休二日',
    leave: '週休二日・彈性休假',
    leaveTypes: ['週休二日', '見紅休'],
    workStyle: '每週 2 天遠端',
    workStyleType: '混合辦公',
    benefits: ['彈性上下班', '教育訓練補助', '員工旅遊'],
    posted: '2 天前',
    initials: '雲',
    color: 'blue',
    blurb: '打造讓中小企業更從容的雲端工作流程，和一群重視使用者體驗的夥伴一起成長。',
    tags: ['React', 'TypeScript', '混合辦公'],
    url: '',
    notes: '',
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
  },
  {
    id: 2,
    title: '金融科技產品經理',
    company: '拾光金融科技',
    industry: '金融服務',
    location: '台北市・大安區',
    city: '台北市',
    salaryMin: 85000,
    salaryMax: 130000,
    salary: 'NT$ 85,000 – 130,000／月',
    leaveType: '週休二日',
    leave: '週休二日・生日假',
    leaveTypes: ['週休二日', '見紅休'],
    workStyle: '混合辦公・彈性上下班',
    workStyleType: '混合辦公',
    benefits: ['年終保底', '彈性上下班', '教育訓練補助'],
    posted: '今天更新',
    initials: '拾',
    color: 'teal',
    blurb: '一起設計更直覺的數位金融服務，從使用者洞察到產品上線都能參與。',
    tags: ['產品策略', '數位金融', '跨團隊合作'],
    url: '',
    notes: '',
    createdAt: Date.now(),
  },
  {
    id: 3,
    title: '品牌行銷企劃',
    company: '好日子生活選物',
    industry: '零售消費',
    location: '新北市・板橋區',
    city: '新北市',
    salaryMin: 48000,
    salaryMax: 65000,
    salary: 'NT$ 48,000 – 65,000／月',
    leaveType: '週休二日',
    leave: '週休二日・特休優於法規',
    leaveTypes: ['週休二日', '見紅休'],
    workStyle: '每週 1 天遠端',
    workStyleType: '混合辦公',
    benefits: ['彈性上下班', '教育訓練補助', '員工旅遊'],
    posted: '1 天前',
    initials: '好',
    color: 'orange',
    blurb: '用有溫度的內容分享日常好物，參與品牌企劃、社群經營與線下活動。',
    tags: ['品牌內容', '社群經營', '創意企劃'],
    url: '',
    notes: '',
    createdAt: Date.now() - 1 * 24 * 60 * 60 * 1000,
  },
  {
    id: 4,
    title: '臨床護理師',
    company: '沐光綜合醫院',
    industry: '醫療照護',
    location: '新竹縣・竹北市',
    city: '新竹縣',
    salaryMin: 55000,
    salaryMax: 78000,
    salary: 'NT$ 55,000 – 78,000／月',
    leaveType: '排休制',
    leave: '排休制・每月 9–10 天休假',
    leaveTypes: ['排休'],
    workStyle: '日班／小夜班可選',
    workStyleType: '進辦公室',
    benefits: ['年終保底', '教育訓練補助', '員工旅遊'],
    posted: '3 天前',
    initials: '沐',
    color: 'rose',
    blurb: '提供完善的新進培訓與照護團隊支持，陪伴每位同仁安心累積專業。',
    tags: ['完整培訓', '團隊照護', '員工支持'],
    url: '',
    notes: '',
    createdAt: Date.now() - 3 * 24 * 60 * 60 * 1000,
  },
  {
    id: 5,
    title: '儲能系統業務工程師',
    company: '綠日能源方案',
    industry: '綠色能源',
    location: '桃園市・中壢區',
    city: '桃園市',
    salaryMin: 60000,
    salaryMax: 95000,
    salary: 'NT$ 60,000 – 95,000／月',
    leaveType: '週休二日',
    leave: '週休二日・彈性休假',
    leaveTypes: ['週休二日', '見紅休'],
    workStyle: '外勤行程彈性安排',
    workStyleType: '混合辦公',
    benefits: ['年終保底', '彈性上下班', '教育訓練補助', '員工旅遊'],
    posted: '5 天前',
    initials: '綠',
    color: 'green',
    blurb: '和企業客戶一起規劃儲能解決方案，讓永續能源真正走進日常營運。',
    tags: ['永續能源', '客戶顧問', '業務獎金'],
    url: '',
    notes: '',
    createdAt: Date.now() - 5 * 24 * 60 * 60 * 1000,
  },
]

const defaultWeights = { salary: 3, leave: 3, workStyle: 3, keywords: 3, benefits: 3 }
const benefitOptions = ['年終保底', '彈性上下班', '教育訓練補助', '員工旅遊']
const leaveOptions = ['見紅休', '週休二日', '排休皆可']
const workStyleOptions = ['不拘', '全遠端', '混合辦公', '進辦公室']

const formatSalary = (value) => new Intl.NumberFormat('zh-TW').format(value)
const isHttpUrl = (value) => {
  if (!value) return true
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol)
  } catch {
    return false
  }
}

function scoreJob(job, weights, preferences) {
  const minimumSalary = Number(preferences.minimumSalary) || 0
  const salaryScore = minimumSalary === 0
    ? 100
    : Math.min(100, Math.round((job.salaryMin / minimumSalary) * 100))
  const salaryReason = minimumSalary === 0
    ? '尚未設定期望月薪，此項不扣分。'
    : job.salaryMin >= minimumSalary
      ? `薪資下限 NT$ ${formatSalary(job.salaryMin)}，達到期望 NT$ ${formatSalary(minimumSalary)}。`
      : `薪資下限 NT$ ${formatSalary(job.salaryMin)}，低於期望 NT$ ${formatSalary(minimumSalary)}，依比例得分。`

  const selectedLeave = preferences.leavePreferences || []
  const jobLeaveTypes = job.leaveTypes || []
  const matchingLeave = jobLeaveTypes.filter((type) => selectedLeave.includes(type))
  const leaveScore = selectedLeave.length === 0 || selectedLeave.includes('排休皆可') || matchingLeave.length > 0 ? 100 : 0
  const leaveReason = selectedLeave.length === 0
    ? '未設定休假偏好，視為符合。'
    : selectedLeave.includes('排休皆可')
      ? '可接受各種休假制度。'
      : matchingLeave.length > 0
        ? `符合偏好：${matchingLeave.join('、')}。`
        : `職缺為${jobLeaveTypes.join('、') || job.leave}，不符合${selectedLeave.join('、')}。`

  const workStyleScore = preferences.workStyle === '不拘' || job.workStyleType === preferences.workStyle ? 100 : 0
  const workStyleReason = preferences.workStyle === '不拘'
    ? '未限定工作型態，視為符合。'
    : job.workStyleType === preferences.workStyle
      ? `符合你的「${preferences.workStyle}」偏好。`
      : `職缺為「${job.workStyleType || '未提供'}」，不符合「${preferences.workStyle}」偏好。`

  const searchableJobText = `${job.title} ${job.company} ${job.industry} ${job.blurb} ${job.location} ${(job.tags || []).join(' ')}`.toLocaleLowerCase()
  const keywordAliases = {
    '軟體業': ['軟體', '科技', 'saas', '程式'],
    '電商': ['電商', '零售', '消費', '選物'],
    mis: ['mis', '資訊', '系統'],
  }
  const selectedKeywords = preferences.keywords || []
  const matchedKeywords = selectedKeywords.filter((term) => {
      const normalizedTerm = term.toLocaleLowerCase()
      const termsToMatch = keywordAliases[normalizedTerm] || [normalizedTerm]
      return termsToMatch.some((value) => searchableJobText.includes(value.toLocaleLowerCase()))
    })
  const keywordScore = selectedKeywords.length === 0 ? 100 : Math.round((matchedKeywords.length / selectedKeywords.length) * 100)
  const keywordReason = selectedKeywords.length === 0
    ? '未設定產業或關鍵字，視為符合。'
    : `符合 ${matchedKeywords.length}/${selectedKeywords.length} 個關鍵字${matchedKeywords.length ? `：${matchedKeywords.join('、')}` : ''}。`

  const selectedBenefits = preferences.benefits || []
  const matchedBenefits = selectedBenefits.filter((item) => (job.benefits || []).includes(item))
  const benefitScore = selectedBenefits.length === 0 ? 100 : Math.round((matchedBenefits.length / selectedBenefits.length) * 100)
  const benefitReason = selectedBenefits.length === 0
    ? '未勾選福利條件，視為符合。'
    : matchedBenefits.length > 0
      ? `符合福利 ${matchedBenefits.length}/${selectedBenefits.length} 項：${matchedBenefits.join('、')}。`
      : `未提供所選福利（0/${selectedBenefits.length} 項）。`

  const totalWeight = Object.values(weights).reduce((sum, value) => sum + value, 0)
  const items = [
    { key: 'salary', label: '薪資', score: salaryScore, reason: salaryReason },
    { key: 'leave', label: '休假制度', score: leaveScore, reason: leaveReason },
    { key: 'workStyle', label: '工作型態', score: workStyleScore, reason: workStyleReason },
    { key: 'keywords', label: '產業／關鍵字', score: keywordScore, reason: keywordReason },
    { key: 'benefits', label: '福利', score: benefitScore, reason: benefitReason },
  ].map((item) => ({
    ...item,
    weight: weights[item.key],
    contribution: (item.score * weights[item.key]) / totalWeight,
  }))

  return {
    total: Math.round(items.reduce((sum, item) => sum + item.contribution, 0)),
    items,
  }
}

function BrandMark() {
  return (
    <div className="brand-mark bg-brand-navy text-white" aria-hidden="true">
      <BriefcaseBusiness size={20} strokeWidth={2.2} />
      <span className="brand-spark"><Sparkles size={11} strokeWidth={2.6} /></span>
    </div>
  )
}

function ScoreBadge({ score }) {
  const tone = score >= 80 ? 'recommend' : score >= 60 ? 'consider' : 'not-recommend'
  const label = score >= 80 ? '高度推薦' : score >= 60 ? '可以考慮' : '暫不推薦'
  return (
    <div className={`score-badge ${tone}`} aria-label={`綜合評分 ${score} 分`}>
      <span className="score-caption">綜合評分</span>
      <span className="score-number">{score}<small>分</small></span>
      <span className="score-tier">{label}</span>
    </div>
  )
}

function ImportanceSlider({ id, label, value, onChange, color }) {
  return (
    <div className={`importance-control ${color}`}>
      <div className="importance-heading">
        <label htmlFor={`importance-${id}`}>重視程度</label>
        <span>{value}<small>／5</small></span>
      </div>
      <input
        id={`importance-${id}`}
        className="importance-slider"
        type="range"
        min="1"
        max="5"
        step="1"
        value={value}
        style={{ '--range-progress': `${((value - 1) / 4) * 100}%` }}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-label={`${label}重視程度，${value}分`}
      />
      <div className="importance-hints"><span>1 不在意</span><span>5 非常重視</span></div>
    </div>
  )
}

function JobCard({ job, score, scoreItems, rank, saved, onToggleSave, onEdit, onDelete }) {
  const [detailsOpen, setDetailsOpen] = useState(false)

  return (
    <article className="job-card">
      <div className="job-card-topline">
        <div className="job-company-block">
          <div className={`company-avatar ${job.color}`}>{job.initials}</div>
          <div className="company-meta">
            <span>{job.company}</span>
            <span className="industry-label">{job.industry}</span>
          </div>
        </div>
        <div className="job-top-actions">
          <span className="posted-time"><Clock3 size={13} />{job.posted}</span>
          <div className="job-manage-actions">
            <button className={`icon-button save-button ${saved ? 'saved' : ''}`} onClick={() => onToggleSave(job.id)} aria-label={saved ? '取消收藏職缺' : '收藏職缺'} title={saved ? '取消收藏' : '收藏職缺'}>
              <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} />
            </button>
            <button className="icon-button" onClick={() => onEdit(job)} aria-label={`編輯${job.title}`} title="編輯職缺"><Pencil size={15} /></button>
            <button className="icon-button delete-button" onClick={() => onDelete(job)} aria-label={`刪除${job.title}`} title="刪除職缺"><Trash2 size={15} /></button>
          </div>
        </div>
      </div>

      <div className="job-title-row">
        <div>
          <h3>{job.title}</h3>
          <p className="job-blurb">{job.blurb}</p>
        </div>
        <div className="rank-label"><span>NO.</span>{String(rank).padStart(2, '0')}</div>
      </div>

      <div className="job-details-grid">
        <div className="detail-item salary-detail">
          <span className="detail-icon salary-icon"><span>$</span></span>
          <div><small>薪資範圍</small><strong>{job.salary}</strong></div>
        </div>
        <div className="detail-item">
          <span className="detail-icon location-icon"><MapPin size={15} /></span>
          <div><small>工作地點</small><strong>{job.location}</strong></div>
        </div>
        <div className="detail-item leave-detail">
          <span className="detail-icon leave-icon"><Heart size={15} /></span>
          <div><small>休假制度</small><strong>{job.leave}</strong></div>
        </div>
        <div className="detail-item style-detail">
          <span className="detail-icon style-icon"><Clock3 size={15} /></span>
          <div><small>工作方式</small><strong>{job.workStyle}</strong></div>
        </div>
      </div>

      {(isHttpUrl(job.url) && job.url || job.notes) && <div className="job-extras">
        {isHttpUrl(job.url) && job.url && <a className="job-source-link" href={job.url} target="_blank" rel="noopener noreferrer"><ExternalLink size={13} />開啟職缺連結</a>}
        {job.notes && <p className="job-note"><FileText size={13} /><span><strong>個人備註</strong>{job.notes}</span></p>}
      </div>}

      <div className="job-card-footer">
        <div className="job-footer-meta">
          <div className="job-tags">{job.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <button className="score-detail-toggle" type="button" aria-expanded={detailsOpen} aria-controls={`score-details-${job.id}`} onClick={() => setDetailsOpen((current) => !current)}>
            {detailsOpen ? '收合評分細節' : '查看評分細節'}<ChevronDown size={13} className={detailsOpen ? 'rotated' : ''} />
          </button>
        </div>
        <ScoreBadge score={score} />
      </div>

      {detailsOpen && <div className="score-details" id={`score-details-${job.id}`}>
        <div className="score-details-heading"><div><h4>評分細節</h4><p>依照你設定的條件與重視程度計算</p></div><span>總分 {score}<small>／100</small></span></div>
        <div className="score-detail-list">
          {scoreItems.map((item) => <div className="score-detail-item" key={item.key}>
            <div className="score-detail-heading"><div><strong>{item.label}</strong><span>重視程度 {item.weight}／5</span></div><div className="score-detail-points"><strong>{item.score}</strong><small>／100</small><b>+{item.contribution.toFixed(1)} 分</b></div></div>
            <div className={`score-progress ${item.score >= 80 ? 'high' : item.score >= 60 ? 'medium' : 'low'}`} role="progressbar" aria-label={`${item.label}得分`} aria-valuemin="0" aria-valuemax="100" aria-valuenow={item.score}><span style={{ width: `${item.score}%` }} /></div>
            <p>{item.reason}</p>
          </div>)}
        </div>
      </div>}
    </article>
  )
}

function AddJobModal({ job, onClose, onSave }) {
  const [form, setForm] = useState(() => ({
    title: job?.title || '',
    company: job?.company || '',
    location: job?.location || '台北市・工作地點',
    salaryMin: String(job?.salaryMin ?? 50000),
    salaryMax: String(job?.salaryMax ?? 70000),
    leaveType: job?.leaveType || (job?.leaveTypes?.includes('排休') ? '排休制' : '週休二日'),
    workStyleType: job?.workStyleType || '混合辦公',
    industry: job?.industry === '新加入職缺' ? '' : job?.industry || '',
    benefits: job?.benefits || [],
    url: job?.url || '',
    notes: job?.notes || '',
  }))
  const [error, setError] = useState('')
  const update = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }))
    setError('')
  }

  function toggleFormBenefit(option) {
    setForm((current) => ({
      ...current,
      benefits: current.benefits.includes(option)
        ? current.benefits.filter((item) => item !== option)
        : [...current.benefits, option],
    }))
  }

  function submit(event) {
    event.preventDefault()
    const min = Number(form.salaryMin)
    const max = Number(form.salaryMax)
    if (min > max) {
      setError('月薪上限需大於或等於月薪下限。')
      return
    }
    if (form.url.trim() && !isHttpUrl(form.url.trim())) {
      setError('職缺連結請使用 http 或 https 網址。')
      return
    }
    const leaveTypes = job?.leaveType === form.leaveType
      ? job.leaveTypes || (form.leaveType === '排休制' ? ['排休'] : [form.leaveType])
      : form.leaveType === '見紅休' ? ['見紅休'] : form.leaveType === '排休制' ? ['排休'] : ['週休二日']
    const previousLeaveLabel = job?.leaveType === form.leaveType ? job.leave : form.leaveType
    onSave({
      id: job?.id ?? Date.now(),
      createdAt: job?.createdAt ?? Date.now(),
      title: form.title.trim(),
      company: form.company.trim(),
      industry: form.industry.trim(),
      city: form.location.split(/[・,，\s]/)[0] || '',
      location: form.location.trim(),
      salaryMin: min,
      salaryMax: max,
      salary: `NT$ ${formatSalary(min)} – ${formatSalary(max)}／月`,
      leave: previousLeaveLabel,
      leaveType: form.leaveType,
      leaveTypes,
      workStyle: job?.workStyleType === form.workStyleType ? job.workStyle : form.workStyleType,
      workStyleType: form.workStyleType,
      benefits: form.benefits,
      posted: job?.posted || '剛剛更新',
      initials: form.company.trim().slice(0, 1),
      color: job?.color || 'teal',
      blurb: job?.blurb || '這是你新增的職缺，可以依照求職條件調整它的評分。',
      tags: job?.tags || [],
      url: form.url.trim(),
      notes: form.notes.trim(),
    })
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="add-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading">
          <div><span className="eyebrow">管理你的職涯機會</span><h2 id="modal-title">{job ? '編輯職缺' : '新增職缺'}</h2></div>
          <button className="icon-button" onClick={onClose} aria-label="關閉視窗"><X size={19} /></button>
        </div>
        <p className="modal-intro">填好職缺資訊後，系統會立刻依照你的條件重新評分。</p>
        <form onSubmit={submit} className="job-form">
          <div className="form-pair">
            <label>職稱<input autoFocus required value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="例如：產品設計師" /></label>
            <label>公司<input required value={form.company} onChange={(event) => update('company', event.target.value)} placeholder="公司名稱" /></label>
          </div>
          <div className="form-pair salary-pair">
            <label>月薪下限（元）<input inputMode="numeric" type="number" min="0" step="1000" required value={form.salaryMin} onChange={(event) => update('salaryMin', event.target.value)} /></label>
            <label>月薪上限（元）<input inputMode="numeric" type="number" min="0" step="1000" required value={form.salaryMax} onChange={(event) => update('salaryMax', event.target.value)} /></label>
          </div>
          <div className="form-pair">
            <label>休假制度<select value={form.leaveType} onChange={(event) => update('leaveType', event.target.value)}><option>週休二日</option><option>見紅休</option><option>排休制</option></select></label>
            <label>工作型態<select value={form.workStyleType} onChange={(event) => update('workStyleType', event.target.value)}><option>全遠端</option><option>混合辦公</option><option>進辦公室</option></select></label>
          </div>
          <div className="form-pair">
            <label>工作地點<input value={form.location} onChange={(event) => update('location', event.target.value)} placeholder="台北市・信義區" /></label>
            <label>產業標籤<input required value={form.industry} onChange={(event) => update('industry', event.target.value)} placeholder="例如：軟體科技" /></label>
          </div>
          <fieldset className="form-benefits"><legend>福利項目（可複選）</legend><div>{benefitOptions.map((option) => <label key={option}><input type="checkbox" checked={form.benefits.includes(option)} onChange={() => toggleFormBenefit(option)} /><span>{option}</span></label>)}</div></fieldset>
          <label>職缺連結（URL）<input type="url" value={form.url} onChange={(event) => update('url', event.target.value)} placeholder="https://example.com/jobs/123" /></label>
          <label>個人備註<textarea rows="3" value={form.notes} onChange={(event) => update('notes', event.target.value)} placeholder="記下你想比較的重點或面試問題…" /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="modal-actions"><button type="button" className="button-secondary" onClick={onClose}>取消</button><button className="button-primary" type="submit">{job ? '儲存變更' : '加入排行榜'}<ArrowRight size={16} /></button></div>
        </form>
      </section>
    </div>
  )
}

function App() {
  const [jobs, setJobs] = useState(initialJobs)
  const [weights, setWeights] = useState(defaultWeights)
  const [preferences, setPreferences] = useState({
    minimumSalary: 60000,
    leavePreferences: ['週休二日'],
    workStyle: '不拘',
    keywords: [],
    benefits: [],
  })
  const [keywordDraft, setKeywordDraft] = useState('')
  const [query, setQuery] = useState('')
  const [industry, setIndustry] = useState('全部產業')
  const [sort, setSort] = useState('score')
  const [onlyAbove70, setOnlyAbove70] = useState(false)
  const [savedIds, setSavedIds] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingJob, setEditingJob] = useState(null)
  const [notice, setNotice] = useState('')

  const rankedJobs = useMemo(() => {
    const scored = jobs.map((job) => {
      const result = scoreJob(job, weights, preferences)
      return { job, score: result.total, scoreItems: result.items }
    })
    const filtered = scored.filter(({ job }) => {
      const matchesQuery = `${job.title} ${job.company}`.toLowerCase().includes(query.trim().toLowerCase())
      const matchesIndustry = industry === '全部產業' || job.industry === industry
      const matchesScore = !onlyAbove70 || job.score >= 70
      return matchesQuery && matchesIndustry && matchesScore
    })
    return filtered.sort((a, b) => {
      if (sort === 'salary') return b.job.salaryMax - a.job.salaryMax
      if (sort === 'newest') return (b.job.createdAt || 0) - (a.job.createdAt || 0)
      return b.score - a.score
    })
  }, [jobs, weights, preferences, query, industry, sort, onlyAbove70])

  const industryOptions = useMemo(() => ['全部產業', ...new Set(jobs.map((job) => job.industry).filter(Boolean))], [jobs])

  const averageScore = rankedJobs.length ? Math.round(rankedJobs.reduce((sum, item) => sum + item.score, 0) / rankedJobs.length) : 0
  function changeWeight(key, value) {
    setWeights((current) => ({ ...current, [key]: value }))
  }

  function toggleLeavePreference(option) {
    setPreferences((current) => {
      if (option === '排休皆可') {
        return { ...current, leavePreferences: current.leavePreferences.includes(option) ? [] : [option] }
      }
      const selected = current.leavePreferences.filter((item) => item !== '排休皆可')
      return {
        ...current,
        leavePreferences: selected.includes(option) ? selected.filter((item) => item !== option) : [...selected, option],
      }
    })
  }

  function toggleBenefit(option) {
    setPreferences((current) => ({
      ...current,
      benefits: current.benefits.includes(option)
        ? current.benefits.filter((item) => item !== option)
        : [...current.benefits, option],
    }))
  }

  function addKeywords(value = keywordDraft) {
    const terms = value.split(/[，,]/).map((item) => item.trim()).filter(Boolean)
    if (terms.length) {
      setPreferences((current) => ({
        ...current,
        keywords: [...new Set([...current.keywords, ...terms])],
      }))
    }
    setKeywordDraft('')
  }

  function toggleSaved(id) {
    setSavedIds((current) => current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id])
  }

  function showNotice(message) {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2600)
  }

  function addJob(job) {
    setJobs((current) => [job, ...current])
    setSort('newest')
    setIndustry('全部產業')
    setQuery('')
    setOnlyAbove70(false)
    setIsModalOpen(false)
    setEditingJob(null)
    showNotice('職缺已加入列表並完成評分。')
  }

  function editJob(job) {
    setEditingJob(job)
    setIsModalOpen(true)
  }

  function saveJob(job) {
    if (!editingJob) {
      addJob(job)
      return
    }
    setJobs((current) => current.map((item) => item.id === job.id ? job : item))
    setIsModalOpen(false)
    setEditingJob(null)
    showNotice('職缺已更新並重新評分。')
  }

  function deleteJob(job) {
    if (!window.confirm(`確定要刪除「${job.title}」嗎？`)) return
    setJobs((current) => current.filter((item) => item.id !== job.id))
    setSavedIds((current) => current.filter((id) => id !== job.id))
    showNotice('職缺已刪除。')
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#top" aria-label="優質職缺蒐尋器首頁">
            <BrandMark />
            <span className="brand-copy"><strong>優質職缺蒐尋器</strong><small>你的下一步，從適合開始</small></span>
          </a>
          <div className="topbar-right">
            <span className="topbar-note"><span className="live-dot" />只為更好的工作選擇</span>
            <button className="button-primary add-job-button" onClick={() => { setEditingJob(null); setIsModalOpen(true) }}><span className="plus">＋</span>新增職缺</button>
          </div>
        </div>
      </header>

      <main className="page-layout" id="top">
        <aside className="sidebar">
          <div className="sidebar-card">
            <div className="sidebar-title-row">
              <span className="sidebar-icon"><SlidersHorizontal size={17} /></span>
              <div><span className="eyebrow">PERSONALIZE</span><h2>我的求職條件與權重設定</h2></div>
            </div>
            <p className="sidebar-description">調整你的條件與重視項目，排行榜會即時更新。</p>

            <div className="criteria-section salary-pref">
              <div className="criteria-heading"><label htmlFor="salary-preference">期望月薪</label><span>每月最低</span></div>
              <div className="salary-input-wrap"><span>NT$</span><input id="salary-preference" type="number" min="0" step="1000" value={preferences.minimumSalary} onChange={(event) => setPreferences((current) => ({ ...current, minimumSalary: event.target.value }))} /><span className="per-month">元以上</span></div>
              <ImportanceSlider id="salary" label="期望月薪" value={weights.salary} onChange={(value) => changeWeight('salary', value)} color="navy" />
            </div>

            <div className="criteria-section">
              <div className="criteria-heading"><h3>休假制度偏好</h3><span>可複選</span></div>
              <div className="preference-chips" role="group" aria-label="休假制度偏好">
                {leaveOptions.map((option) => <button key={option} type="button" aria-pressed={preferences.leavePreferences.includes(option)} className={`preference-chip ${preferences.leavePreferences.includes(option) ? 'selected' : ''}`} onClick={() => toggleLeavePreference(option)}>{option}</button>)}
              </div>
              <ImportanceSlider id="leave" label="休假制度偏好" value={weights.leave} onChange={(value) => changeWeight('leave', value)} color="teal" />
            </div>

            <div className="criteria-section">
              <div className="criteria-heading"><h3>工作型態偏好</h3><span>選一項</span></div>
              <div className="preference-chips workstyle-chips" role="group" aria-label="工作型態偏好">
                {workStyleOptions.map((option) => <button key={option} type="button" aria-pressed={preferences.workStyle === option} className={`preference-chip ${preferences.workStyle === option ? 'selected' : ''}`} onClick={() => setPreferences((current) => ({ ...current, workStyle: option }))}>{option}</button>)}
              </div>
              <ImportanceSlider id="work-style" label="工作型態偏好" value={weights.workStyle} onChange={(value) => changeWeight('workStyle', value)} color="orange" />
            </div>

            <div className="criteria-section">
              <div className="criteria-heading"><h3>偏好產業或關鍵字</h3><span>按 Enter 新增</span></div>
              <div className="keyword-entry">
                {preferences.keywords.length > 0 && <div className="keyword-tags">{preferences.keywords.map((term) => <button key={term} type="button" className="keyword-tag" onClick={() => setPreferences((current) => ({ ...current, keywords: current.keywords.filter((item) => item !== term) }))} aria-label={`移除關鍵字 ${term}`}>{term}<X size={12} /></button>)}</div>}
                <div className="keyword-input-row"><input value={keywordDraft} onChange={(event) => setKeywordDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ',' || event.key === '，') { event.preventDefault(); addKeywords() } }} placeholder="軟體業、電商、MIS…" aria-label="輸入偏好產業或關鍵字" /><button type="button" onClick={() => addKeywords()} aria-label="新增關鍵字"><Plus size={15} /></button></div>
              </div>
              <ImportanceSlider id="keywords" label="偏好產業或關鍵字" value={weights.keywords} onChange={(value) => changeWeight('keywords', value)} color="purple" />
            </div>

            <div className="criteria-section last-criteria-section">
              <div className="criteria-heading"><h3>必備福利加分項</h3><span>可複選</span></div>
              <div className="benefit-options">
                {benefitOptions.map((option) => <label key={option} className="benefit-option"><input type="checkbox" checked={preferences.benefits.includes(option)} onChange={() => toggleBenefit(option)} /><span>{option}</span></label>)}
              </div>
              <ImportanceSlider id="benefits" label="必備福利加分項" value={weights.benefits} onChange={(value) => changeWeight('benefits', value)} color="navy" />
            </div>

            <div className="live-update-note"><span className="tip-icon"><CircleHelp size={15} /></span><p>調整條件或重視程度後，評分與排序會即時更新。</p></div>
          </div>
          <div className="sidebar-footnote"><span>🔒</span>你的條件只用來排序職缺，不會公開。</div>
        </aside>

        <section className="main-content" aria-labelledby="ranking-title">
          <div className="welcome-row">
            <div>
              <div className="date-kicker text-brand-teal"><span className="date-line" />為你精選的機會</div>
              <h1 id="ranking-title">職缺評分<span>排行榜</span></h1>
              <p className="welcome-subtitle">每一份工作，都值得找到更適合你的那一個。</p>
            </div>
            <div className="match-summary"><span className="summary-orbit"><Sparkles size={18} /></span><div><small>目前平均匹配分數</small><strong>{averageScore}<small>／100</small></strong></div></div>
          </div>

          <div className="overview-strip">
            <div className="overview-item"><span className="overview-icon jobs-count-icon"><BriefcaseBusiness size={17} /></span><span><strong>{jobs.length}</strong><small>精選職缺</small></span></div>
            <span className="overview-divider" />
            <div className="overview-item"><span className="overview-icon match-icon"><Sparkles size={17} /></span><span><strong>{savedIds.length}</strong><small>已收藏</small></span></div>
            <span className="overview-divider" />
            <p className="overview-note">依照你的條件即時排序<span>✦</span></p>
          </div>

          <div className="list-toolbar">
            <div className="list-heading"><h2>最適合你的職缺</h2><span>{rankedJobs.length} 個機會</span></div>
            <div className="toolbar-actions">
              <label className="search-box"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜尋職稱、公司" aria-label="搜尋職稱或公司" />{query && <button onClick={() => setQuery('')} aria-label="清除搜尋"><X size={14} /></button>}</label>
              <label className="sort-select"><ArrowDownWideNarrow size={15} /><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="排序方式"><option value="score">評分由高到低</option><option value="salary">薪資由高到低</option><option value="newest">最新加入</option></select><ChevronDown size={14} /></label>
              <label className="score-filter-toggle"><input type="checkbox" checked={onlyAbove70} onChange={(event) => setOnlyAbove70(event.target.checked)} /><span className="toggle-track" /><span>只顯示 70 分以上</span></label>
            </div>
          </div>

          <div className="industry-filters" aria-label="產業篩選">
            {industryOptions.map((item) => <button key={item} className={industry === item ? 'filter-chip active' : 'filter-chip'} onClick={() => setIndustry(item)}>{item}</button>)}
          </div>

          <div className="job-list">
            {rankedJobs.length ? rankedJobs.map(({ job, score, scoreItems }, index) => <JobCard key={job.id} job={job} score={score} scoreItems={scoreItems} rank={index + 1} saved={savedIds.includes(job.id)} onToggleSave={toggleSaved} onEdit={editJob} onDelete={deleteJob} />) : (
              <div className="empty-state"><span className="empty-icon"><Search size={22} /></span><h3>還沒有符合的職缺</h3><p>調整搜尋、產業或分數篩選，看看其他機會。</p><button onClick={() => { setQuery(''); setIndustry('全部產業'); setOnlyAbove70(false) }}>清除篩選<ArrowRight size={15} /></button></div>
            )}
          </div>

          <footer className="page-footer"><span>慢慢找，會找到適合你的工作。</span><span>Made with care <span className="footer-heart">♥</span> in Taiwan</span></footer>
        </section>
      </main>

      {isModalOpen && <AddJobModal key={editingJob?.id ?? 'new'} job={editingJob} onClose={() => { setIsModalOpen(false); setEditingJob(null) }} onSave={saveJob} />}
      {notice && <div className="toast" role="status"><span><Check size={15} /></span>{notice}</div>}
    </div>
  )
}

export default App
