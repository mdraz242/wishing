import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import NameEntry from './components/NameEntry'
import BestieMessage from './components/BestieMessage'
import SpecialSurprise from './components/SpecialSurprise'
import FriendGreeting from './components/FriendGreeting'
import PetalAnimation from './components/PetalAnimation'
import { isSpecialVisitor, matchCloseFriend } from './utils/nameMatcher'

const GREETING_FRIENDS = new Set(['Divya', 'Aarti', 'Mayur', 'Ansul', 'Anamika', 'Udipta'])

export default function App() {
  const [screen, setScreen] = useState('entry') // 'entry' | 'bestie' | 'friend-greeting' | 'special'
  const [matchedFriend, setMatchedFriend] = useState(null)

  const handleNameSubmit = (rawName) => {
    if (isSpecialVisitor(rawName)) {
      setMatchedFriend(null)
      setScreen('special')
    } else {
      const friend = matchCloseFriend(rawName)
      setMatchedFriend(friend)
      setScreen(GREETING_FRIENDS.has(friend) ? 'friend-greeting' : 'bestie')
    }
  }

  const isSpecial = screen === 'special'

  return (
    <div
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-x-hidden transition-colors duration-1000"
      style={{
        background: isSpecial
          ? 'linear-gradient(145deg, #F8C8DC 0%, #EFA3B8 38%, #DCD0FF 78%, #FFF8F0 100%)'
          : 'linear-gradient(145deg, #FFF8F0 0%, #F8C8DC 48%, #DCD0FF 100%)',
      }}
    >
      {/* Subtle ambient background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div
          className="absolute -left-24 -top-24 h-72 w-72 rounded-full opacity-45 blur-3xl transition-colors duration-1000"
          style={{
            background: isSpecial ? '#EFA3B8' : '#F8C8DC',
          }}
        />
        <div
          className="absolute -right-24 bottom-12 h-80 w-80 rounded-full opacity-45 blur-3xl transition-colors duration-1000"
          style={{
            background: isSpecial ? '#B83260' : '#DCD0FF',
            opacity: isSpecial ? 0.22 : 0.45,
          }}
        />
      </div>

      {/* Floating petals & sparkles */}
      <PetalAnimation
        variant={isSpecial ? 'romantic' : screen === 'entry' ? 'landing' : 'playful'}
        density={isSpecial || screen === 'friend-greeting' ? 'rich' : 'normal'}
      />

      {/* Main Content */}
      <main className="relative z-10 flex flex-1 items-center justify-center py-6">
        <AnimatePresence mode="wait">
          {screen === 'entry' && (
            <NameEntry key="entry" onSubmitName={handleNameSubmit} />
          )}
          {screen === 'bestie' && (
            <BestieMessage
              key="bestie"
              friendName={matchedFriend}
              onTryAnother={() => {
                setMatchedFriend(null)
                setScreen('entry')
              }}
            />
          )}
          {screen === 'friend-greeting' && (
            <FriendGreeting
              key="friend-greeting"
              friendName={matchedFriend}
              onBack={() => {
                setMatchedFriend(null)
                setScreen('entry')
              }}
            />
          )}
          {screen === 'special' && (
            <SpecialSurprise key="special" onReplay={() => setScreen('entry')} />
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-20 pb-4 pt-2 text-center">
        <p className="text-xs font-medium tracking-wide text-[#7A4B5E]/80">
          Made with ❤️
        </p>
      </footer>
    </div>
  )
}
