import { motion } from 'framer-motion'
import { CloudRain, Sparkles } from 'lucide-react'
import { maxFlushCount } from '../lib/feedback'

const toiletMascotUrl = `${import.meta.env.BASE_URL}assets/stitch-toilet-mascot.png`

type ToiletSceneProps = {
  children?: React.ReactNode
  flushing?: boolean
  flushCount?: number
}

export function ToiletScene({ children, flushing = false, flushCount = 0 }: ToiletSceneProps) {
  const intensity = Math.min(flushCount, maxFlushCount)
  const isMaxCombo = intensity >= maxFlushCount
  const waterLabel = flushing ? (isMaxCombo ? '爆表' : `冲水x${Math.max(1, intensity)}`) : '待命'

  return (
    <div className="relative flex min-h-[25rem] items-center justify-center overflow-hidden rounded-[2.4rem] bg-[radial-gradient(circle_at_50%_18%,#ffffff_0,#e6fbff_31%,#fff0f6_70%,#fff8df_100%)] p-4 shadow-[inset_0_5px_28px_rgba(255,255,255,0.94),inset_0_-22px_60px_rgba(125,211,252,0.2),0_18px_50px_rgba(20,184,166,0.1)] ring-1 ring-white/85 sm:min-h-[32rem] sm:p-6">
      <div className="absolute left-4 top-4 z-40 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-black text-sky-700 shadow-sm ring-1 ring-white/85 sm:left-6 sm:top-6 sm:text-xs">
        <CloudRain className="h-3.5 w-3.5" />
        水压：{waterLabel}
      </div>
      <div className="absolute right-4 top-4 z-40 rounded-full bg-[#fff2b8]/92 px-3 py-1.5 text-[11px] font-black text-[#a46700] shadow-sm ring-1 ring-white/85 sm:right-6 sm:top-6 sm:text-xs">
        马桶君已接单
      </div>

      <div className="absolute inset-x-8 bottom-7 h-20 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.28),rgba(255,255,255,0)_70%)] blur-sm" />
      <motion.div
        animate={flushing ? { scale: [0.75, 1.25 + intensity * 0.06, 0.82], opacity: [0.16, 0.68, 0.2] } : { scale: [0.96, 1.04, 0.96], opacity: [0.28, 0.46, 0.28] }}
        transition={{ duration: flushing ? 0.7 : 3.4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute h-72 w-72 rounded-full bg-[#7dd3fc]/50 blur-2xl sm:h-96 sm:w-96"
      />
      <motion.div
        animate={flushing ? { rotate: 360, scale: [0.9, 1.18, 0.92] } : { rotate: [0, 8, 0] }}
        transition={{ duration: flushing ? Math.max(0.3, 0.9 - intensity * 0.05) : 8, repeat: Infinity, ease: 'linear' }}
        className="absolute h-56 w-56 rounded-full border-[20px] border-[#bdefff]/58 border-t-[#ff8c00]/70 border-r-[#ff8c00]/35 blur-[0.3px] sm:h-72 sm:w-72 sm:border-[24px]"
      />
      {flushing && (
        <>
          <motion.div
            initial={{ opacity: 0, scale: 0.55 }}
            animate={{ opacity: [0, 0.92, 0], scale: [0.55, 1.15 + intensity * 0.08, 1.8] }}
            transition={{ duration: 0.75, repeat: Infinity, ease: 'easeOut' }}
            className="absolute h-40 w-40 rounded-full border-[14px] border-white/55 sm:h-56 sm:w-56"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: [0, 0.68, 0], scale: [0.4, 1.05 + intensity * 0.06, 1.65] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: 0.18, ease: 'easeOut' }}
            className="absolute h-36 w-36 rounded-full border-[10px] border-sky-200/70 sm:h-48 sm:w-48"
          />
        </>
      )}

      {flushing &&
        Array.from({ length: Math.min(14, 5 + intensity) }).map((_, index) => (
          <motion.div
            key={index}
            initial={{ y: 118, opacity: 0, scale: 0.38 }}
            animate={{ y: -150 - index * 8, opacity: [0, 0.9, 0], scale: [0.38, 1.15, 0.68], x: Math.sin(index * 1.9) * (58 + intensity * 7) }}
            transition={{ duration: 1.02 + index * 0.055, repeat: Infinity, delay: index * 0.045 }}
            className="absolute rounded-full bg-white/88 shadow-[0_0_20px_rgba(255,255,255,0.9)]"
            style={{ width: 9 + index * 2, height: 9 + index * 2 }}
          />
        ))}
      {children}

      <motion.div
        animate={
          flushing
            ? {
                x: isMaxCombo ? [0, -16, 16, -13, 13, -8, 8, 0] : [0, -4 - intensity, 4 + intensity, -3, 3, 0],
                rotate: isMaxCombo ? [0, -5, 5, -4, 4, 0] : [0, -1.4, 1.4, -0.8, 0.8, 0],
                scale: isMaxCombo ? [1, 1.06, 0.98, 1.08, 1] : [1, 1.01, 1],
              }
            : { y: [0, -6, 0], rotate: [0, -1, 1, 0] }
        }
        transition={{ duration: flushing ? 0.36 : 3.7, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="relative flex h-68 w-68 items-center justify-center sm:h-84 sm:w-84">
          <motion.img
            src={toiletMascotUrl}
            alt="可爱的 3D 马桶君"
            draggable={false}
            animate={flushing ? { filter: ['drop-shadow(0 28px 36px rgba(14,165,233,0.18))', 'drop-shadow(0 36px 46px rgba(255,36,66,0.18))', 'drop-shadow(0 28px 36px rgba(14,165,233,0.18))'] } : {}}
            transition={{ duration: 0.7, repeat: flushing ? Infinity : 0 }}
            className="h-full w-full object-contain select-none"
          />
          {isMaxCombo && (
            <motion.div
              initial={{ y: 12, opacity: 0, scale: 0.7 }}
              animate={{ y: 0, opacity: 1, scale: [0.96, 1.05, 1] }}
              className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#fff2b8] px-4 py-2 text-xs font-black text-[#a46700] shadow-[0_10px_24px_rgba(255,140,0,0.18)] ring-1 ring-white/90"
            >
              <Sparkles className="h-3.5 w-3.5" />
              终于TM冲走了！
            </motion.div>
          )}
        </div>
        <div className="mt-1 flex items-center gap-2 rounded-full bg-white/92 px-4 py-2 text-xs font-black text-[#6d4f5f] shadow-sm ring-1 ring-white/85 sm:text-sm">
          你的情绪马桶已就位，随时准备回收不开心
        </div>
      </motion.div>
    </div>
  )
}
