import { Heart, Gem, Coffee, Users, Sparkles } from 'lucide-react'

interface TimelineItemProps {
  icon: React.ReactNode
  time: string
  title: string
  description: string
  isLast?: boolean
}

function TimelineItem({ icon, time, title, description, isLast }: TimelineItemProps) {
  return (
    <div className="relative flex gap-6 pb-8">
      {/* Line */}
      {!isLast && (
        <div className="absolute left-6 top-12 bottom-0 w-px bg-gradient-to-b from-primary/30 to-transparent" />
      )}
      
      {/* Icon */}
      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary/30 flex items-center justify-center text-primary z-10">
        {icon}
      </div>
      
      {/* Content */}
      <div className="flex-1 pt-1">
        <span className="text-sm text-primary font-medium">{time}</span>
        <h4 className="font-serif text-lg text-foreground mt-1">{title}</h4>
        <p className="text-muted-foreground text-sm mt-1">{description}</p>
      </div>
    </div>
  )
}

export function TimelineSection() {
  return (
    <section className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 text-primary mb-4">
            <div className="h-px w-12 bg-primary/30" />
            <Sparkles className="w-5 h-5" />
            <div className="h-px w-12 bg-primary/30" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-2">
            婚礼流程
          </h2>
          <p className="text-muted-foreground">
            我们为您精心安排的每一个环节
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <TimelineItem
            icon={<Heart className="w-6 h-6" />}
            time="11:00 - 11:18"
            title="宾客签到"
            description="请在签到处领取座位卡，并留下您的祝福"
          />
          <TimelineItem
            icon={<Gem className="w-6 h-6" />}
            time="11:18 - 11:45"
            title="迎亲仪式"
            description="新郎迎接新娘，共同步入婚礼殿堂"
          />
          <TimelineItem
            icon={<Sparkles className="w-6 h-6" />}
            time="11:45 - 12:00"
            title="婚礼仪式"
            description="交换誓言，见证神圣时刻"
          />
          <TimelineItem
            icon={<Coffee className="w-6 h-6" />}
            time="12:00 - 13:30"
            title="婚宴开始"
            description="美酒佳肴，共享喜悦时光"
          />
          <TimelineItem
            icon={<Users className="w-6 h-6" />}
            time="13:30 - 15:00"
            title="互动环节"
            description="游戏、抽奖、合影留念"
          />
          <TimelineItem
            icon={<Heart className="w-6 h-6" />}
            time="15:00"
            title="完美落幕"
            description="感谢您的到来，期待下次相聚"
            isLast
          />
        </div>
      </div>
    </section>
  )
}
