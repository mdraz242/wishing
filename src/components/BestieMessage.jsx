import { motion } from 'framer-motion'
import { Heart, Lock, RotateCcw } from 'lucide-react'

const FLOATING_HEARTS = [
  { id: 1, x: -72, y: -18, delay: 0, size: 16 },
  { id: 2, x: 76, y: -24, delay: 0.5, size: 14 },
  { id: 3, x: -50, y: 24, delay: 1.0, size: 12 },
  { id: 4, x: 58, y: 20, delay: 1.4, size: 15 },
  { id: 5, x: 0, y: -44, delay: 0.8, size: 13 },
]

export default function BestieMessage({ friendName, onTryAnother }) {
  return (
    <motion.div
      key="bestie-message"
      initial={{ opacity: 0, y: 26, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 w-full max-w-md px-4"
    >
      <div className="glass-card rounded-[28px] p-7 sm:p-9 text-center relative overflow-hidden">
        {/* Cute animated lock + floating hearts */}
        <div className="relative mx-auto mb-5 flex h-20 w-24 items-center justify-center">
          {FLOATING_HEARTS.map((heart) => (
            <motion.div
              key={heart.id}
              initial={{ opacity: 0, y: heart.y + 8, x: heart.x }}
              animate={{
                opacity: [0, 0.85, 0],
                y: [heart.y + 10, heart.y - 14, heart.y - 26],
                scale: [0.8, 1.1, 0.9],
              }}
              transition={{
                duration: 2.8,
                delay: heart.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute"
            >
              <Heart
                size={heart.size}
                className="fill-[#EFA3B8] text-[#B83260]/70"
              />
            </motion.div>
          ))}

          <motion.div
            animate={{
              rotate: [-6, 6, -5, 5, 0],
              y: [0, -3, 0],
            }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              repeatDelay: 1.2,
              ease: 'easeInOut',
            }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F8C8DC] to-[#DCD0FF] shadow-md shadow-[#B83260]/15"
          >
            <Lock className="h-8 w-8 text-[#B83260]" strokeWidth={2} />
          </motion.div>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.45 }}
          className="font-display text-3xl sm:text-4xl font-bold text-[#4A2334]"
        >
          Oops! 😂
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.45 }}
          className="mt-4 text-base sm:text-lg font-medium text-[#5E2E42] leading-relaxed"
        >
          {friendName ? (
            <>
              <span className="font-semibold text-[#B83260]">{friendName}</span>,
              you are also my best friend, but this little surprise is for
              someone else! ❤️
            </>
          ) : (
            <>
              Nice try! But this little surprise is exclusively reserved for my
              favourite bestie. ❤️
            </>
          )}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.45 }}
          className="mt-7"
        >
          <motion.button
            type="button"
            onClick={onTryAnother}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#B83260]/25 bg-white/80 px-7 py-3 text-sm sm:text-base font-medium text-[#B83260] shadow-sm transition-all duration-300 hover:bg-[#B83260] hover:text-[#FFF8F0] hover:shadow-md cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Try Another Name
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  )
}
