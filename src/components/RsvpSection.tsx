import { useState } from 'react'
import { Heart, Send, CheckCircle, Users, UtensilsCrossed } from 'lucide-react'

interface RsvpFormData {
  name: string
  phone: string
  guests: number
  attending: 'yes' | 'no' | 'maybe'
  message: string
  dietary: string
}

interface RsvpSectionProps {
  onRsvpSubmit: () => void
  rsvpCount: number
}

export function RsvpSection({ onRsvpSubmit, rsvpCount }: RsvpSectionProps) {
  const [formData, setFormData] = useState<RsvpFormData>({
    name: '',
    phone: '',
    guests: 1,
    attending: 'yes',
    message: '',
    dietary: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<RsvpFormData>>({})

  const validateForm = (): boolean => {
    const newErrors: Partial<RsvpFormData> = {}
    
    if (!formData.name.trim()) {
      newErrors.name = '请输入您的姓名'
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = '请输入联系电话'
    } else if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = '请输入有效的手机号码'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (validateForm()) {
      setIsSubmitted(true)
      onRsvpSubmit()
      
      // Reset after showing success
      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({
          name: '',
          phone: '',
          guests: 1,
          attending: 'yes',
          message: '',
          dietary: '',
        })
      }, 3000)
    }
  }

  const handleChange = (field: keyof RsvpFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  if (isSubmitted) {
    return (
      <section className="py-20 md:py-28 bg-gradient-to-b from-background to-secondary/20">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-card rounded-lg shadow-elegant border border-primary/10 p-12 text-center animate-scale-in">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-primary" />
            </div>
            <h3 className="font-serif text-3xl text-foreground mb-4">感谢您的回复！</h3>
            <p className="text-muted-foreground text-lg">
              我们已收到您的 RSVP，期待与您共度美好时光
            </p>
            <Heart className="w-8 h-8 text-primary mx-auto mt-6 animate-pulse-soft" />
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 text-primary mb-4">
            <div className="h-px w-12 bg-primary/30" />
            <Heart className="w-5 h-5" />
            <div className="h-px w-12 bg-primary/30" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-2">
            RSVP 确认出席
          </h2>
          <p className="text-muted-foreground">
            请在 2026年9月18日 前告知我们您是否出席
          </p>
          {rsvpCount > 0 && (
            <p className="text-sm text-primary mt-2">
              已有 {rsvpCount} 位宾客确认出席
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="bg-card rounded-lg shadow-soft border border-primary/10 p-8 md:p-10">
          {/* Name */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-2">
              姓名 <span className="text-primary">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.name ? 'border-red-500' : 'border-primary/20'
              } bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all`}
              placeholder="请输入您的姓名"
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          {/* Phone */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-2">
              联系电话 <span className="text-primary">*</span>
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.phone ? 'border-red-500' : 'border-primary/20'
              } bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all`}
              placeholder="请输入您的手机号码"
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
            )}
          </div>

          {/* Attending */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-3">
              是否出席 <span className="text-primary">*</span>
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(['yes', 'maybe', 'no'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleChange('attending', option)}
                  className={`py-3 px-4 rounded-lg border-2 transition-all ${
                    formData.attending === option
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-primary/20 hover:border-primary/40'
                  }`}
                >
                  {option === 'yes' && '✓ 出席'}
                  {option === 'maybe' && '? 待定'}
                  {option === 'no' && '✗ 不出席'}
                </button>
              ))}
            </div>
          </div>

          {/* Guests */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-2">
              <Users className="w-4 h-4 inline mr-1" />
              出席人数
            </label>
            <select
              value={formData.guests}
              onChange={(e) => handleChange('guests', parseInt(e.target.value))}
              className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
            >
              {[1, 2, 3, 4, 5].map(num => (
                <option key={num} value={num}>{num} 人</option>
              ))}
            </select>
          </div>

          {/* Dietary */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-2">
              <UtensilsCrossed className="w-4 h-4 inline mr-1" />
              饮食偏好（选填）
            </label>
            <input
              type="text"
              value={formData.dietary}
              onChange={(e) => handleChange('dietary', e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              placeholder="如有特殊饮食需求请告知（素食、过敏等）"
            />
          </div>

          {/* Message */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-foreground mb-2">
              给新人的祝福（选填）
            </label>
            <textarea
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none"
              placeholder="写下您对新人的祝福..."
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg font-medium hover:shadow-elegant transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            提交 RSVP
          </button>
        </form>
      </div>
    </section>
  )
}
