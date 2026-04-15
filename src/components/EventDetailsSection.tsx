import { Calendar, Clock, MapPin, Car } from 'lucide-react'

interface EventCardProps {
  icon: React.ReactNode
  title: string
  time: string
  location: string
  address: string
  note?: string
}

function EventCard({ icon, title, time, location, address, note }: EventCardProps) {
  return (
    <div className="bg-card rounded-lg shadow-soft border border-primary/10 p-6 md:p-8 hover:shadow-elegant transition-all duration-300 group">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="font-serif text-xl text-foreground mb-3">{title}</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="w-4 h-4 text-primary/70" />
              <span className="text-sm">2026年10月18日</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4 text-primary/70" />
              <span className="text-sm">{time}</span>
            </div>
            <div className="flex items-start gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary/70 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">{location}</p>
                <p className="text-xs">{address}</p>
              </div>
            </div>
            {note && (
              <div className="flex items-start gap-2 text-muted-foreground mt-2 pt-2 border-t border-primary/10">
                <Car className="w-4 h-4 text-primary/70 mt-0.5" />
                <span className="text-xs">{note}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function EventDetailsSection() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-secondary/20 to-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 text-primary mb-4">
            <div className="h-px w-12 bg-primary/30" />
            <span className="text-sm uppercase tracking-widest">婚礼详情</span>
            <div className="h-px w-12 bg-primary/30" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">
            时间与地点
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <EventCard
            icon={<Calendar className="w-6 h-6" />}
            title="迎亲仪式"
            time="上午 11:18"
            location="香格里拉大酒店 · 宴会厅A"
            address="北京市朝阳区建国门外大街1号"
            note="酒店提供停车位，请提前到达"
          />
          <EventCard
            icon={<Clock className="w-6 h-6" />}
            title="婚宴庆典"
            time="下午 12:00"
            location="香格里拉大酒店 · 宴会厅A"
            address="北京市朝阳区建国门外大街1号"
            note="宴会预计持续至下午3点"
          />
        </div>

        {/* Map placeholder with style */}
        <div className="mt-12 bg-card rounded-lg shadow-soft border border-primary/10 overflow-hidden">
          <div className="h-64 bg-gradient-to-br from-primary/5 via-secondary/10 to-primary/5 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-primary/50 mx-auto mb-3" />
              <p className="text-foreground font-serif text-lg mb-1">香格里拉大酒店</p>
              <p className="text-muted-foreground text-sm">北京市朝阳区建国门外大街1号</p>
              <button className="mt-4 px-6 py-2 bg-primary text-primary-foreground rounded-full text-sm hover:bg-primary/90 transition-colors">
                查看地图
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
