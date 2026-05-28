import { motion } from 'framer-motion'

type PaperBallProps = {
  label: string
  compact?: boolean
  active?: boolean
}

export function PaperBall({ label, compact = false, active = true }: PaperBallProps) {
  const sizeClass = compact ? 'h-18 w-22 sm:h-20 sm:w-24' : 'h-28 w-34 sm:h-34 sm:w-40'

  return (
    <motion.div
      animate={
        active
          ? {
              rotate: compact ? [-10, 8, -5, 7] : [-12, 10, -7, 8],
              y: compact ? [0, -7, 1] : [0, -10, 1],
              skewX: compact ? [-2, 3, -1] : [-3, 4, -2],
              scaleX: compact ? [1, 0.96, 1.02] : [1, 0.94, 1.03],
              scaleY: compact ? [1, 1.04, 0.98] : [1, 1.08, 0.98],
            }
          : { rotate: -8, y: 0, skewX: -2 }
      }
      transition={{ duration: compact ? 3 : 2.45, repeat: active ? Infinity : 0, ease: 'easeInOut' }}
      className={`${sizeClass} relative flex items-center justify-center overflow-hidden rounded-[42%_33%_47%_38%/38%_45%_31%_50%] bg-[#fbf5e8] p-3 text-center text-[10px] font-black leading-4 text-[#775f66] shadow-[0_16px_30px_rgba(98,66,75,0.18),inset_-8px_-9px_14px_rgba(105,69,80,0.16),inset_9px_10px_18px_rgba(255,255,255,0.9)] ring-[3px] ring-white/80 sm:text-[11px]`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_22%,rgba(255,255,255,0.95),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.15),rgba(255,184,207,0.16))]" />
      <div className="absolute left-2 top-3 h-12 w-[2px] rotate-[42deg] rounded-full bg-[#d8c8bd]/90 shadow-[9px_5px_0_rgba(216,200,189,0.42)] sm:left-3 sm:top-4 sm:h-14" />
      <div className="absolute right-4 top-2 h-14 w-[2px] -rotate-[48deg] rounded-full bg-[#cbb6ad]/80 shadow-[-10px_8px_0_rgba(203,182,173,0.35)]" />
      <div className="absolute bottom-5 left-4 h-[2px] w-16 rotate-[13deg] rounded-full bg-[#d8c8bd]/80 shadow-[6px_-8px_0_rgba(255,255,255,0.55)]" />
      <div className="absolute bottom-2 right-5 h-11 w-[2px] rotate-[68deg] rounded-full bg-white/70" />
      <div className="absolute left-1/2 top-1/2 h-9 w-14 -translate-x-1/2 -translate-y-1/2 rotate-[-18deg] rounded-[42%] border border-[#d5c2b7]/70 bg-white/18" />
      <div className="absolute -left-1 top-1/2 h-7 w-8 -translate-y-1/2 rounded-full bg-[#e8ddd4]/72 blur-[1px]" />
      <div className="absolute -right-1 bottom-5 h-8 w-9 rounded-full bg-[#f7d9df]/45 blur-[1px]" />
      <span className="relative line-clamp-3 max-w-[5.2rem] rotate-[-5deg] opacity-80">{label}</span>
    </motion.div>
  )
}
