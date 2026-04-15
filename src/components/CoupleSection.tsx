import { Heart, MapPin } from 'lucide-react'

export function CoupleSection() {
  return (
    <section className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 text-primary mb-4">
            <div className="h-px w-12 bg-primary/30" />
            <Heart className="w-5 h-5" />
            <div className="h-px w-12 bg-primary/30" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-2">
            新郎 & 新娘
          </h2>
          <p className="text-muted-foreground italic font-serif">
            "两姓联姻，一堂缔约"
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Groom */}
          <div className="text-center group">
            <div className="relative mb-6 mx-auto w-48 h-48 rounded-full overflow-hidden border-4 border-primary/20 shadow-elegant bg-gradient-to-br from-primary/10 to-secondary/20 flex items-center justify-center">
              <div className="text-center">
                <Heart className="w-12 h-12 text-primary/50 mx-auto mb-2" />
                <span className="text-sm text-muted-foreground">新郎</span>
              </div>
            </div>
            <h3 className="font-script text-4xl text-foreground mb-2">张明</h3>
            <p className="text-muted-foreground text-sm">
              张家公子
            </p>
            <div className="mt-4 flex items-center justify-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">北京</span>
            </div>
          </div>

          {/* Bride */}
          <div className="text-center group">
            <div className="relative mb-6 mx-auto w-48 h-48 rounded-full overflow-hidden border-4 border-primary/20 shadow-elegant bg-gradient-to-br from-primary/10 to-secondary/20 flex items-center justify-center">
              <div className="text-center">
                <Heart className="w-12 h-12 text-primary/50 mx-auto mb-2" />
                <span className="text-sm text-muted-foreground">新娘</span>
              </div>
            </div>
            <h3 className="font-script text-4xl text-foreground mb-2">李雪</h3>
            <p className="text-muted-foreground text-sm">
              李家千金
            </p>
            <div className="mt-4 flex items-center justify-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">上海</span>
            </div>
          </div>
        </div>

        {/* Love Story */}
        <div className="mt-16 text-center max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-primary/5 to-secondary/10 rounded-lg p-8 border border-primary/10">
            <Heart className="w-8 h-8 text-primary mx-auto mb-4 animate-pulse-soft" />
            <p className="text-foreground leading-relaxed font-serif text-lg">
              从初见到相守，我们一起走过了无数个美好的瞬间。
              今天，我们想邀请最亲爱的你，见证我们人生中最重要的一天。
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
