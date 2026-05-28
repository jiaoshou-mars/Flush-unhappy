import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import type { Phase } from '../lib/types'

type StepCopy = Record<Phase, { eyebrow: string; title: string; description: string }>

type StepFrameProps = {
  children: React.ReactNode
  phase: Phase
  phaseCopy: StepCopy
}

export function StepFrame({ children, phase, phaseCopy }: StepFrameProps) {
  const copy = phaseCopy[phase]

  return (
    <motion.section
      key={phase}
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -14, scale: 0.985 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="grid gap-6 lg:grid-cols-[0.84fr_1.16fr] lg:items-center lg:gap-8"
    >
      <div className="space-y-4 px-1 text-center sm:text-left lg:space-y-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-pink-500 shadow-sm ring-1 ring-pink-100 sm:text-sm">
          <Sparkles className="h-4 w-4" />
          {copy.eyebrow}
        </div>
        <div className="space-y-3 lg:space-y-4">
          <h2 className="text-3xl font-black tracking-tight text-[#281b33] sm:text-5xl lg:text-6xl">{copy.title}</h2>
          <p className="mx-auto max-w-xl text-base leading-7 text-[#75657e] sm:mx-0 sm:text-lg lg:text-xl lg:leading-8">
            {copy.description}
          </p>
        </div>
      </div>
      {children}
    </motion.section>
  )
}
