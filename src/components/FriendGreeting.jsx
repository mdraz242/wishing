import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Heart, RotateCcw, Sparkles } from 'lucide-react'
import FlowerBouquet from './FlowerBouquet'

const FRIEND_GREETINGS = {
  Divya: {
    heading: 'Happy New Year, Divya! 🌸',
    lines: [
      'Wishing you a 2027 filled with peace, laughter, good health, and endless reasons to smile!',
      'May this new year bring you closer to all your dreams and surround you with the best vibes. ✨',
    ],
    closing: 'Cheers to an amazing year ahead, Divya! 🎉',
    highlight: null,
  },
  Aarti: {
    heading: 'Happy New Year, Boss! 😎✨',
    lines: [
      'Wishing you a fantastic 2027, Aarti! May this year bring you big wins, unstoppable success, and tons of happiness.',
      'Keep leading, shining, and conquering everything that comes your way! 🚀',
    ],
    closing: 'Have an awesome year ahead, Boss! 🎉',
    highlight: null,
  },
  Mayur: {
    heading: 'Happy New Year, Dost! 🙌✨',
    lines: [
      'Wishing you an incredible 2027, Mayur! May this year be packed with great memories, success, laughter, and non-stop good times.',
      'Stay awesome and keep rocking every moment ahead! 🔥',
    ],
    closing: 'Cheers to another great year, Dost! 🥳',
    highlight: 'P.S. Happy New Year to Kavita & Monika too! 🎉✨',
  },
  Ansul: {
    heading: 'Happy New Year, Ansul! 🎉✨',
    lines: [
      "Wishing you a super happy and prosperous 2027, Ansul! May this year bring you endless joy, great health, and everything you've been hoping for.",
      'Here is to a bright, exciting, and memorable year ahead! 🌟',
    ],
    closing: 'Have a blast this New Year, Ansul! 🥳',
    highlight: 'P.S. Happy New Year from my side to Riya Bhabi! 🎉❤️',
  },
  Anamika: {
    heading: 'Happy New Year, Anamika! 🌸✨',
    lines: [
      'Wishing you a wonderful 2027, Anamika! May your year ahead be filled with happiness, sweet moments, and all the success you deserve.',
      'Keep smiling and shining bright all year long! ✨',
    ],
    closing: 'Wishing you the very best, Anamika! 🎉',
    highlight:
      'P.S. Happy New Year from my side to your kuchu puchu (Gourav)! 😄🎉',
  },
  Udipta: {
    heading: 'Happy New Year, Udipta! 🎉✨',
    lines: [
      'Wishing you an awesome 2027, Udipta! May this year bring you tons of happiness, big wins, great health, and unforgettable memories.',
      'Stay happy and keep enjoying every moment ahead! 🚀',
    ],
    closing: 'Cheers to an amazing year, Udipta! 🥳',
    highlight: 'I wish you will get many apsare this year! 😄✨',
  },
}

function fireFestiveConfetti() {
  const colors = ['#F8C8DC', '#EFA3B8', '#DCD0FF', '#B83260', '#FFF8F0']
  confetti({
    particleCount: 50,
    spread: 70,
    origin: { y: 0.58 },
    colors,
  })

  window.setTimeout(() => {
    confetti({
      particleCount: 28,
      angle: 60,
      spread: 55,
      origin: { x: 0.15, y: 0.65 },
      colors,
    })
    confetti({
      particleCount: 28,
      angle: 120,
      spread: 55,
      origin: { x: 0.85, y: 0.65 },
      colors,
    })
  }, 260)
}

export default function FriendGreeting({ friendName, onBack }) {
  const [stage, setStage] = useState('envelope') // 'envelope' | 'opening' | 'revealed'

  const content = FRIEND_GREETINGS[friendName] || FRIEND_GREETINGS.Divya

  useEffect(() => {
    if (stage !== 'envelope') return
    const openTimer = window.setTimeout(() => {
      setStage('opening')
    }, 900)
    return () => window.clearTimeout(openTimer)
  }, [stage])

  useEffect(() => {
    if (stage !== 'opening') return
    const revealTimer = window.setTimeout(() => {
      setStage('revealed')
      fireFestiveConfetti()
    }, 1050)
    return () => window.clearTimeout(revealTimer)
  }, [stage])

  const handleLocalReplay = () => {
    setStage('envelope')
  }

  return (
    <motion.div
      key={`friend-greeting-${friendName}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65 }}
      className="relative z-10 flex w-full max-w-xl flex-col items-center px-4 py-6"
    >
      <AnimatePresence mode="wait">
        {stage !== 'revealed' ? (
          <motion.div
            key="friend-envelope-stage"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.08, y: -16 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <p className="mb-6 font-display italic text-xl sm:text-2xl text-[#B83260]">
              A New Year wish for you, {friendName}...
            </p>

            {/* Animated Envelope */}
            <button
              type="button"
              onClick={() => setStage('opening')}
              aria-label="Open your New Year greeting"
              className="animate-gentle-float relative h-44 w-64 sm:h-48 sm:w-72 cursor-pointer focus:outline-none"
            >
              <div className="absolute -bottom-4 left-1/2 h-6 w-4/5 -translate-x-1/2 rounded-full bg-[#B83260]/20 blur-md" />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#F8C8DC] to-[#EFA3B8] shadow-xl" />

              <motion.div
                initial={{ y: 12, opacity: 0.8 }}
                animate={
                  stage === 'opening'
                    ? { y: -56, opacity: 1, scale: 1.03 }
                    : { y: 10, opacity: 0.9 }
                }
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-4 top-3 h-32 rounded-xl bg-[#FFF8F0] p-4 shadow-md flex flex-col items-center justify-center"
              >
                <Sparkles className="h-5 w-5 text-[#B83260] mb-1" />
                <span className="font-script text-xl text-[#B83260]">
                  Happy New Year! 🎉
                </span>
              </motion.div>

              <div
                className="absolute inset-0 rounded-2xl overflow-hidden"
                style={{
                  clipPath: 'polygon(0 38%, 50% 72%, 100% 38%, 100% 100%, 0 100%)',
                  background: 'linear-gradient(180deg, #F8C8DC 0%, #EFA3B8 100%)',
                }}
              />

              <motion.div
                initial={{ rotateX: 0 }}
                animate={stage === 'opening' ? { rotateX: 180 } : { rotateX: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: 'top center',
                  clipPath: 'polygon(0 0, 100% 0, 50% 58%)',
                  background: 'linear-gradient(180deg, #FFF0F5 0%, #F8C8DC 100%)',
                }}
                className="absolute inset-0 rounded-t-2xl shadow-sm"
              />

              <motion.div
                animate={
                  stage === 'opening'
                    ? { scale: 0, opacity: 0 }
                    : { scale: [1, 1.08, 1], opacity: 1 }
                }
                transition={{ duration: 0.45 }}
                className="absolute left-1/2 top-[48%] z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#B83260] shadow-md ring-4 ring-[#FFF8F0]/70"
              >
                <Heart className="h-5 w-5 fill-[#FFF8F0] text-[#FFF8F0]" />
              </motion.div>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="friend-revealed-stage"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card-dreamy w-full rounded-[32px] px-5 py-7 sm:px-9 sm:py-10 text-center"
          >
            <FlowerBouquet />

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.65 }}
              className="mt-3 font-display text-3xl sm:text-[2.4rem] font-bold tracking-tight text-[#B83260] leading-tight"
            >
              {content.heading}
            </motion.h1>

            <div className="mx-auto my-5 h-px w-24 bg-gradient-to-r from-transparent via-[#EFA3B8] to-transparent" />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.65 }}
              className="space-y-3 text-sm sm:text-base text-[#5E2E42] leading-relaxed"
            >
              {content.lines.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </motion.div>

            {content.highlight && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.55, duration: 0.5 }}
                className="mt-6"
              >
                <p className="rounded-2xl border border-[#EFA3B8]/60 bg-[#FFF8F0]/90 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#B83260] shadow-md shadow-[#EFA3B8]/25">
                  {content.highlight}
                </p>
              </motion.div>
            )}

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.65 }}
              className="mt-6 font-display italic text-xl sm:text-2xl font-semibold text-[#B83260]"
            >
              {content.closing}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <motion.button
                type="button"
                onClick={handleLocalReplay}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B83260] to-[#D44D7A] px-6 py-2.5 text-sm font-medium text-[#FFF8F0] shadow-md shadow-[#B83260]/25 transition-all hover:shadow-lg cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Replay Greeting
              </motion.button>

              <motion.button
                type="button"
                onClick={onBack}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#B83260]/25 bg-white/75 px-5 py-2.5 text-sm font-medium text-[#B83260] transition-all hover:bg-white cursor-pointer"
              >
                Back to Start
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
