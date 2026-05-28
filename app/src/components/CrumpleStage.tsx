import { motion } from 'framer-motion'
import { PaperBall } from './PaperBall'

type CrumpleStageProps = {
  content: string
}

export function CrumpleStage({ content }: CrumpleStageProps) {
  return (
    <div className="relative flex min-h-[23rem] items-center justify-center overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_50%_20%,#ffffff_0,#fff4cf_34%,#ffe9df_72%,#e7fbff_100%)] p-8 text-center shadow-[inset_0_8px_26px_rgba(255,255,255,0.92),inset_0_-18px_40px_rgba(255,192,135,0.15)] ring-1 ring-white/80 sm:min-h-[30rem]">
      <div className="absolute left-6 top-6 rounded-full bg-white/80 px-3 py-1 text-[11px] font-black text-[#d97706] shadow-sm ring-1 ring-white/80">
        纸张正在接收情绪
      </div>
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: -3, scale: 0.96 }}
        animate={{ opacity: [0, 1, 1, 0], y: [24, 0, 4, 28], rotate: [-3, 1, -8, 18], scale: [0.96, 1, 0.92, 0.72] }}
        transition={{ duration: 1.7, times: [0, 0.25, 0.62, 1], ease: [0.22, 1, 0.36, 1] }}
        className="relative h-52 w-64 overflow-hidden rounded-[1.4rem] bg-[#fffdf7] p-6 text-left text-sm font-black leading-7 text-[#7a5a68] shadow-[0_24px_48px_rgba(138,90,43,0.14),inset_0_3px_10px_rgba(255,255,255,0.95)] ring-4 ring-white/90"
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0)_0,rgba(245,158,11,0.06)_48%,rgba(255,255,255,0)_50%),radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.9),transparent_34%)]" />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.25, 0.8, 0.9] }}
          transition={{ delay: 0.45, duration: 0.8 }}
          className="absolute left-8 top-6 h-40 w-[2px] rotate-[38deg] rounded-full bg-[#d8c8bd]/80 shadow-[44px_8px_0_rgba(216,200,189,0.48),92px_24px_0_rgba(216,200,189,0.35),118px_-6px_0_rgba(216,200,189,0.32)]"
        />
        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: [0, 0.6, 0.9], scaleX: [0.6, 1, 0.88] }}
          transition={{ delay: 0.75, duration: 0.75 }}
          className="absolute bottom-8 left-8 h-[2px] w-44 rotate-[-9deg] rounded-full bg-[#d8c8bd]/70 shadow-[8px_-34px_0_rgba(216,200,189,0.36),20px_-70px_0_rgba(216,200,189,0.32)]"
        />
        <span className="relative line-clamp-4">{content}</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.52, rotate: 24, y: 34 }}
        animate={{ opacity: [0, 0, 1], scale: [0.52, 0.76, 1], rotate: [24, -16, 5], y: [34, 18, -2] }}
        transition={{ duration: 1.8, times: [0, 0.62, 1], ease: [0.22, 1, 0.36, 1] }}
        className="absolute"
      >
        <PaperBall label={content} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.86 }}
        animate={{ opacity: [0, 0, 1], y: [28, 28, 96], scale: [0.86, 0.86, 1] }}
        transition={{ duration: 1.9, times: [0, 0.68, 1] }}
        className="absolute rounded-full bg-white/90 px-4 py-2 text-xs font-black text-[#d97706] shadow-sm ring-1 ring-white/80"
      >
        打包好了，准备入池
      </motion.div>
    </div>
  )
}
