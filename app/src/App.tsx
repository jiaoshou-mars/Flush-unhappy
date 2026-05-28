import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Droplets, Heart, Sparkles, Waves } from 'lucide-react'
import { CrumpleStage } from './components/CrumpleStage'
import { EmotionInput } from './components/EmotionInput'
import { FeedbackReceipt } from './components/FeedbackReceipt'
import { PaperBall } from './components/PaperBall'
import { ProgressSteps } from './components/ProgressSteps'
import { StepFrame } from './components/StepFrame'
import { ToiletScene } from './components/ToiletScene'
import {
  createTipsCard,
  generateReceiptMeta,
  maxFlushCount,
  pickFeedback,
  summarizeEmotion,
} from './lib/feedback'
import { saveRecord } from './lib/storage'
import type { FlushRecord, Phase } from './lib/types'

const categories = ['工作', '感情', '瞎焦虑', '就是烦', '社交电量低', '其他']

const categoryPlaceholders: Record<string, string> = {
  工作: '比如：又被临时需求创飞了，想把它打包丢进马桶……',
  感情: '比如：那句没说出口的委屈、已读不回的失落，都可以先放这里。',
  瞎焦虑: '比如：明明还没发生，但脑子已经演完三季灾难片……',
  就是烦: '比如：没有具体原因，就是很烦，烦到想把空气也冲一下。',
  社交电量低: '比如：今天已经微笑营业太久了，想把社交疲惫冲走。',
  其他: '比如：说不上来，但它确实堵在心口，先写下来。',
}

const phaseCopy: Record<Phase, { eyebrow: string; title: string; description: string }> = {
  compose: {
    eyebrow: 'Step 01 / 打包不开心',
    title: '先把不开心写下来',
    description: '不用组织语言，也不用讲道理。顺着情绪把它写下来，系统会自动揉成一个小纸团，帮你打包好。',
  },
  crumpling: {
    eyebrow: '自动处理中 / 揉成纸团',
    title: '正在帮你打包不开心',
    description: '纸张正在皱起来，坏情绪正在变小。下一秒，它会自动掉进马桶。',
  },
  flushReady: {
    eyebrow: 'Step 02 / 冲进马桶',
    title: '纸团已入池，等待水压审判',
    description: '把不开心扔进马桶，按下按钮，把它从你的今天里冲走，让心情干干净净。',
  },
  flushing: {
    eyebrow: 'Step 02 / 冲进马桶',
    title: '正在全力冲走不开心',
    description: '不爽就继续按，水压会懂你的。冲得越狠，下水道小精灵越有干劲。',
  },
  result: {
    eyebrow: 'Step 03 / 收到回执',
    title: '情绪净化报告已生成',
    description: '洗洗手，带上好心情，重新出发吧。马桶君给了你一张可以截图保存的小回执~',
  },
}

const progressSteps = ['打包不开心', '冲进马桶', '收到回执']
const showProgressSteps = false
const flushIdleDelay = 1300
const initialFlushDelay = 2400
const maxFlushDuration = 7000

type FlushContext = {
  content: string
  category: string
}

function getProgressIndex(phase: Phase) {
  if (phase === 'compose' || phase === 'crumpling') return 0
  if (phase === 'result') return 2
  return 1
}

function createRecordId() {
  return globalThis.crypto?.randomUUID?.() ?? `flush-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}
function App() {
  const [phase, setPhase] = useState<Phase>('compose')
  const [content, setContent] = useState('')
  const [submittedContent, setSubmittedContent] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [lastRecord, setLastRecord] = useState<FlushRecord | null>(null)
  const [flushCount, setFlushCount] = useState(0)
  const [comboPulse, setComboPulse] = useState(0)
  const idleFinishTimerRef = useRef<number | null>(null)
  const maxFinishTimerRef = useRef<number | null>(null)
  const flushContextRef = useRef<FlushContext | null>(null)

  const canSubmit = content.trim().length > 0 && selectedCategory.length > 0
  const progressIndex = getProgressIndex(phase)

  useEffect(() => {
    if (phase !== 'crumpling') {
      return
    }

    const timer = window.setTimeout(() => setPhase('flushReady'), 2100)

    return () => window.clearTimeout(timer)
  }, [phase])

  useEffect(() => clearFlushTimers, [])

  function clearFlushTimers() {
    if (idleFinishTimerRef.current) {
      window.clearTimeout(idleFinishTimerRef.current)
      idleFinishTimerRef.current = null
    }

    if (maxFinishTimerRef.current) {
      window.clearTimeout(maxFinishTimerRef.current)
      maxFinishTimerRef.current = null
    }
  }

  function scheduleIdleFinish(delay = flushIdleDelay) {
    if (idleFinishTimerRef.current) {
      window.clearTimeout(idleFinishTimerRef.current)
    }

    idleFinishTimerRef.current = window.setTimeout(finishActiveFlush, delay)
  }

  function finishActiveFlush() {
    const flushContext = flushContextRef.current

    if (!flushContext) {
      return
    }

    clearFlushTimers()
    setFlushCount((currentCount) => {
      finishFlush(Math.max(1, currentCount), flushContext)
      return currentCount
    })
  }

  function finishFlush(finalFlushCount: number, flushContext: FlushContext) {
    const pickedFeedback = pickFeedback()
    const summary = summarizeEmotion(flushContext.content, flushContext.category)
    const tipsCard = createTipsCard(flushContext.content, flushContext.category, pickedFeedback)
    const receiptMeta = generateReceiptMeta(flushContext.category, finalFlushCount)
    const record: FlushRecord = {
      id: createRecordId(),
      content: flushContext.content,
      category: flushContext.category,
      feedback: pickedFeedback,
      summary,
      tipsCard,
      receiptMeta,
      flushCount: finalFlushCount,
      createdAt: new Date().toISOString(),
    }

    saveRecord(record)
    setLastRecord(record)
    setContent('')
    setPhase('result')
    flushContextRef.current = null
  }

  function beginFlush(flushContext: FlushContext, delay = initialFlushDelay) {
    clearFlushTimers()
    flushContextRef.current = flushContext
    setSubmittedContent(flushContext.content)
    setSelectedCategory(flushContext.category)
    setLastRecord(null)
    setFlushCount(1)
    setComboPulse((pulse) => pulse + 1)
    setPhase('flushing')
    scheduleIdleFinish(delay)
    maxFinishTimerRef.current = window.setTimeout(finishActiveFlush, maxFlushDuration)
  }

  function handleSubmit() {
    if (!canSubmit) {
      return
    }

    setSubmittedContent(content.trim())
    setFlushCount(0)
    setComboPulse(0)
    setPhase('crumpling')
  }

  function handleFlush() {
    if (phase === 'flushing') {
      setFlushCount((currentCount) => {
        const nextCount = Math.min(maxFlushCount, currentCount + 1)
        setComboPulse((pulse) => pulse + 1)
        scheduleIdleFinish(nextCount >= maxFlushCount ? 1000 : flushIdleDelay)
        return nextCount
      })
      return
    }

    beginFlush({ content: submittedContent, category: selectedCategory })
  }

  function rerollTipsCard() {
    if (!lastRecord) {
      return
    }

    beginFlush({ content: lastRecord.content, category: lastRecord.category }, 2200)
  }

  function handleReset() {
    clearFlushTimers()
    setContent('')
    setSubmittedContent('')
    setSelectedCategory('')
    setLastRecord(null)
    setFlushCount(0)
    setComboPulse(0)
    flushContextRef.current = null
    setPhase('compose')
  }

  return (
    <main className="min-h-[100svh] overflow-x-hidden bg-[radial-gradient(circle_at_12%_8%,#fff1a8_0,#fffdf5_24%,#ffe5ee_58%,#e8fbff_100%)] px-3 py-4 text-[#3f3348] sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100svh-2rem)] w-full max-w-6xl items-center justify-center sm:min-h-[calc(100svh-4rem)]">
        <section className="clay-card relative w-full overflow-hidden rounded-[2rem] p-4 sm:rounded-[2.8rem] sm:p-8 lg:p-10">
          <div className="animate-pulse-glow pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#ffd9df]/70 blur-3xl" />
          <div className="animate-pulse-glow pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#d8f8ff]/75 blur-3xl [animation-delay:1.2s]" />

          <header className="relative mb-5 text-center sm:mb-7">
            <div className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full bg-white/82 px-4 py-2 text-xs font-black text-[#d97706] shadow-sm ring-1 ring-white/80">
              <Sparkles className="h-4 w-4" />
              今日坏情绪及时处理中心
            </div>
            <h1 className="text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#c56a16] via-[#f59e0b] to-[#fbbf24] sm:text-6xl lg:text-7xl">冲走不开心</h1>
            <p className="mx-auto mt-3 max-w-xl text-base font-black leading-7 text-[#75657e] sm:text-xl">
              写下你不被看见的坏情绪，及时冲走它
            </p>
          </header>

          {showProgressSteps && <ProgressSteps steps={progressSteps} progressIndex={progressIndex} />}

          <AnimatePresence mode="wait">
            {phase === 'compose' && (
              <StepFrame phase="compose" phaseCopy={phaseCopy}>
                <EmotionInput
                  categories={categories}
                  categoryPlaceholders={categoryPlaceholders}
                  content={content}
                  selectedCategory={selectedCategory}
                  canSubmit={canSubmit}
                  onContentChange={setContent}
                  onCategoryChange={setSelectedCategory}
                  onSubmit={handleSubmit}
                />
              </StepFrame>
            )}

            {phase === 'crumpling' && (
              <StepFrame phase="crumpling" phaseCopy={phaseCopy}>
                <CrumpleStage content={submittedContent} />
              </StepFrame>
            )}

            {(phase === 'flushReady' || phase === 'flushing') && (
              <StepFrame phase={phase} phaseCopy={phaseCopy}>
                <div className="space-y-4 sm:space-y-5">
                  <div className="relative">
                    <ToiletScene flushing={phase === 'flushing'} flushCount={flushCount}>
                      <motion.div
                        initial={{ x: 0, y: 12, scale: 0.76, opacity: 0, rotate: 10 }}
                        animate={
                          phase === 'flushing'
                            ? { x: [0, -42, -118, -174], y: [0, -78, -142, -102], scale: [0.76, 0.68, 0.42, 0.08], opacity: [1, 1, 0.88, 0], rotate: [10, -16, 220, 760] }
                            : { x: 0, y: 0, scale: 0.76, opacity: 1, rotate: 10 }
                        }
                        transition={{ duration: phase === 'flushing' ? 1.08 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute bottom-[4.6rem] right-10 z-30 sm:bottom-[4.9rem] sm:right-12"
                      >
                        <div className="relative">
                          {phase !== 'flushing' && (
                            <div className="absolute -bottom-5 -right-6 h-16 w-20 rotate-[-18deg] rounded-[55%_45%_50%_45%] bg-[#ffd7b5]/90 shadow-[inset_-5px_-6px_10px_rgba(146,64,14,0.12),0_10px_22px_rgba(146,64,14,0.12)]" />
                          )}
                          <PaperBall label={submittedContent} compact />
                        </div>
                      </motion.div>
                      {phase !== 'flushing' && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute bottom-8 right-8 z-20 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-black text-[#d97706] shadow-sm ring-1 ring-white/85"
                        >
                          握住它，准备冲掉
                        </motion.div>
                      )}
                      {phase === 'flushing' && (
                        <>
                          <motion.div
                            initial={{ opacity: 0, scale: 0.42 }}
                            animate={{ opacity: [0, 0.95, 0.35, 0], scale: [0.42, 1.05 + flushCount * 0.05, 1.72 + flushCount * 0.04, 2.05], rotate: 720 }}
                            transition={{ duration: 1.12, repeat: Infinity, ease: 'easeOut' }}
                            className="absolute z-30 flex h-36 w-36 items-center justify-center rounded-full border-[14px] border-sky-300/90 border-t-white/90 border-r-[#ff8c00]/70 text-sky-500 shadow-[0_0_36px_rgba(56,189,248,0.36)] sm:h-48 sm:w-48 sm:border-[16px]"
                          >
                            <Waves className="h-10 w-10 drop-shadow-sm sm:h-12 sm:w-12" />
                          </motion.div>
                          <motion.div
                            initial={{ opacity: 0, scale: 0.4 }}
                            animate={{ opacity: [0, 0.7, 0], scale: [0.4, 1.25 + flushCount * 0.08, 2.2] }}
                            transition={{ duration: 0.78, repeat: Infinity, ease: 'easeOut' }}
                            className="absolute z-20 h-48 w-48 rounded-full border-[18px] border-white/45 sm:h-64 sm:w-64"
                          />
                          {Array.from({ length: Math.min(9, 3 + flushCount) }).map((_, index) => (
                            <motion.span
                              key={`${comboPulse}-${index}`}
                              initial={{ opacity: 0, y: 58, x: 0, scale: 0.35 }}
                              animate={{ opacity: [0, 1, 0], y: -90 - index * 8, x: Math.sin(index * 2.1) * (42 + flushCount * 4), scale: [0.35, 1, 0.62] }}
                              transition={{ duration: 0.82 + index * 0.045, ease: 'easeOut' }}
                              className="absolute z-40 rounded-full bg-white/90 shadow-[0_0_18px_rgba(255,255,255,0.9)]"
                              style={{ width: 9 + index * 2, height: 9 + index * 2 }}
                            />
                          ))}
                        </>
                      )}
                    </ToiletScene>

                    <AnimatePresence>
                      {phase === 'flushing' && flushCount > 1 && (
                        <motion.div
                          key={comboPulse}
                          initial={{ y: 26, opacity: 0, scale: 0.72, rotate: -8 }}
                          animate={{ y: -8, opacity: 1, scale: 1, rotate: 0 }}
                          exit={{ y: -38, opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                          className={`absolute right-4 top-4 z-50 rounded-full px-5 py-2.5 text-base font-black text-white shadow-[0_16px_34px_rgba(14,165,233,0.28)] ring-2 ring-white/70 sm:right-6 sm:top-6 ${
                            flushCount >= maxFlushCount ? 'bg-[#f59e0b]' : 'bg-sky-500'
                          }`}
                        >
                          {flushCount >= maxFlushCount ? '终于TM冲走了！' : `冲水x${flushCount}`}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <button
                    type="button"
                    onClick={handleFlush}
                    className="clay-button flex min-h-16 w-full items-center justify-center gap-3 rounded-full bg-[#f59e0b] px-8 py-4 text-lg font-black text-white transition hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.96] sm:py-5 sm:text-xl"
                  >
                    {phase === 'flushing' ? <Droplets className="h-6 w-6" /> : <Heart className="h-6 w-6" />}
                    {phase === 'flushing' ? (flushCount >= maxFlushCount ? '冲满了！' : '继续冲水') : '一键冲掉'}
                  </button>
                </div>
              </StepFrame>
            )}

            {phase === 'result' && lastRecord && (
              <StepFrame phase="result" phaseCopy={phaseCopy}>
                <FeedbackReceipt record={lastRecord} onReroll={rerollTipsCard} onReset={handleReset} />
              </StepFrame>
            )}
          </AnimatePresence>
        </section>
      </div>
    </main>
  )
}

export default App










