import { Heart } from 'lucide-react'

export function FooterSection() {
  return (
    <footer className="py-16 bg-gradient-to-b from-secondary/20 to-background border-t border-primary/10">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 text-primary mb-6">
          <Heart className="w-6 h-6 animate-pulse-soft" />
        </div>
        
        <h3 className="font-script text-5xl text-foreground mb-4">
          张明 & 李雪
        </h3>
        
        <p className="text-muted-foreground font-serif italic mb-8">
          "执子之手，与子偕老"
        </p>
        
        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground mb-8">
          <div className="h-px w-16 bg-primary/20" />
          <span>2026年10月18日</span>
          <div className="h-px w-16 bg-primary/20" />
        </div>

        <div className="bg-card/50 rounded-lg inline-block px-8 py-4 border border-primary/10">
          <p className="text-sm text-muted-foreground">
            诚挚邀请您见证我们的幸福时刻
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-primary/10">
          <p className="text-xs text-muted-foreground">
            © 2026 张明 & 李雪 婚礼邀请函
          </p>
        </div>
      </div>
    </footer>
  )
}
