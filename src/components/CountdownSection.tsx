import { useState, useEffect } from 'react'
import { Heart } from 'lucide-react'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calculateTimeLeft(): TimeLeft {
  const weddingDate = new Date('2026-10-18T11:18:00')
  const now = new Date()
  const difference = weddingDate.getTime() - now.getTime()

  if (difference > 0) {
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    }
  }

  return { days: 0, hours: 0, minutes: 0, seconds: 0 }
}

function TimeCard({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-card rounded-lg shadow-elegant p-4 md:p-6 min-w-[70px] md:min-w-[90px] border border-primary/10">
        <span className="text-3xl md:text-5xl font-serif font-bold text-primary block text-center">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-xs md:text-sm text-muted-foreground mt-2 uppercase tracking-wider">
        {label}
      </span>
    </div>
  )
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft())

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 text-primary mb-4">
            <Heart className="w-5 h-5" />
            <span className="text-sm uppercase tracking-widest">倒计时</span>
            <Heart className="w-5 h-5" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">
            距离我们的大日子还有
          </h2>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 max-w-2xl mx-auto">
          <TimeCard value={timeLeft.days} label="天" />
          <span className="text-3xl md:text-4xl text-primary/50 font-light">:</span>
          <TimeCard value={timeLeft.hours} label="时" />
          <span className="text-3xl md:text-4xl text-primary/50 font-light">:</span>
          <TimeCard value={timeLeft.minutes} label="分" />
          <span className="text-3xl md:text-4xl text-primary/50 font-light">:</span>
          <TimeCard value={timeLeft.seconds} label="秒" />
        </div>

        <p className="text-center text-muted-foreground mt-8 text-lg">
          2026年10月18日 11:18
        </p>
      </div>
    </section>
  )
}
