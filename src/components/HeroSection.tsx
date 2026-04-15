import { Heart } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/30" />
      
      {/* Decorative circles */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-accent/15 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }} />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="animate-fade-in">
          <div className="mb-8 flex justify-center">
            <div className="flex items-center gap-4 text-primary/70">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/50" />
              <Heart className="w-6 h-6 animate-pulse-soft" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/50" />
            </div>
          </div>
          
          <p className="text-lg md:text-xl font-light tracking-widest uppercase text-muted-foreground mb-6">
            我们结婚啦
          </p>
          
          <h1 className="font-script text-6xl md:text-8xl lg:text-9xl text-foreground mb-4">
            张明
          </h1>
          
          <div className="flex items-center justify-center gap-4 my-6">
            <div className="h-px w-20 bg-primary/30" />
            <span className="text-4xl text-primary">&</span>
            <div className="h-px w-20 bg-primary/30" />
          </div>
          
          <h1 className="font-script text-6xl md:text-8xl lg:text-9xl text-foreground mb-8">
            李雪
          </h1>
          
          <div className="inline-block bg-card/80 backdrop-blur-sm rounded-lg px-8 py-4 shadow-soft">
            <p className="text-lg md:text-xl font-serif text-foreground">
              2026年10月18日
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              农历丙午年九月初八 · 星期日
            </p>
          </div>
          
          <div className="mt-12 animate-bounce">
            <svg className="w-6 h-6 mx-auto text-primary/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
      
      {/* Corner decorations */}
      <div className="absolute top-8 left-8 text-primary/20">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <path d="M0 0 L40 0 L40 5 L5 5 L5 40 L0 40 Z" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute top-8 right-8 text-primary/20">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="scale-x-[-1]">
          <path d="M0 0 L40 0 L40 5 L5 5 L5 40 L0 40 Z" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute bottom-8 left-8 text-primary/20">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="scale-y-[-1]">
          <path d="M0 0 L40 0 L40 5 L5 5 L5 40 L0 40 Z" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute bottom-8 right-8 text-primary/20">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="scale-x-[-1] scale-y-[-1]">
          <path d="M0 0 L40 0 L40 5 L5 5 L5 40 L0 40 Z" fill="currentColor" />
        </svg>
      </div>
    </section>
  )
}
