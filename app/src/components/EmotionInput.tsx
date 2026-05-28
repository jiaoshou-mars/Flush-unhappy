import { Send, Sparkles } from 'lucide-react'

type EmotionInputProps = {
  categories: string[]
  categoryPlaceholders: Record<string, string>
  content: string
  selectedCategory: string
  canSubmit: boolean
  onContentChange: (value: string) => void
  onCategoryChange: (category: string) => void
  onSubmit: () => void
}

const categoryStyles = [
  'text-[#b21f5b] ring-[#ffc1d8]',
  'text-[#8a5a00] ring-[#ffe27a]',
  'text-[#166b86] ring-[#a9ecff]',
  'text-[#6841a0] ring-[#d9bdff]',
  'text-[#27785a] ring-[#b8edd8]',
  'text-[#7b6270] ring-[#ead8c7]',
]

export function EmotionInput({
  categories,
  categoryPlaceholders,
  content,
  selectedCategory,
  canSubmit,
  onContentChange,
  onCategoryChange,
  onSubmit,
}: EmotionInputProps) {
  return (
    <div className="clay-card relative overflow-hidden rounded-[2rem] p-4 sm:p-6">
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#ffdbe8]/80 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-14 -left-12 h-36 w-36 rounded-full bg-[#fff1a8]/70 blur-2xl" />

      <div className="relative space-y-5">
        <div className="flex items-center justify-between gap-3">
          <label className="block text-left text-sm font-black text-[#5b4866]" htmlFor="unhappy-input">
            今天想冲走什么？
          </label>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-3 py-1 text-[11px] font-black text-[#d97706] shadow-sm ring-1 ring-white/80">
            <Sparkles className="h-3.5 w-3.5" />
            安全倾诉中
          </span>
        </div>

        <div className="soft-well relative overflow-hidden rounded-[1.7rem] p-1">
          <textarea
            id="unhappy-input"
            value={content}
            onChange={(event) => onContentChange(event.target.value)}
            className="min-h-40 w-full resize-none rounded-[1.45rem] border-0 bg-white/72 px-5 py-5 text-base font-bold leading-7 text-[#3f3348] outline-none transition placeholder:text-[#b79ca9] focus:bg-white focus:ring-4 focus:ring-[#ffd08a]/55 sm:min-h-48"
            placeholder={selectedCategory ? categoryPlaceholders[selectedCategory] : '先不用想太清楚，写下今天最想冲走的那件事……'}
          />
          <div className="pointer-events-none absolute bottom-4 right-5 rounded-full bg-[#fff4da] px-3 py-1 text-[11px] font-black text-[#c77400] shadow-sm">
            写下来就已经轻一点了
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {categories.map((category, index) => {
            const isSelected = selectedCategory === category

            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`sticker-chip min-h-11 shrink-0 rounded-full px-4 py-2 text-sm font-black shadow-sm ring-1 transition active:scale-95 ${
                  isSelected
                    ? 'scale-[1.03] bg-[#f59e0b] text-white shadow-[0_10px_22px_rgba(245,158,11,0.24)] ring-white/80'
                    : `bg-white/28 opacity-78 ${categoryStyles[index % categoryStyles.length]} shadow-none hover:bg-white/62 hover:opacity-100`
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={onSubmit}
          disabled={!canSubmit}
          className="clay-button flex min-h-16 w-full items-center justify-center gap-3 rounded-full bg-[#f59e0b] px-8 py-4 text-base font-black text-white transition hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] disabled:cursor-not-allowed disabled:bg-[#ead7bd] disabled:shadow-none disabled:hover:translate-y-0 sm:text-lg"
        >
          <Send className="h-5 w-5" />
          打包不开心
        </button>
      </div>
    </div>
  )
}

