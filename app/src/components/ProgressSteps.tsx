import { CheckCircle2, CircleDot } from 'lucide-react'

type ProgressStepsProps = {
  steps: string[]
  progressIndex: number
}

export function ProgressSteps({ steps, progressIndex }: ProgressStepsProps) {
  return (
    <div className="relative mb-5 flex gap-2 overflow-x-auto rounded-[1.35rem] bg-white/70 p-2 shadow-sm ring-1 ring-white [-ms-overflow-style:none] [scrollbar-width:none] sm:mb-8 sm:overflow-visible">
      {steps.map((step, index) => {
        const isActive = progressIndex === index
        const isDone = progressIndex > index

        return (
          <div
            key={step}
            className={`flex min-w-fit flex-1 items-center justify-center gap-2 rounded-full px-3 py-2 text-xs font-black transition sm:text-sm ${
              isActive
                ? 'bg-[#ff7aa8] text-white shadow-md shadow-pink-100'
                : isDone
                  ? 'bg-sky-50 text-sky-600'
                  : 'bg-white text-[#a58c9a]'
            }`}
          >
            {isDone ? <CheckCircle2 className="h-4 w-4" /> : <CircleDot className="h-4 w-4" />}
            {step}
          </div>
        )
      })}
    </div>
  )
}
