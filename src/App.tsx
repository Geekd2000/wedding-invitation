import { useState, useEffect } from 'react'
import { HeroSection } from './components/HeroSection'
import { CountdownSection } from './components/CountdownSection'
import { CoupleSection } from './components/CoupleSection'
import { EventDetailsSection } from './components/EventDetailsSection'
import { TimelineSection } from './components/TimelineSection'
import { RsvpSection } from './components/RsvpSection'
import { FooterSection } from './components/FooterSection'

function App() {
  const [rsvpCount, setRsvpCount] = useState(0)

  const handleRsvpSubmit = () => {
    setRsvpCount(prev => prev + 1)
  }

  return (
    <div className="min-h-screen">
      <HeroSection />
      <CountdownSection />
      <CoupleSection />
      <EventDetailsSection />
      <TimelineSection />
      <RsvpSection onRsvpSubmit={handleRsvpSubmit} rsvpCount={rsvpCount} />
      <FooterSection />
    </div>
  )
}

export default App
